import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

type Props = {
  children: React.ReactNode
  className?: string
  /** Max rotation in degrees. */
  max?: number
  spotlight?: boolean
}

/**
 * Wraps content in a card with a spring-damped 3D tilt and a lime spotlight
 * that follows the cursor (exposed as --mx / --my for `.spotlight`).
 */
export function TiltCard({ children, className, max = 7, spotlight = true }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 180, damping: 20 })
  const rotateY = useSpring(ry, { stiffness: 180, damping: 20 })

  const handleMove = (event: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    if (reduce) return
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
  }

  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={cn('relative preserve-3d', spotlight && 'spotlight', className)}
    >
      {children}
    </motion.div>
  )
}
