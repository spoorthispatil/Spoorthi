import { useCountUp } from '@/hooks/useCountUp'
import { cn, formatNumber } from '@/lib/utils'

type Props = {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}

/** Number that animates from zero the first time it is scrolled into view. */
export function CountUp({ value, decimals = 0, prefix = '', suffix = '', className }: Props) {
  const { ref, value: current } = useCountUp(value, decimals)

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {formatNumber(current, decimals)}
      {suffix}
    </span>
  )
}
