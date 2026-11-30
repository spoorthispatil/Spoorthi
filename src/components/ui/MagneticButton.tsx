import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'coral' | 'outline' | 'ghost'

type Props = {
  children: React.ReactNode
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
  href?: string
  target?: string
  rel?: string
  download?: boolean | string
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  className?: string
  strength?: number
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  ariaLabel?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-lime-bright text-void border border-lime-bright hover:shadow-[0_0_40px_-6px_rgba(198,255,61,0.55)]',
  coral:
    'bg-coral-bright text-void border border-coral-bright hover:shadow-[0_0_40px_-6px_rgba(255,107,74,0.55)]',
  outline: 'border border-line/25 text-ink hover:border-lime/70 hover:text-lime',
  ghost: 'border border-transparent text-ink hover:text-lime',
}

const sizes = {
  sm: 'h-9 px-4 text-[12px]',
  md: 'h-11 px-6 text-[13px]',
  lg: 'h-14 px-8 text-sm',
}

type Ripple = { id: number; x: number; y: number }

/**
 * Button that leans toward the cursor on hover and emits a ripple on click.
 * Renders as an anchor when `href` is set, otherwise as a button.
 */
export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  download,
  variant = 'primary',
  size = 'md',
  className,
  strength = 0.35,
  icon,
  iconPosition = 'right',
  ariaLabel,
  type = 'button',
  disabled,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [ripples, setRipples] = useState<Ripple[]>([])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 })
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 })

  const handleMove = (event: React.MouseEvent) => {
    if (reduce) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    my.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (rect) {
      const ripple = {
        id: Date.now(),
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      }
      setRipples((prev) => [...prev, ripple])
      window.setTimeout(
        () => setRipples((prev) => prev.filter((item) => item.id !== ripple.id)),
        650,
      )
    }
    onClick?.(event)
  }

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              className="absolute h-2 w-2 rounded-full bg-void/25"
              style={{ left: ripple.x - 4, top: ripple.y - 4 }}
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 32, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.62, ease: 'easeOut' }}
            />
          ))}
        </AnimatePresence>
      </span>
      {icon && iconPosition === 'left' && (
        <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  )

  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-mono uppercase tracking-[0.14em] transition-colors duration-300 focus-ring',
    variants[variant],
    sizes[size],
    disabled && 'pointer-events-none opacity-40',
    className,
  )

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="inline-block"
      data-cursor="link"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          aria-label={ariaLabel}
          onClick={handleClick}
          className={classes}
        >
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={handleClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={classes}
        >
          {inner}
        </button>
      )}
    </motion.div>
  )
}
