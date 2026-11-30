import { useEffect, useState } from 'react'
import { profile } from '@/data/site'
import { cn } from '@/lib/utils'

type Props = { className?: string }

/** Typewriter that cycles through the role list with a blinking caret. */
export function RotatingRoles({ className }: Props) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const role = profile.roles[index]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setText(role)
      const loop = window.setInterval(
        () => setIndex((prev) => (prev + 1) % profile.roles.length),
        2600,
      )
      return () => window.clearInterval(loop)
    }

    const done = !deleting && text === role
    const cleared = deleting && text === ''

    if (done) {
      const t = window.setTimeout(() => setDeleting(true), 1700)
      return () => window.clearTimeout(t)
    }
    if (cleared) {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % profile.roles.length)
      return
    }

    const t = window.setTimeout(
      () => {
        setText((prev) =>
          deleting ? role.slice(0, prev.length - 1) : role.slice(0, prev.length + 1),
        )
      },
      deleting ? 38 : 72,
    )
    return () => window.clearTimeout(t)
  }, [text, deleting, index])

  return (
    <span className={cn('inline-flex items-baseline gap-1', className)} aria-live="polite">
      <span className="text-lime">{text}</span>
      <span
        aria-hidden="true"
        className="inline-block h-[0.95em] w-[2px] translate-y-[0.08em] animate-blink bg-coral"
      />
      <span className="sr-only">{profile.roles.join(', ')}</span>
    </span>
  )
}
