import { ArrowUpRight, Sparkles } from 'lucide-react'
import { profile, quickStats, spokenLanguages, suggestedQuestions } from '@/data/site'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TiltCard } from '@/components/ui/TiltCard'

type Props = {
  onAsk: (question?: string) => void
}

/**
 * About — deliberately short. The card carries the three-sentence intro, four
 * quick stats and the hand-off into the AI; everything deeper lives in the chat.
 */
export function About({ onAsk }: Props) {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            index="01"
            title="About"
            lines={['The', 'short', 'version']}
            description="Data first, product always. The long version answers questions in the chat."
          />
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <TiltCard max={3} className="rounded-2xl">
              <div className="card-surface gradient-border relative overflow-hidden rounded-2xl p-6 sm:p-9">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                    Profile / 2026
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                    Open to work
                  </span>
                </div>

                <p className="max-w-2xl text-[15px] leading-[1.75] text-ink/85 sm:text-lg sm:leading-[1.7]">
                  {profile.summary}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line/10 bg-line/10 sm:grid-cols-4">
                  {quickStats.map((stat) => (
                    <div key={stat.v} className="bg-base/60 px-4 py-4">
                      <dt className="font-display text-xl font-medium text-lime sm:text-2xl">
                        {stat.k}
                      </dt>
                      <dd className="mt-1 font-mono text-[10px] font-medium uppercase leading-snug tracking-[0.08em] text-muted">
                        {stat.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Languages
                  </span>
                  {spokenLanguages.map((language) => (
                    <span
                      key={language.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line/15 bg-surface/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/80"
                    >
                      {language.name}
                      <span className="text-muted">{language.level}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-line/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-sm text-[13px] leading-relaxed text-ink/72">
                    Curious about something specific? Ask the AI — it answers from my notes.
                  </p>
                  <MagneticButton
                    onClick={() => onAsk()}
                    icon={<Sparkles className="h-4 w-4" strokeWidth={1.8} />}
                    iconPosition="left"
                  >
                    Ask my AI
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <div className="mt-8">
            <Reveal delay={0.1}>
              <p className="eyebrow mb-4">Try asking</p>
            </Reveal>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <Reveal key={question} delay={0.04 * index} y={14}>
                  <button
                    type="button"
                    onClick={() => onAsk(question)}
                    className="group inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface/40 px-3.5 py-2 text-left text-[12px] text-ink/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/50 hover:bg-lime/8 hover:text-ink focus-ring"
                    data-cursor="link"
                  >
                    {question}
                    <ArrowUpRight
                      className="h-3 w-3 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                      strokeWidth={2}
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
