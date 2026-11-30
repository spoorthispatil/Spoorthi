import { SYSTEM_PROMPT } from '../src/data/systemPrompt'

/**
 * POST /api/chat — streaming chat proxy.
 *
 * The model key never reaches the browser. Works on Vercel (Node functions) and
 * any Node host that supports `(req, res)` with streaming. Set one of:
 *   ANTHROPIC_API_KEY  -> Claude (default model below)
 *   GROQ_API_KEY       -> Llama 3.3 70B on Groq
 *
 * Responses are `text/plain` streams of answer text. The client falls back to
 * its local knowledge answerer on 429/503/502 or an empty stream.
 */

type Turn = { role: 'user' | 'assistant'; content: string }

type RequestLike = {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: unknown
  socket?: { remoteAddress?: string }
}

type ResponseLike = {
  statusCode: number
  setHeader: (name: string, value: string) => void
  write: (chunk: string) => void
  end: (chunk?: string) => void
  status: (code: number) => ResponseLike
  json: (body: unknown) => void
}

const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL ?? 'claude-sonnet-4-6'
const GROQ_MODEL = process.env.GROQ_MODEL ?? 'llama-3.3-70b-versatile'

const MAX_QUESTION = 600
const MAX_TURNS = 8
const MAX_TURN_CHARS = 1200
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 24

/** Per-IP buckets. Best-effort: a cold start clears them, so treat as a speed bump. */
const buckets = new Map<string, { count: number; resetAt: number }>()

function rateLimited(ip: string) {
  const now = Date.now()
  const bucket = buckets.get(ip)
  if (!bucket || bucket.resetAt < now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }
  bucket.count += 1
  return bucket.count > MAX_REQUESTS
}

function header(req: RequestLike, name: string) {
  const value = req.headers[name]
  return Array.isArray(value) ? value[0] : value
}

function clientIp(req: RequestLike) {
  const forwarded = header(req, 'x-forwarded-for')
  return forwarded?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'
}

function parseBody(req: RequestLike): { question: string; messages: Turn[] } {
  let body: unknown = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = null
    }
  }

  const record = (body ?? {}) as { question?: unknown; messages?: unknown }
  const question =
    typeof record.question === 'string' ? record.question.trim().slice(0, MAX_QUESTION) : ''

  const messages: Turn[] = Array.isArray(record.messages)
    ? record.messages
        .filter(
          (turn): turn is Turn =>
            typeof turn === 'object' &&
            turn !== null &&
            ((turn as Turn).role === 'user' || (turn as Turn).role === 'assistant') &&
            typeof (turn as Turn).content === 'string',
        )
        .slice(-MAX_TURNS)
        .map((turn) => ({
          role: turn.role,
          content: turn.content.trim().slice(0, MAX_TURN_CHARS),
        }))
        .filter((turn) => turn.content.length > 0)
    : []

  if (question && messages[messages.length - 1]?.content !== question) {
    messages.push({ role: 'user', content: question })
  }

  return { question, messages }
}

async function callAnthropic(key: string, messages: Turn[]) {
  return fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: ANTHROPIC_MODEL,
      max_tokens: 400,
      temperature: 0.4,
      system: SYSTEM_PROMPT,
      messages,
      stream: true,
    }),
  })
}

async function callGroq(key: string, messages: Turn[]) {
  return fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: GROQ_MODEL,
      temperature: 0.4,
      max_tokens: 400,
      stream: true,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    }),
  })
}

/** Reads an SSE body and writes only the answer text to `res`. */
async function pipeAnswer(
  upstream: Response,
  provider: 'anthropic' | 'groq',
  res: ResponseLike,
): Promise<number> {
  if (!upstream.body) return 0
  const reader = upstream.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let written = 0

  const emit = (text: string) => {
    if (!text) return
    written += text.length
    res.write(text)
  }

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })

    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (!line.startsWith('data:')) continue
      const data = line.slice(5).trim()
      if (!data || data === '[DONE]') continue
      try {
        const event = JSON.parse(data) as {
          type?: string
          delta?: { type?: string; text?: string }
          choices?: { delta?: { content?: string } }[]
        }
        if (provider === 'anthropic') {
          if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
            emit(event.delta.text ?? '')
          }
        } else {
          emit(event.choices?.[0]?.delta?.content ?? '')
        }
      } catch {
        // Partial or non-JSON keep-alive line — ignore.
      }
    }
  }

  return written
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' })
    return
  }

  if (rateLimited(clientIp(req))) {
    res.setHeader('Retry-After', '600')
    res.status(429).json({ error: 'rate_limited' })
    return
  }

  const { question, messages } = parseBody(req)
  if (!question || messages.length === 0) {
    res.status(400).json({ error: 'question_required' })
    return
  }

  const anthropicKey = process.env.ANTHROPIC_API_KEY
  const groqKey = process.env.GROQ_API_KEY
  const preferred = process.env.CHAT_PROVIDER === 'groq' ? 'groq' : 'anthropic'
  const provider: 'anthropic' | 'groq' = preferred === 'groq' && groqKey ? 'groq' : anthropicKey ? 'anthropic' : 'groq'
  const key = provider === 'anthropic' ? anthropicKey : groqKey

  if (!key) {
    // The client falls back to its local notes answerer.
    res.status(503).json({ error: 'not_configured' })
    return
  }

  let upstream: Response
  try {
    upstream =
      provider === 'anthropic'
        ? await callAnthropic(key, messages)
        : await callGroq(key, messages)
  } catch {
    res.status(502).json({ error: 'upstream_unreachable' })
    return
  }

  if (!upstream.ok) {
    res.status(502).json({ error: 'upstream_error', status: upstream.status })
    return
  }

  res.statusCode = 200
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('X-Accel-Buffering', 'no')

  const written = await pipeAnswer(upstream, provider, res)
  res.end(written > 0 ? undefined : '')
}
