import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Clock, Mail, Sparkles, Volume2, VolumeX, X } from 'lucide-react'
import { assistantPersona } from '@/data/knowledge'
import { profile } from '@/data/site'
import { answerQuestion, goToSection } from '@/lib/assistant'
import { streamModel } from '@/lib/chatClient'
import { cn, prefersReducedMotion } from '@/lib/utils'

type Props = {
  open: boolean
  question?: string
  onClose: () => void
}

type Message = {
  id: number
  role: 'user' | 'assistant'
  text: string
  chips?: string[]
  section?: string
}

const STARTER_CHIPS = [
  'What are your projects?',
  'What is your tech stack?',
  'How do I contact you?',
]

/*
 * Voice selection: browsers expose every installed system voice and the
 * default is often a male one, so pick a female English voice by name first
 * and only fall back to a non-male voice when none is installed.
 */
const FEMALE_VOICE =
  /(female|woman|samantha|victoria|karen|moira|tessa|fiona|serena|zira|aria|jenny|sonia|libby|natasha|clara|emily|ava|allison|susan|kate|amy|joanna|salli|nicole|google uk english female)/i
const MALE_VOICE =
  /(male|man|daniel|alex|fred|aaron|david|mark|george|james|guy|ryan|thomas|oliver|arthur|rishi|eddy|reed)/i

function pickFemaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null
  const english = window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith('en'))
  if (english.length === 0) return null
  const female = english.find((voice) => FEMALE_VOICE.test(voice.name))
  if (female) return female
  const indian = english.find((voice) => /en-in|en-gb/i.test(voice.lang) && !MALE_VOICE.test(voice.name))
  return indian ?? english.find((voice) => !MALE_VOICE.test(voice.name)) ?? english[0]
}

const sectionLabels: Record<string, string> = {
  about: 'About',
  projects: 'Projects',
  skills: 'Skills',
  experience: 'Experience',
  education: 'Education',
  contact: 'Contact',
}

/**
 * Chat surface for "Ask my AI".
 *
 * Answers stream from `/api/chat` (server-side key, see `api/chat.ts`) with
 * `systemPrompt.ts` as the instruction set. When the proxy is absent, not
 * configured, rate limited or fails, the same question is answered locally from
 * `knowledge.ts`, so the panel is never dead. Follow-up chips and the section
 * jump are computed from the local answerer either way.
 */
