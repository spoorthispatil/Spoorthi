/**
 * Browser side of the assistant.
 *
 * `streamModel` talks to the serverless proxy at /api/chat and streams plain
 * text chunks back. It returns false whenever the proxy is missing, unconfigured
 * or failed — the caller then falls back to the local, knowledge-grounded
 * answerer, so the chat always works (including plain `vite dev`).
 */
export type ChatTurn = { role: 'user' | 'assistant'; content: string }

export async function streamModel(
  question: string,
  history: ChatTurn[],
  onChunk: (chunk: string) => void,
  signal?: AbortSignal,
): Promise<boolean> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question, messages: history.slice(-8) }),
      signal,
    })

    const type = response.headers.get('content-type') ?? ''
    // Vite dev answers unknown routes with index.html — treat that as "no proxy".
    if (!response.ok || !response.body || !type.startsWith('text/plain')) return false

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let received = 0

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      const chunk = decoder.decode(value, { stream: true })
      if (chunk) {
        received += chunk.length
        onChunk(chunk)
      }
    }

    return received > 0
  } catch {
    return false
  }
}
