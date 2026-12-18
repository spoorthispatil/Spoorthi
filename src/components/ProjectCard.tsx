import { ArrowUpRight, FileText, Github } from 'lucide-react'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'
import { CountUp } from './ui/CountUp'
import { TiltCard } from './ui/TiltCard'

type Props = {
  project: Project
  onOpen: (project: Project) => void
}

/**
 * A single project card. The whole card is clickable through a stretched
 * button (keeps semantics correct), with a tilt, a cursor spotlight, stack
 * badges and animated metrics.
 */
export function ProjectCard({ project, onOpen }: Props) {
  const accentClass = project.accent === 'lime' ? 'text-lime' : 'text-coral'
  const accentBg = project.accent === 'lime' ? 'bg-lime' : 'bg-coral'

  return (
    <TiltCard
      max={4}
      className="h-full w-full rounded-2xl"
    >
      <article
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/10 bg-surface/55 p-5 backdrop-blur-md transition-shadow duration-500 hover:shadow-card sm:p-7 lg:flex-row lg:gap-8"
        data-cursor="view"
      >
        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              {project.index} / {project.year}
            </span>
            <div className="flex items-center gap-2">
              <span className={cn('h-1.5 w-1.5 rounded-full', accentBg)} aria-hidden="true" />
            </div>
          </div>

          <h3 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium uppercase leading-[0.95] tracking-tightest text-ink">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="text-left after:absolute after:inset-0 after:z-10 after:content-[''] focus-ring"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted sm:text-sm">
            {project.tagline}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line/12 bg-base/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-end justify-between gap-4 pt-8">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70 transition-colors group-hover:text-lime">
              Case study
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </span>
            <div className="relative z-20 flex items-center gap-3">
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-lime link-underline focus-ring"
                >
                  Live <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                </a>
              )}
              {project.links?.repo && (
                <a
                  href={project.links.repo.replace(/\.git$/, '')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source on GitHub`}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-lime focus-ring"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.8} /> Code
                </a>
              )}
              {project.links?.report && (
                <a
                  href={project.links.report}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} project report (PDF)`}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-lime focus-ring"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.8} /> Report
                </a>
              )}
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted lg:hidden">
              {project.role}
            </span>
          </div>
        </div>

        <div className="mt-6 flex w-full shrink-0 flex-col justify-between rounded-xl border border-line/10 bg-base/45 p-5 lg:mt-0 lg:w-[38%]">
          <div>
            <p className="eyebrow mb-4">Signals</p>
            <dl className="space-y-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="sr-only">{metric.label}</dt>
                  <dd>
                    <span
                      className={cn(
                        'font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-none tracking-tight',
                        accentClass,
                      )}
                    >
                      <CountUp
                        value={metric.value}
                        decimals={metric.decimals}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                    </span>
                    <span className="mt-1.5 block font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
                      {metric.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 border-t border-line/10 pt-4">
            <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
              {project.role}
            </p>
          </div>
        </div>
      </article>
    </TiltCard>
  )
}
