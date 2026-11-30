import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownToLine,
  ArrowUp,
  Bot,
  Compass,
  Copy,
  Mail,
  Moon,
  Search,
  Sparkles,
} from 'lucide-react'
import { navItems, profile } from '@/data/site'
import { cn, copyToClipboard } from '@/lib/utils'
import { lenisScrollTo } from '@/hooks/useSmoothScroll'
import { useTheme } from '@/hooks/useTheme'

export type PaletteAction = {
  id: string
  label: string
  group: 'Navigate' | 'Actions'
  hint?: string
  icon: React.ReactNode
  keywords?: string
  run: () => void
}

type Props = {
  open: boolean
  onClose: () => void
  onOpenChat?: () => void
  onStartTour?: () => void
}

/**
 * Cmd/Ctrl+K palette. Sections, theme, resume and (when wired up) the AI chat
 * and the guided tour. Fully keyboard driven.
 */
export function CommandPalette({ open, onClose, onOpenChat, onStartTour }: Props) {
  const { theme, setTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const actions = useMemo<PaletteAction[]>(() => {
    const sectionActions: PaletteAction[] = navItems.map((item) => ({
      id: `go-${item.id}`,
      label: item.label,
      group: 'Navigate',
      hint: `#${item.id}`,
      keywords: `section jump scroll ${item.id}`,
      icon: <Compass className="h-4 w-4" strokeWidth={1.6} />,
      run: () => lenisScrollTo(`#${item.id}`),
    }))

    const extras: PaletteAction[] = []

    if (onOpenChat) {
      extras.push({
        id: 'open-chat',
        label: "Ask Spoorthi's AI",
        group: 'Actions',
        hint: 'AI',
        keywords: 'chat bot assistant question',
        icon: <Bot className="h-4 w-4" strokeWidth={1.6} />,
        run: onOpenChat,
      })
    }

    if (onStartTour) {
      extras.push({
        id: 'start-tour',
        label: 'Start the guided tour',
        group: 'Actions',
        hint: 'Tour',
        keywords: 'avatar guide walkthrough',
        icon: <Sparkles className="h-4 w-4" strokeWidth={1.6} />,
        run: onStartTour,
      })
    }

    return [
      ...sectionActions,
      ...extras,
      {
        id: 'resume',
        label: 'Download resume',
        group: 'Actions',
        hint: 'PDF',
        keywords: 'cv pdf hire',
        icon: <ArrowDownToLine className="h-4 w-4" strokeWidth={1.6} />,
        run: () => {
          const link = document.createElement('a')
          link.href = profile.resumeUrl
          link.download = profile.resumeFileName
          document.body.appendChild(link)
          link.click()
          link.remove()
        },
      },
      {
        id: 'theme',
        label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        group: 'Actions',
        hint: 'Theme',
        keywords: 'dark light appearance',
        icon: <Moon className="h-4 w-4" strokeWidth={1.6} />,
        run: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
      },
      {
        id: 'copy-email',
        label: copied ? 'Email copied' : `Copy email — ${profile.email}`,
        group: 'Actions',
        hint: 'Copy',
        keywords: 'mail contact clipboard',
        icon: <Copy className="h-4 w-4" strokeWidth={1.6} />,
        run: async () => {
          const ok = await copyToClipboard(profile.email)
          if (ok) {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1800)
          }
        },
      },
      {
        id: 'mail',
        label: 'Open mail app',
        group: 'Actions',
        hint: 'Mail',
        keywords: 'email compose',
        icon: <Mail className="h-4 w-4" strokeWidth={1.6} />,
        run: () => {
          window.location.href = `mailto:${profile.email}`
        },
      },
    ]
  }, [onOpenChat, onStartTour, theme, setTheme, copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter((action) =>
      `${action.label} ${action.keywords ?? ''}`.toLowerCase().includes(q),
    )
  }, [actions, query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => inputRef.current?.focus(), 60)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query])

  const runAction = (action?: PaletteAction) => {
    if (!action) return
    action.run()
    if (action.id !== 'copy-email') onClose()
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((prev) => (prev + 1) % Math.max(filtered.length, 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((prev) => (prev - 1 + filtered.length) % Math.max(filtered.length, 1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      runAction(filtered[active])
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <button
            type="button"
            aria-label="Close command palette"
            className="absolute inset-0 bg-void/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ y: 18, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line/20 bg-base shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.8} />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to a section, run an action…"
                aria-label="Search commands"
                className="w-full bg-transparent font-mono text-[13px] text-ink placeholder:text-muted focus:outline-none"
              />
              <kbd className="hidden rounded border border-line/15 px-1.5 py-0.5 font-mono text-[9px] uppercase text-muted sm:block">
                esc
              </kbd>
            </div>

            <ul className="max-h-[54vh] overflow-y-auto p-2" role="listbox" aria-label="Commands">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center font-mono text-xs text-muted">
                  Nothing matches “{query}”.
                </li>
              )}
              {filtered.map((action, index) => {
                const previous = filtered[index - 1]
                const showGroup = !previous || previous.group !== action.group
                return (
                  <li key={action.id}>
                    {showGroup && (
                      <div className="px-3 pb-1 pt-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                        {action.group}
                      </div>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={active === index}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => runAction(action)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                        active === index ? 'bg-lime/16 text-ink' : 'text-ink/75 hover:bg-ink/5',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border',
                          active === index
                            ? 'border-lime/40 text-lime'
                            : 'border-line/10 text-muted',
                        )}
                      >
                        {action.icon}
                      </span>
                      <span className="flex-1 truncate text-[13px]">{action.label}</span>
                      {action.hint && (
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                          {action.hint}
                        </span>
                      )}
                      {active === index && (
                        <ArrowUp className="h-3 w-3 rotate-90 text-lime" strokeWidth={2} />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-line/10 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              <span>↑↓ to move · ⏎ to run</span>
              <span>spoorthi.os</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
