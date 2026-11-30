import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

/** Simple rise-and-fade reveal used for body copy and cards. */
export function Reveal({ children, className, delay = 0, y = 28, once = true }: RevealProps) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-12% 0px -8% 0px' }}
      transition={{ duration: reduce ? 0.2 : 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

type MaskedLineProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}

/** One masked line that slides up from behind its own baseline. */
export function MaskedLine({ children, className, delay = 0, duration = 0.9 }: MaskedLineProps) {
  const reduce = useReducedMotion()
  return (
    <span className={cn('block overflow-hidden pb-[0.12em]', className)}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: reduce ? 0 : '110%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        transition={{ duration: reduce ? 0.2 : duration, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}
