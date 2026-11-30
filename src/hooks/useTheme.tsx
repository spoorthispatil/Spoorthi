import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

type Theme = 'dark' | 'light'

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: (origin?: { x: number; y: number }) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = 'spoorthi-theme'

const readInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/**
 * Theme provider. The circular reveal is a plain DOM overlay animated with
 * the Web Animations API, so it stays off React's render path.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)

  const applyTheme = useCallback((next: Theme) => {
    const root = document.documentElement
    root.dataset.theme = next
    root.classList.toggle('dark', next === 'dark')
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0A0A0F' : '#F3F1EA')
  }, [])

  useEffect(() => {
    applyTheme(theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme, applyTheme])

  const setTheme = useCallback((next: Theme) => setThemeState(next), [])

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark'
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce || !origin) {
        setThemeState(next)
        return
      }

      // A previous reveal may not have cleaned up (tab hidden mid-animation).
      document.querySelectorAll('[data-theme-overlay]').forEach((node) => node.remove())

      const overlay = document.createElement('div')
      overlay.dataset.themeOverlay = 'true'
      const { x, y } = origin
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )
      Object.assign(overlay.style, {
        position: 'fixed',
        inset: '0',
        zIndex: '9999',
        pointerEvents: 'none',
        background: next === 'dark' ? '#0A0A0F' : '#F3F1EA',
        clipPath: `circle(0px at ${x}px ${y}px)`,
      } satisfies Partial<CSSStyleDeclaration>)
      document.body.appendChild(overlay)

      const anim = overlay.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
        ],
        { duration: 780, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' },
      )

      window.setTimeout(() => setThemeState(next), 400)

      const cleanup = () => {
        anim.cancel()
        overlay.remove()
      }
      // Failsafe: never leave a full-screen veil over the page if the
      // animation's `finished` promise never settles.
      const failsafe = window.setTimeout(cleanup, 1500)
      anim.finished
        .then(() => {
          window.clearTimeout(failsafe)
          cleanup()
        })
        .catch(() => {
          window.clearTimeout(failsafe)
          cleanup()
        })
    },
    [theme],
  )

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
