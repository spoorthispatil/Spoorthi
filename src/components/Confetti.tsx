import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/utils'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  rotation: number
  spin: number
  life: number
}

const COLORS = ['#C6FF3D', '#FF6B4A', '#F3F1EA', '#7CFFB2']

/** Konami-code confetti burst drawn on a throwaway canvas. */
export function Confetti({ fire }: { fire: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const frameRef = useRef(0)

  useEffect(() => {
    if (!fire || prefersReducedMotion()) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    ctx.scale(dpr, dpr)

    const cx = window.innerWidth / 2
    const cy = window.innerHeight * 0.42

    particles.current = Array.from({ length: 180 }, () => {
      const angle = Math.random() * Math.PI * 2
      const speed = 4 + Math.random() * 11
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 3 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        life: 1,
      }
    })

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      let alive = false
      particles.current.forEach((p) => {
        p.vy += 0.24
        p.vx *= 0.995
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.spin
        p.life -= 0.008
        if (p.life > 0 && p.y < window.innerHeight + 40) {
          alive = true
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.globalAlpha = Math.max(p.life, 0)
          ctx.fillStyle = p.color
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
          ctx.restore()
        }
      })
      if (alive) frameRef.current = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }
    frameRef.current = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frameRef.current)
  }, [fire])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85] h-full w-full"
      style={{ width: '100%', height: '100%' }}
    />
  )
}
