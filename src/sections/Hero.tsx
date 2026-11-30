import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { heroStats, profile } from '@/data/site'
import { useLowPower } from '@/hooks/useEnvironment'
import { lenisScrollTo } from '@/hooks/useSmoothScroll'
import { SCRAMBLE_CHARS, cn } from '@/lib/utils'
import { CountUp } from '@/components/ui/CountUp'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { RotatingRoles } from '@/components/RotatingRoles'

const HeroCanvas = lazy(() => import('@/components/HeroCanvas'))

type Props = {
  ready: boolean
  onAsk: (question?: string) => void
}

const NAME_LINES = ['Spoorthi', 'S Patil']

/**
 * Hero name: letters rise individually with a stagger, then scramble on hover.
 * Each line is a masked overflow container so the rise is clean.
 */
function HeroName() {
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState<string[]>(NAME_LINES)
  const timers = useRef<number[]>([])

  const scramble = () => {
    if (reduce) return
    timers.current.forEach((t) => window.clearInterval(t))
    let frame = 0
    const total = 22
    const interval = window.setInterval(() => {
      frame += 1
      setDisplay(
        NAME_LINES.map((line) =>
          line
            .split('')
            .map((char, i) => {
              if (char === ' ') return ' '
              const lockAt = 6 + i * 1.6
              if (frame > lockAt + 6) return char
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
            })
            .join(''),
        ),
      )
      if (frame >= total) {
        window.clearInterval(interval)
        setDisplay(NAME_LINES)
      }
    }, 34)
    timers.current.push(interval)
  }

  useEffect(() => () => timers.current.forEach((t) => window.clearInterval(t)), [])

  return (
    <h1
      className="select-none font-display text-[clamp(3.4rem,11.5vw,9.5rem)] font-medium uppercase leading-[0.82] tracking-tightest"
      onMouseEnter={scramble}
      aria-label={profile.name}
    >
      {NAME_LINES.map((line, lineIndex) => (
        <span key={line} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
          <span className={cn('block', lineIndex === 1 && 'outline-text')}>
            {display[lineIndex].split('').map((char, charIndex) => (
              <motion.span
                key={`${lineIndex}-${charIndex}`}
                className="inline-block whitespace-pre will-change-transform"
                initial={reduce ? { y: 0, opacity: 0 } : { y: '115%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: reduce ? 0.25 : 1.05,
                  delay: reduce ? 0 : 0.08 + lineIndex * 0.12 + charIndex * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  )
}

/** Hero section: 3D field, name, role typewriter, CTAs and the stat strip. */
export function Hero({ ready, onAsk }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const lowPower = useLowPower()
  const reduce = useReducedMotion()
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.01,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const showCanvas = useMemo(() => !lowPower && inView, [lowPower, inView])

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-28 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
        {showCanvas ? (
          <Suspense fallback={<HeroFallback />}>
            <HeroCanvas />
          </Suspense>
        ) : (
          <HeroFallback />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base/85" />
      </div>

      <div className="shell relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <motion.div {...rise(0.1)} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/8 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-lime">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-lime animate-pulse-ring" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-lime" />
              </span>
              Open to fresher roles
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Hubli, Karnataka · IN
            </span>
          </motion.div>

          <div className={cn(!ready && 'opacity-0')}>
            <HeroName />
          </div>

          <motion.div
            {...rise(0.55)}
            className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-6"
          >
            <p className="font-mono text-sm uppercase tracking-[0.16em] text-ink/70">
              <RotatingRoles />
            </p>
            <span className="hidden h-4 w-px bg-line/20 sm:block" />
            <p className="max-w-sm text-[13px] leading-relaxed text-muted sm:text-sm">
              I turn messy data into decisions and ship the interfaces that carry them.
            </p>
          </motion.div>

          <motion.div {...rise(0.7)} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="primary"
              size="lg"
              href="#projects"
              onClick={(event) => {
                event.preventDefault()
                lenisScrollTo('#projects')
              }}
              icon={<ArrowUpRight className="h-4 w-4" strokeWidth={2} />}
            >
              View projects
            </MagneticButton>

            <MagneticButton
              variant="outline"
              size="lg"
              onClick={() => onAsk()}
              icon={<Sparkles className="h-4 w-4" strokeWidth={1.8} />}
              iconPosition="left"
            >
              Ask my AI
            </MagneticButton>

            <MagneticButton
              variant="ghost"
              size="lg"
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              icon={<Download className="h-4 w-4" strokeWidth={1.8} />}
              iconPosition="left"
            >
              Resume
            </MagneticButton>
          </motion.div>
        </div>

        <motion.aside
          {...rise(0.85)}
          className="lg:col-span-4 lg:justify-self-end"
          aria-label="At a glance"
        >
          <div className="glass gradient-border relative w-full max-w-xs rounded-2xl p-5 lg:mb-4">
            <p className="eyebrow mb-4">Currently</p>
            <p className="text-[13px] leading-relaxed text-ink/85">
              BCA &apos;27 at KLE Technological University — building in the space between data and
              product.
            </p>
            <dl className="mt-5 space-y-2.5 border-t border-line/10 pt-4 font-mono text-[10px] uppercase tracking-[0.14em]">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Focus</dt>
                <dd className="text-right text-ink/80">Data · ML · Web</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Based in</dt>
                <dd className="text-right text-ink/80">Hubli, IN</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Status</dt>
                <dd className="flex items-center gap-1.5 text-right text-lime">
                  <span className="h-1 w-1 rounded-full bg-lime" /> Available
                </dd>
              </div>
            </dl>
          </div>
        </motion.aside>
      </div>

      <motion.div
        {...rise(1)}
        className="shell relative z-10 mt-12 sm:mt-16"
        aria-label="Key numbers"
      >
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10 sm:grid-cols-4">
          {heroStats.map((stat) => (
            <div key={stat.label} className="bg-base/70 px-4 py-5 backdrop-blur-sm sm:px-5 sm:py-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <div className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                  <CountUp
                    value={stat.value}
                    decimals={stat.decimals}
                    prefix={'prefix' in stat ? stat.prefix : ''}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="shell relative z-10 mt-8 flex items-center justify-between"
      >
        <button
          type="button"
          onClick={() => lenisScrollTo('#about')}
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-lime focus-ring"
          data-cursor="link"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line/20 transition-colors group-hover:border-lime/60">
            <ArrowDown className="h-3 w-3 animate-bounce" strokeWidth={1.8} />
          </span>
          Scroll to explore
        </button>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          {new Date().getFullYear()} — Portfolio v1
        </span>
      </motion.div>
    </section>
  )
}

/** CSS-only stand-in for the WebGL field on low-power devices. */
function HeroFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-[70vmin] w-[70vmin]">
        <div
          className="absolute inset-0 rounded-full opacity-70 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(198,255,61,0.35), transparent 55%), radial-gradient(circle at 70% 70%, rgba(255,107,74,0.3), transparent 55%)',
          }}
        />
        <div className="absolute inset-[12%] rounded-full border border-lime/20 animate-float-slow" />
        <div className="absolute inset-[24%] rounded-full border border-coral/20" />
        <div className="absolute inset-[36%] rounded-full border border-paper/10" />
        <div className="absolute inset-[46%] rounded-full bg-lime/10 blur-2xl" />
      </div>
    </div>
  )
}
