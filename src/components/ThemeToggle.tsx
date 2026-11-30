import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

type Props = { className?: string }

/** Circular-reveal theme switch. The origin comes from the click position. */
export function ThemeToggle({ className }: Props) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={(event) => toggleTheme({ x: event.clientX, y: event.clientY })}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={!isDark}
      className={cn(
        'group relative flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-ink/70 transition-colors hover:border-lime/60 hover:text-lime focus-ring',
        className,
      )}
      data-cursor="link"
    >
      <span className="relative h-4 w-4">
        <Sun
          className={cn(
            'absolute inset-0 h-4 w-4 transition-all duration-500',
            isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100',
          )}
          strokeWidth={1.6}
        />
        <Moon
          className={cn(
            'absolute inset-0 h-4 w-4 transition-all duration-500',
            isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0',
          )}
          strokeWidth={1.6}
        />
      </span>
    </button>
  )
}
