import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { useKonami } from '@/hooks/useKonami'
import { Nav } from '@/components/Nav'
import { Backdrop } from '@/components/Backdrop'
import { Preloader } from '@/components/Preloader'
import { Cursor } from '@/components/Cursor'
import { ScrollProgress } from '@/components/ScrollProgress'
import { CommandPalette } from '@/components/CommandPalette'
import { AskPanel } from '@/components/AskPanel'
import { Confetti } from '@/components/Confetti'
import { FloatingActions } from '@/components/FloatingActions'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'
import { Experience } from '@/sections/Experience'
import { Education } from '@/sections/Education'
import { Contact } from '@/sections/Contact'
import { Footer } from '@/sections/Footer'

export default function App() {
  const [booting, setBooting] = useState(true)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [ask, setAsk] = useState<{ open: boolean; question?: string }>({ open: false })
  const [celebrating, setCelebrating] = useState(false)
  const [showHire, setShowHire] = useState(false)
  const [hireDismissed, setHireDismissed] = useState(false)

  useSmoothScroll(!booting)

  const openAsk = useCallback((question?: string) => {
    setAsk({ open: true, question })
  }, [])

  const celebrate = useCallback(() => {
    setCelebrating(true)
    window.setTimeout(() => setCelebrating(false), 5200)
  }, [])

  useKonami(celebrate)

  // Command palette shortcut.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Hidden "hire me" nudge, revealed after 30 seconds on the page.
  useEffect(() => {
    const timer = window.setTimeout(() => setShowHire(true), 30_000)
    return () => window.clearTimeout(timer)
  }, [])

  const showHireButton = showHire && !hireDismissed && !ask.open && !paletteOpen

  return (
    <div className="relative min-h-screen">
      <Backdrop />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <Cursor />

      {booting && <Preloader onDone={() => setBooting(false)} />}

      <Nav onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main">
        <Hero ready={!booting} onAsk={openAsk} />
        <About onAsk={openAsk} />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenChat={() => {
          setPaletteOpen(false)
          openAsk()
        }}
      />

      <AskPanel open={ask.open} question={ask.question} onClose={() => setAsk({ open: false })} />

      <Confetti key={celebrating ? 'fire' : 'idle'} fire={celebrating} />

      <AnimatePresence>
        {showHireButton && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 left-1/2 z-[57] -translate-x-1/2 sm:bottom-6"
          >
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-lime/30 blur-md animate-pulse-ring"
              />
              <a
                href="#contact"
                className="relative flex items-center gap-2 rounded-full border border-lime/50 bg-lime-bright px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-void shadow-glow"
              >
                <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
                Hire me
              </a>
              <button
                type="button"
                onClick={() => setHireDismissed(true)}
                aria-label="Dismiss hire me prompt"
                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-line/20 bg-base text-muted"
              >
                <X className="h-2.5 w-2.5" strokeWidth={2} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {celebrating && (
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="status"
            className="fixed left-1/2 top-20 z-[86] -translate-x-1/2 rounded-full border border-lime/40 bg-base/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-lime backdrop-blur-md"
          >
            ↑↑↓↓←→←→BA — you found it
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
