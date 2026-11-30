import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Laptop } from 'lucide-react'
import { experience } from '@/data/experience'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

/**
 * Vertical timeline. The glowing line is drawn by scroll progress, and each
 * node lights up as its card enters the viewport.
 */
export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            title="Experience"
            lines={['Where I', "have worked"]}
            description="Two ML internships and two freelance engagements — one in data, one shipping product for real clients."
          />
          <Reveal delay={0.15}>
            <div className="flex gap-8 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <div>
                <p className="font-display text-2xl text-lime">02</p>
                <p>internships</p>
              </div>
              <div>
                <p className="font-display text-2xl text-coral">02</p>
                <p>freelance</p>
              </div>
            </div>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative mt-14 space-y-10 sm:space-y-12">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-2 w-px bg-line/12 lg:left-1/2"
          >
            <motion.div
              className="h-full w-px origin-top bg-gradient-to-b from-lime via-lime/70 to-coral"
              style={{ scaleY: reduce ? 1 : scaleY }}
            />
          </div>

          {experience.map((job, index) => {
            const isLeft = index % 2 === 0
            const Icon = job.kind === 'Internship' ? Briefcase : Laptop
            return (
              <li
                key={`${job.company}-${job.role}`}
                className="relative pl-7 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0"
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-3 flex h-[11px] w-[11px] items-center justify-center rounded-full border border-lime/50 bg-base lg:left-1/2 lg:-translate-x-1/2"
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                >
                  <motion.span
                    className="h-[5px] w-[5px] rounded-full bg-lime"
                    initial={{ boxShadow: '0 0 0px rgba(198,255,61,0)' }}
                    whileInView={{ boxShadow: '0 0 18px rgba(198,255,61,0.9)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  />
                </motion.span>

                <Reveal
                  delay={0.05}
                  className={cn(isLeft ? 'lg:col-start-1' : 'lg:col-start-2')}
                >
                  <article
                    className={cn(
                      'group rounded-2xl border border-line/10 bg-surface/40 p-5 backdrop-blur-sm transition-all duration-500 hover:border-lime/30 hover:bg-surface/60 sm:p-6',
                      isLeft && 'lg:text-right',
                    )}
                  >
                    <div
                      className={cn(
                        'flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em]',
                        isLeft && 'lg:justify-end',
                      )}
                    >
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5',
                          job.kind === 'Internship'
                            ? 'border-lime/30 text-lime'
                            : 'border-coral/30 text-coral',
                        )}
                      >
                        <Icon className="h-3 w-3" strokeWidth={1.8} />
                        {job.kind}
                      </span>
                      <span className="text-muted">{job.period}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-medium leading-tight tracking-tight text-ink sm:text-2xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-[12px] text-muted">
                      {job.company} · {job.location}
                    </p>

                    <ul
                      className={cn(
                        'mt-4 space-y-2 text-[13px] leading-relaxed text-ink/70',
                        isLeft && 'lg:ml-auto',
                      )}
                    >
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-coral/70"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <ul
                      className={cn(
                        'mt-4 flex flex-wrap gap-1.5',
                        isLeft && 'lg:justify-end',
                      )}
                    >
                      {job.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/70"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
