import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'
import { navItems } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useEnvironment'
import { lenisScrollTo } from '@/hooks/useSmoothScroll'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'

type Props = {
  onOpenPalette: () => void
}

const SECTION_IDS = navItems.map((item) => item.id)

/**
 * Sticky header that condenses into a floating glass pill once you scroll.
 * The active section is tracked by an IntersectionObserver and marked with a
 * shared-layout lime indicator.
 */
export function Nav({ onOpenPalette }: Props) {
  const scrolled = useScrolled(80)
  const active = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const [spinning, setSpinning] = useState(false)

  const go = (id: string) => {
    setMenuOpen(false)
    lenisScrollTo(`#${id}`)
  }

  const spinLogo = () => {
    setSpinning(true)
    window.setTimeout(() => setSpinning(false), 900)
    lenisScrollTo('#home')
  }

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-lime-bright focus:px-5 focus:py-2 focus:font-mono focus:text-xs focus:text-void"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[60] px-4 pt-3 sm:px-6"
      >
        <div
          className={cn(
            'mx-auto flex items-center justify-between gap-3 transition-all duration-500 ease-editorial',
            scrolled
              ? 'mt-1 max-w-4xl rounded-full border border-line/10 bg-base/70 px-4 py-2 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-5'
              : 'max-w-shell border border-transparent px-1 py-3',
          )}
        >
          <button
            type="button"
            onClick={spinLogo}
            className="group flex items-center gap-2.5 focus-ring"
            aria-label="Spoorthi S Patil — back to top"
            data-cursor="link"
          >
            <motion.span
              animate={spinning ? { rotate: 360, scale: [1, 1.15, 1] } : { rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative flex h-8 w-8 items-center justify-center rounded-full border border-lime/40 bg-lime/10 font-display text-[13px] font-medium text-lime"
            >
              S
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-coral" />
            </motion.span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-ink/80 sm:block">
              spoorthi<span className="text-lime">.</span>
            </span>
          </button>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors',
                        isActive ? 'text-void' : 'text-ink/85 hover:text-ink',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-lime-bright"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-full border border-line/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70 transition-colors hover:border-lime/50 hover:text-lime sm:flex focus-ring"
              aria-label="Open command palette"
              data-cursor="link"
            >
              <Command className="h-3 w-3" strokeWidth={1.8} />
              <span>K</span>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-ink/80 transition-colors hover:border-lime/60 hover:text-lime lg:hidden focus-ring"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[75] bg-base/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, clipPath: 'circle(0% at 90% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 90% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 90% 6%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-full flex-col px-6 pb-10 pt-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line/20 text-ink"
                >
                  <X className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </div>

              <ul className="mt-14 space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}
                  >
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      className="group flex w-full items-baseline justify-between border-b border-line/10 py-4 text-left"
                    >
                      <span className="font-display text-3xl uppercase tracking-tight text-ink">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        0{i + 1}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between pt-8">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-lime"
                >
                  Hire me <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Hubli, IN
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
