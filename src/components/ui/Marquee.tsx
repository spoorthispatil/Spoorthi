import { cn } from '@/lib/utils'

type Props = {
  children: React.ReactNode
  duration?: number
  reverse?: boolean
  className?: string
  itemClassName?: string
  fade?: boolean
}

/**
 * Infinite CSS marquee. The track holds two copies of the content and slides
 * by -50%, which loops seamlessly. Pauses on hover via `.marquee-host`.
 */
export function Marquee({
  children,
  duration = 30,
  reverse = false,
  className,
  itemClassName,
  fade = true,
}: Props) {
  return (
    <div
      className={cn('marquee-host relative overflow-hidden', fade && 'mask-fade-x', className)}
      style={{ ['--marquee-duration' as string]: `${duration}s` }}
      aria-hidden="true"
    >
      <div className="flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className={cn(
              'flex shrink-0 items-center',
              reverse ? 'animate-marquee-reverse' : 'animate-marquee',
              itemClassName,
            )}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}
