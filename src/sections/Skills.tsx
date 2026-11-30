import { marqueeSkills, strongSubjects } from '@/data/skills'
import { SkillConstellation } from '@/components/SkillConstellation'
import { Marquee } from '@/components/ui/Marquee'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          index="04"
          title="Skills"
          lines={['Toolkit', 'in orbit']}
          description="Grouped by what I reach for: the languages, the analysis stack and the web layer that ships it."
        />
      </div>

      <div className="mt-12 space-y-2 border-y border-line/10 py-4 sm:mt-16">
        <Marquee duration={34}>
          {marqueeSkills.map((skill) => (
            <span key={skill} className="flex items-center gap-2 px-4 sm:px-6">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-lime/25 bg-lime/8 font-mono text-[10px] text-lime">
                {skill.charAt(0)}
              </span>
              <span className="whitespace-nowrap font-display text-lg uppercase tracking-tight text-ink/80 sm:text-2xl">
                {skill}
              </span>
              <span className="ml-2 text-coral/80">/</span>
            </span>
          ))}
        </Marquee>

        <Marquee duration={40} reverse>
          {[...marqueeSkills].reverse().map((skill) => (
            <span key={skill} className="flex items-center gap-2 px-4 sm:px-6">
              <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {skill}
              </span>
              <span className="h-1 w-1 rounded-full bg-coral" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="shell mt-14 sm:mt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="relative rounded-2xl border border-line/10 bg-surface/30 p-3 sm:p-5">
                <div className="mb-3 flex items-center justify-between px-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                    constellation / hover a node
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-lime">
                    18 nodes
                  </span>
                </div>
                <SkillConstellation />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-line/10 bg-surface/30 p-6">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-coral">
                  Strong subjects
                </h3>
                <ul className="mt-4 divide-y divide-line/10">
                  {strongSubjects.map((subject, index) => (
                    <li
                      key={subject}
                      className="flex items-baseline gap-3 py-3 text-[13px] text-ink/80"
                    >
                      <span className="font-mono text-[9px] text-muted">
                        0{index + 1}
                      </span>
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-4 rounded-2xl border border-lime/20 bg-lime/[0.04] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime">
                  Working principle
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-ink/75">
                  Start from the decision the model or the page has to support, then choose the tool.
                  The stack is the last decision, not the first.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
