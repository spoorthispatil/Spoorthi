import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, MoveHorizontal } from 'lucide-react'
import { projects, type Project } from '@/data/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectModal } from '@/components/ProjectModal'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

const featured = projects.filter((project) => project.featured)
const smaller = projects.filter((project) => !project.featured)

/**
 * Projects as a pinned horizontal gallery on desktop. GSAP owns the x
 * translation and ScrollTrigger ties it to vertical scroll; below 1024px the
 * same track becomes a native snap-scrolling carousel (no pinning, no JS).
 */
export function Projects() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const distance = () =>
        Math.max(track.scrollWidth - document.documentElement.clientWidth + 40, 0)

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
            if (hintRef.current) hintRef.current.style.opacity = `${1 - self.progress * 0.9}`
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(track, { x: 0 })
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="projects" className="relative pt-20 sm:pt-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            title="Projects"
            lines={['Selected', 'work']}
            description="Five builds where the analysis and the interface had to agree with each other. Open a card for the full case study."
          />
          <Reveal delay={0.2}>
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span className="text-lime">0{featured.length}</span>
              <span className="h-px w-10 bg-line/25" />
              <span>case studies</span>
            </div>
          </Reveal>
        </div>
      </div>

      <div ref={wrapRef} className="relative mt-10 lg:mt-0">
        <div className="flex flex-col justify-center overflow-hidden py-8 lg:h-[100svh] lg:py-0">
          <div
            ref={trackRef}
            className="no-scrollbar flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] lg:pb-0"
            data-cursor="drag"
          >
            {featured.map((project) => (
              <div
                key={project.id}
                className="w-[88vw] max-w-[900px] shrink-0 snap-center sm:w-[80vw] lg:w-[62vw] lg:max-w-[900px]"
              >
                <ProjectCard project={project} onOpen={setSelected} />
              </div>
            ))}

            <div className="hidden w-[24vw] shrink-0 flex-col justify-center pl-8 lg:flex">
              <p className="font-display text-4xl uppercase leading-none tracking-tightest text-ink/80">
                More
                <br />
                <span className="outline-text">soon</span>
              </p>
              <a
                href="https://github.com/spoorthispatil"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-lime link-underline"
              >
                GitHub archive <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>

          <div className="shell mt-6 hidden items-center gap-5 lg:flex">
            <div className="h-px flex-1 bg-line/12">
              <div
                ref={barRef}
                className="h-px origin-left scale-x-0 bg-lime"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <div
              ref={hintRef}
              className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition-opacity"
            >
              <MoveHorizontal className="h-3.5 w-3.5 text-lime" strokeWidth={1.8} />
              scroll to move
            </div>
          </div>
        </div>
      </div>

      <div className="shell mt-14 sm:mt-20">
        <Reveal>
          <div className="mb-6 flex items-end justify-between gap-6">
            <h3 className="font-display text-2xl uppercase tracking-tight sm:text-3xl">
              Also built
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              0{smaller.length} smaller builds
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {smaller.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="group flex h-full w-full flex-col rounded-2xl border border-line/10 bg-surface/40 p-5 text-left transition-all duration-500 hover:-translate-y-1 hover:border-lime/35 hover:bg-surface/60 hover:shadow-card focus-ring"
                data-cursor="view"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    {project.index} / {project.year}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      project.accent === 'lime' ? 'bg-lime' : 'bg-coral'
                    }`}
                  />
                </div>
                <h4 className="mt-4 font-display text-lg font-medium uppercase leading-tight tracking-tight text-ink">
                  {project.title}
                </h4>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">{project.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-1">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-ink/70"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/70 transition-colors group-hover:text-lime">
                  Read more
                  <ArrowRight className="h-3 w-3" strokeWidth={2} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
