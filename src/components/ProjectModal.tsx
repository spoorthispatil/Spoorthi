import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileText, Github, X } from 'lucide-react'
import type { Project } from '@/data/projects'
import { CountUp } from './ui/CountUp'

type Props = {
  project: Project | null
  onClose: () => void
}

/**
 * Full case study. Opens as a spring-driven sheet, locks scroll, traps focus
 * to the close button and closes on Escape or backdrop click.
 */
export function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[88] flex items-end justify-center px-3 pb-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close case study"
            className="absolute inset-0 bg-void/75 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 60, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 190, damping: 24 }}
            className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line/12 bg-base/95 shadow-[0_50px_140px_-50px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line/10 px-5 py-4 sm:px-8 sm:py-5">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                  Case study {project.index} — {project.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-medium uppercase tracking-tight sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line/15 text-ink/70 transition-colors hover:border-lime/60 hover:text-lime focus-ring"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[15px] leading-relaxed text-ink/85">{project.tagline}</p>

              <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line/10 bg-line/10 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="bg-surface/60 px-4 py-4">
                    <dt className="sr-only">{metric.label}</dt>
                    <dd>
                      <span className="font-display text-2xl font-medium text-lime">
                        <CountUp
                          value={metric.value}
                          decimals={metric.decimals}
                          prefix={metric.prefix}
                          suffix={metric.suffix}
                        />
                      </span>
                      <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                        {metric.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 space-y-6">
                {[
                  { label: 'The problem', body: project.problem },
                  { label: 'My role', body: project.contribution },
                  { label: 'Outcome', body: project.results },
                  { label: 'What I learned', body: project.learned },
                ].map((block) => (
                  <section key={block.label}>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-coral">
                      {block.label}
                    </h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink/75">{block.body}</p>
                  </section>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-coral">
                  Stack
                </h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line/12 bg-surface/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/70"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/10 px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-2">
                {project.links?.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-lime/60 bg-lime/10 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-lime transition-colors hover:bg-lime hover:text-void focus-ring"
                  >
                    Live demo
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </a>
                )}
                {project.links?.altLive && (
                  <a
                    href={project.links.altLive.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-lime/60 hover:text-lime focus-ring"
                  >
                    {project.links.altLive.label}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </a>
                )}
                {project.links?.repo && (
                  <a
                    href={project.links.repo.replace(/\.git$/, '')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-lime/60 hover:text-lime focus-ring"
                  >
                    <Github className="h-3.5 w-3.5" strokeWidth={1.8} />
                    Source
                  </a>
                )}
                {project.links?.report && (
                  <a
                    href={project.links.report}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-lime/60 hover:text-lime focus-ring"
                  >
                    <FileText className="h-3.5 w-3.5" strokeWidth={1.8} />
                    Report
                  </a>
                )}
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                esc to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