export function AskPanel({ open, question, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [live, setLive] = useState<boolean | null>(null)
  const [voice, setVoice] = useState(false)
  const idRef = useRef(1)
  const streamRef = useRef<number | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const handledRef = useRef<string | undefined>(undefined)
  const seededRef = useRef(false)
  const messagesRef = useRef<Message[]>([])
  const voiceRef = useRef(false)
  const synthVoiceRef = useRef<SpeechSynthesisVoice | null>(null)

  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  useEffect(() => {
    voiceRef.current = voice
    if (!voice) window.speechSynthesis?.cancel()
  }, [voice])

  // Voice lists load asynchronously in Chrome, so cache the chosen voice and
  // refresh the cache when the browser reports a change.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    const load = () => {
      synthVoiceRef.current = pickFemaleVoice()
    }
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [])

  const speak = useCallback((text: string) => {
    if (!voiceRef.current || typeof window === 'undefined' || !window.speechSynthesis) return
    const synth = window.speechSynthesis
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const chosen = synthVoiceRef.current ?? pickFemaleVoice()
    if (chosen) {
      synthVoiceRef.current = chosen
      utterance.voice = chosen
      utterance.lang = chosen.lang
    }
    utterance.rate = 1.02
    utterance.pitch = 1.12
    synth.speak(utterance)
  }, [])

  /** Local answerer, revealed word by word. */
  const revealLocally = useCallback(
    (id: number, text: string, chips: string[], section: string | undefined, done: () => void) => {
      if (prefersReducedMotion()) {
        setMessages((prev) =>
          prev.map((message) =>
            message.id === id ? { ...message, text, chips, section } : message,
          ),
        )
        done()
        return
      }

      const words = text.split(' ')
      let shown = 0
      streamRef.current = window.setInterval(() => {
        shown += 1
        setMessages((prev) =>
          prev.map((message) =>
            message.id === id ? { ...message, text: words.slice(0, shown).join(' ') } : message,
          ),
        )
        if (shown >= words.length) {
          if (streamRef.current) window.clearInterval(streamRef.current)
          streamRef.current = null
          setMessages((prev) =>
            prev.map((message) =>
              message.id === id ? { ...message, chips, section } : message,
            ),
          )
          done()
        }
      }, 24)
    },
    [],
  )

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim()
      if (!text) return

      if (streamRef.current) window.clearInterval(streamRef.current)
      streamRef.current = null
      abortRef.current?.abort()

      const local = answerQuestion(text)
      const history = messagesRef.current
        .filter((message) => message.text.trim().length > 0)
        .slice(-6)
        .map((message) => ({ role: message.role, content: message.text }))

      const userId = idRef.current++
      const replyId = idRef.current++
      const controller = new AbortController()
      abortRef.current = controller

      setInput('')
      setBusy(true)
      setMessages((prev) => [
        ...prev,
        { id: userId, role: 'user', text },
        { id: replyId, role: 'assistant', text: '' },
      ])

      const finish = (answer: string) => {
        setBusy(false)
        speak(answer)
      }

      let received = ''
      const streamed = await streamModel(
        text,
        history,
        (chunk) => {
          received += chunk
          setMessages((prev) =>
            prev.map((message) =>
              message.id === replyId ? { ...message, text: received } : message,
            ),
          )
        },
        controller.signal,
      )

      if (controller.signal.aborted) return

      if (streamed && received.trim()) {
        const answer = received.trim()
        setLive(true)
        setMessages((prev) =>
          prev.map((message) =>
            message.id === replyId
              ? { ...message, text: answer, chips: local.chips, section: local.section }
              : message,
          ),
        )
        finish(answer)
        return
      }

      setLive(false)
      revealLocally(replyId, local.text, local.chips, local.section, () => finish(local.text))
    },
    [revealLocally, speak],
  )

  // Seed the opening message once, and stop any in-flight work on close.
  useEffect(() => {
    if (!open) {
      abortRef.current?.abort()
      if (streamRef.current) window.clearInterval(streamRef.current)
      streamRef.current = null
      window.speechSynthesis?.cancel()
      setBusy(false)
      handledRef.current = undefined
      return
    }

    if (!seededRef.current) {
      seededRef.current = true
      setMessages([
        {
          id: idRef.current++,
          role: 'assistant',
          text: assistantPersona.intro,
          chips: STARTER_CHIPS,
        },
      ])
    }

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 140)
    return () => window.clearTimeout(focusTimer)
  }, [open])

  // A question handed in from a button elsewhere on the page.
  useEffect(() => {
    if (!open || !question) return
    if (handledRef.current === question) return
    handledRef.current = question
    void send(question)
  }, [open, question, send])

  useEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, busy])

  useEffect(
    () => () => {
      abortRef.current?.abort()
      if (streamRef.current) window.clearInterval(streamRef.current)
      window.speechSynthesis?.cancel()
    },
    [],
  )

  const lastAssistant = [...messages].reverse().find((message) => message.role === 'assistant')
  const thinking = busy && !lastAssistant?.text

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          role="dialog"
          aria-label="Ask Spoorthi's AI"
          initial={{ y: 24, scale: 0.97 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="fixed inset-x-3 bottom-3 z-[86] flex max-h-[min(82vh,620px)] flex-col overflow-hidden rounded-2xl border border-line/12 bg-base/95 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[400px]"
        >
          <header className="flex items-start justify-between gap-3 border-b border-line/10 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-lime/35 bg-lime/10 text-lime">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-display text-sm font-medium leading-none">
                  Ask Spoorthi&apos;s AI
                </p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-lime">
                  <span className="h-1 w-1 rounded-full bg-lime" />
                  {busy
                    ? 'thinking…'
                    : live === true
                      ? 'live model'
                      : live === false
                        ? 'from my notes'
                        : assistantPersona.status}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setVoice((prev) => !prev)}
                aria-label={voice ? 'Turn voice off' : 'Read answers aloud'}
                aria-pressed={voice}
                title={voice ? 'Voice on' : 'Voice off'}
                className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-full border transition-colors',
                  voice
                    ? 'border-lime/50 text-lime'
                    : 'border-line/15 text-muted hover:border-lime/50 hover:text-lime',
                )}
              >
                {voice ? (
                  <Volume2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" strokeWidth={1.8} />
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-line/15 text-muted transition-colors hover:border-lime/50 hover:text-lime focus-ring"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </header>

          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            className="min-h-[180px] flex-1 space-y-2.5 overflow-y-auto px-4 py-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'max-w-[88%] whitespace-pre-line rounded-2xl px-3 py-2 text-[12.5px] leading-relaxed',
                  message.role === 'user'
                    ? 'ml-auto rounded-br-sm bg-lime/12 text-ink'
                    : 'rounded-bl-sm border border-line/10 bg-surface/60 text-ink/85',
                )}
              >
                {message.text}
              </div>
            ))}

            {thinking && (
              <div
                aria-hidden="true"
                className="flex w-14 items-center justify-center gap-1 rounded-2xl rounded-bl-sm border border-line/10 bg-surface/60 px-3 py-2.5"
              >
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-1 w-1 animate-blink rounded-full bg-muted"
                    style={{ animationDelay: `${dot * 160}ms` }}
                  />
                ))}
              </div>
            )}

            {!busy && lastAssistant?.chips && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {lastAssistant.chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => void send(chip)}
                    className="rounded-full border border-line/15 bg-surface/40 px-2.5 py-1.5 text-left text-[11px] text-ink/75 transition-colors hover:border-lime/50 hover:bg-lime/8 hover:text-ink focus-ring"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {!busy && lastAssistant?.section && (
              <button
                type="button"
                onClick={() => {
                  onClose()
                  goToSection(lastAssistant.section)
                }}
                className="link-underline inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-lime"
              >
                Go to {sectionLabels[lastAssistant.section] ?? lastAssistant.section}
                <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
              </button>
            )}

            {!busy && live === false && (
              <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                <Clock className="h-2.5 w-2.5" strokeWidth={2} />
                live model offline — answered from the notes
              </p>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (!busy) void send(input)
            }}
            className="border-t border-line/10 px-3 pb-2 pt-3"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about projects, stack, experience…"
                aria-label="Ask a question"
                autoComplete="off"
                maxLength={600}
                className="h-10 w-full rounded-full border border-line/15 bg-surface/60 px-4 text-[12px] text-ink placeholder:text-muted focus:border-lime/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send question"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime-bright text-void transition-opacity disabled:opacity-35"
              >
                <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 px-1">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
              >
                <Mail className="h-2.5 w-2.5" strokeWidth={2} />
                {profile.email}
              </a>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                own notes only
              </span>
            </div>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
