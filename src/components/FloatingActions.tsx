import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Download } from 'lucide-react'
import { profile } from '@/data/site'
import { useScrolled } from '@/hooks/useEnvironment'
import { lenisScrollTo } from '@/hooks/useSmoothScroll'

/**
 * Persistent floating actions: resume download and back-to-top.
 * The avatar dock and chat launcher mount into this same rail in later phases.
 */
export function FloatingActions() {
  const scrolled = useScrolled(600)

  const resumeHref = profile.resumeUrl

  return (
    <div className="pointer-events-none fixed bottom-5 left-4 z-[58] flex flex-col items-start gap-2 sm:bottom-6 sm:left-6">
      <motion.a
        href={resumeHref}
        download={profile.resumeFileName}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="pointer-events-auto group inline-flex items-center gap-2 rounded-full border border-line/15 bg-base/70 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/80 backdrop-blur-xl transition-colors hover:border-lime/60 hover:text-lime focus-ring"
        data-cursor="link"
      >
        <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" strokeWidth={1.8} />
        <span className="hidden sm:inline">Resume</span>
      </motion.a>

      <AnimatePresence>
        {scrolled && (
          <motion.button
            type="button"
            onClick={() => lenisScrollTo('#home')}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-line/15 bg-base/70 text-ink/70 backdrop-blur-xl transition-colors hover:border-lime/60 hover:text-lime focus-ring"
            aria-label="Back to top"
            data-cursor="link"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={1.8} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
