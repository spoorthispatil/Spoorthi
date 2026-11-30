import { useEffect, useState } from 'react'

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

/** Konami code listener. Fires once per completed sequence. */
export function useKonami(onUnlock: () => void) {
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    let position = 0
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      if (key === SEQUENCE[position]) {
        position += 1
        if (position === SEQUENCE.length) {
          position = 0
          setUnlocked(true)
          onUnlock()
          window.setTimeout(() => setUnlocked(false), 6000)
        }
      } else {
        position = key === SEQUENCE[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onUnlock])

  return unlocked
}
