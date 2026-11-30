import { useEffect, useRef, useState } from 'react'
import { hasFinePointer, lerp } from '@/lib/utils'

type CursorMode = 'default' | 'link' | 'view' | 'drag' | 'text'

const LABELS: Record<CursorMode, string> = {
  default: '',
  link: '',
  view: 'VIEW',
  drag: 'DRAG',
  text: '',
}

const TEXT_TARGETS = 'input, textarea, select, [contenteditable="true"]'

/**
 * Glowing dot + trailing ring. The ring lags the raw pointer for weight, grows
 * over links and shows VIEW / DRAG over labelled targets. Disabled on touch
 * devices and when reduced motion is requested.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>('default')
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    if (!hasFinePointer()) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.documentElement.classList.add('cursor-custom')

    let pointerX = window.innerWidth / 2
    let pointerY = window.innerHeight / 2
    let ringX = pointerX
    let ringY = pointerY
    let frame = 0

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      setVisible(true)

      const origin = event.target as HTMLElement | null
      // Over text fields the native caret takes over (see index.css).
      if (origin?.closest(TEXT_TARGETS)) {
        setMode('text')
        return
      }

      const target = origin?.closest<HTMLElement>('[data-cursor], a, button, [role="button"]')
      const explicit = target?.dataset.cursor as CursorMode | undefined
      if (explicit) setMode(explicit)
      else if (target) setMode('link')
      else setMode('default')
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    const loop = () => {
      // Tight follow: a long trail makes clicking feel imprecise.
      ringX = lerp(ringX, pointerX, 0.34)
      ringY = lerp(ringY, pointerY, 0.34)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      document.documentElement.classList.remove('cursor-custom')
    }
  }, [])

  const labelled = mode === 'view' || mode === 'drag'
  const show = visible && mode !== 'text'
  const size = labelled ? 72 : mode === 'link' ? 46 : 30

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[96] hidden md:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out"
        style={{
          width: size,
          height: size,
          opacity: show ? 1 : 0,
          borderColor: labelled
            ? 'rgb(var(--cursor) / 0.9)'
            : 'rgb(var(--cursor) / 0.45)',
          backgroundColor: labelled ? 'rgb(var(--cursor) / 0.12)' : 'transparent',
          scale: pressed ? '0.82' : '1',
        }}
      >
        <span
          className="font-mono text-[9px] uppercase tracking-[0.2em] text-lime transition-opacity duration-200"
          style={{ opacity: labelled ? 1 : 0 }}
        >
          {LABELS[mode]}
        </span>
      </div>
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 rounded-full transition-opacity duration-150"
        style={{
          opacity: show ? (labelled ? 0 : 1) : 0,
          background: 'rgb(var(--cursor))',
          boxShadow:
            '0 0 0 1px rgb(var(--bg) / 0.45), 0 0 12px rgb(var(--cursor) / 0.75)',
        }}
      />
    </div>
  )
}
