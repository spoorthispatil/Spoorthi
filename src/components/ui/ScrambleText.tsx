import { useCallback, useEffect, useRef, useState } from 'react'
import { SCRAMBLE_CHARS, cn } from '@/lib/utils'

type Props = {
  text: string
  className?: string
  /** Run the scramble once when mounted. */
  auto?: boolean
  delay?: number
  as?: 'span' | 'h1' | 'h2' | 'p'
}

/**
 * Text that decodes itself on hover (and optionally on mount).
 * Falls back to plain text when reduced motion is requested.
 */
export function ScrambleText({ text, className, auto = false, delay = 0, as = 'span' }: Props) {
  const [display, setDisplay] = useState(auto ? '' : text)
  const timers = useRef<number[]>([])
  const Tag = as

  const run = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text)
      return
    }

    timers.current.forEach((t) => window.clearInterval(t))
    timers.current = []

    let frame = 0
    const total = Math.max(14, text.length * 2)

    const interval = window.setInterval(() => {
      frame += 1
      const revealed = Math.floor((frame / total) * text.length)
      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' '
            if (index < revealed) return char
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          })
          .join(''),
      )
      if (frame >= total) {
        window.clearInterval(interval)
        setDisplay(text)
      }
    }, 30)

    timers.current.push(interval)
  }, [text])

  useEffect(() => {
    if (!auto) return
    const timeout = window.setTimeout(run, delay)
    return () => window.clearTimeout(timeout)
  }, [auto, delay, run])

  useEffect(() => () => timers.current.forEach((t) => window.clearInterval(t)), [])

  return (
    <Tag
      className={cn('inline-block', className)}
      onMouseEnter={run}
      onFocus={run}
      aria-label={text}
    >
      <span aria-hidden="true">{display || '\u00A0'}</span>
    </Tag>
  )
}
