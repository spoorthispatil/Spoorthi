import { cn } from '@/lib/utils'
import { MaskedLine, Reveal } from './Reveal'

type Props = {
  index: string
  title: string
  lines?: string[]
  description?: string
  align?: 'left' | 'center'
  className?: string
}

/**
 * Editorial section header: mono index, huge display title split into masked
 * lines, then a short description.
 */
export function SectionHeading({
  index,
  title,
  lines,
  description,
  align = 'left',
  className,
}: Props) {
  const titleLines = lines ?? [title]

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-lime" aria-hidden="true" />
          <span className="eyebrow">
            {index} — {title}
          </span>
        </div>
      </Reveal>

      <h2 className="font-display text-[clamp(2.4rem,6vw,4.75rem)] font-medium uppercase leading-[0.94] tracking-tightest">
        {titleLines.map((line, i) => (
          <MaskedLine key={line + i} delay={0.08 * i} className={i === 1 ? 'outline-text' : ''}>
            {line}
          </MaskedLine>
        ))}
      </h2>

      {description && (
        <Reveal delay={0.15}>
          <p className={cn('max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]')}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
