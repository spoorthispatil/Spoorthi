import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const LINES = [
  '> initializing spoorthi.portfolio ...',
  '> loading design system .......... ok',
  '> compiling motion choreography .. ok',
  '> mounting neural field .......... ok',
  '> ready.',
]

type Props = { onDone: () => void }

/**
 * Boot sequence: terminal types itself out while a counter runs to 100%.
 * The overlay then wipes upward to reveal the hero.
 */
export function Preloader({ onDone }: Props) {
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState<string[]>([])
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (reduce) {
      setTyped(LINES)
      setProgress(100)
      const t = window.setTimeout(() => setLeaving(true), 250)
      return () => window.clearTimeout(t)
    }

    let line = 0
    let char = 0
    const interval = window.setInterval(() => {
      const current = LINES[line]
      if (!current) return
      char += 1
      setTyped((prev) => {
        const next = [...prev]
        next[line] = current.slice(0, char)
        return next
      })
      if (char >= current.length) {
        line += 1
        char = 0
        if (line >= LINES.length) window.clearInterval(interval)
      }
    }, 18)

    const start = performance.now()
    const duration = 2200
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      setProgress(Math.round(t * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else window.setTimeout(() => setLeaving(true), 320)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      window.clearInterval(interval)
      cancelAnimationFrame(raf)
    }
  }, [reduce])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const done = () => onDone()

  return (
    <AnimatePresence onExitComplete={done}>
      {!leaving && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#08080C] px-6 py-8 font-mono text-[#F3F1EA] sm:px-10 sm:py-10"
          exit={{ y: '-100%' }}
          transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-start justify-between text-[10px] uppercase tracking-[0.25em] text-[#7C7C88]">
            <span>{'"Personal archive / 2026"'}</span>
            <span className="hidden sm:block">hubli · in</span>
          </div>

          <div className="mx-auto w-full max-w-2xl">
            <div className="min-h-[132px] space-y-1.5 text-[12px] leading-relaxed sm:text-[13px]">
              {LINES.map((line, i) => (
                <div
                  key={line}
                  className={i === LINES.length - 1 ? 'text-[#C6FF3D]' : 'text-[#F3F1EA]/70'}
                >
                  {typed[i] ?? ''}
                  {i === typed.length - 1 && typed.length - 1 < LINES.length && (
                    <span className="animate-blink ml-0.5 inline-block h-3 w-[7px] translate-y-[1px] bg-[#C6FF3D]" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-end justify-between">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#7C7C88]">
                Spoorthi S Patil
              </span>
              <span className="font-display text-5xl font-light tabular-nums sm:text-6xl">
                {String(progress).padStart(3, '0')}
                <span className="text-[#C6FF3D]">%</span>
              </span>
            </div>

            <div className="mt-4 h-px w-full overflow-hidden bg-white/15">
              <motion.div
                className="h-full bg-[#C6FF3D]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#7C7C88]">
            <span>data · ml · web</span>
            <span className="hidden sm:block">enter to skip</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
