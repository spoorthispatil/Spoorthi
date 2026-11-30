import { Award, GraduationCap, Trophy } from 'lucide-react'
import { achievements, education, spokenLanguages } from '@/data/site'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TiltCard } from '@/components/ui/TiltCard'

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          index="05"
          title="Education"
          lines={['Grades,', 'and proof']}
          description="The academic record, the certifications behind it, and the days that turned into awards."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {education.map((item, index) => (
            <Reveal key={item.school} delay={index * 0.08}>
              <TiltCard max={5} className="h-full rounded-2xl">
                <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/10 bg-surface/40 p-6 backdrop-blur-sm transition-colors hover:border-lime/30">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -top-4 font-display text-[5rem] font-medium leading-none text-ink/[0.05]"
                  >
                    {item.year}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-lime/25 bg-lime/8 text-lime">
                    <GraduationCap className="h-4 w-4" strokeWidth={1.7} />
                  </span>

                  <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    {item.year} · {item.place}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-medium leading-snug text-ink">
                    {item.school}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                    {item.qualification}
                  </p>

                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center rounded-full border border-coral/30 bg-coral/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-coral">
                      {item.score}
                    </span>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 mb-6 flex items-end justify-between gap-6">
            <h3 className="font-display text-2xl uppercase tracking-tight sm:text-3xl">
              Achievements
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {achievements.length} badges
            </span>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} y={18}>
              <div className="group flex h-full items-start gap-3 rounded-xl border border-line/10 bg-surface/30 p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-lime/30 hover:bg-surface/55">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line/12 text-lime transition-colors group-hover:border-lime/40">
                  {item.tag === 'Hackathon' || item.tag === 'Award' ? (
                    <Trophy className="h-3.5 w-3.5" strokeWidth={1.7} />
                  ) : (
                    <Award className="h-3.5 w-3.5" strokeWidth={1.7} />
                  )}
                </span>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                    {item.tag}
                  </p>
                  <p className="mt-1 text-[13px] font-medium leading-snug text-ink/90">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 rounded-2xl border border-line/10 bg-surface/30 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Spoken languages
              </h3>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                4 fluent · 3 basic
              </span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {spokenLanguages.map((language) => (
                <li
                  key={language.name}
                  className="flex items-center gap-2 rounded-full border border-line/10 px-3 py-1.5"
                >
                  <span className="text-[12px] text-ink/80">{language.name}</span>
                  <span
                    className={`h-1 w-1 rounded-full ${
                      language.level === 'Fluent' ? 'bg-lime' : 'bg-line/40'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    {language.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
