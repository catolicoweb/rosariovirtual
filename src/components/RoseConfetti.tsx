import { useEffect, useRef, useState } from 'react'
import { PETAL_PATH, ROSE_PATHS } from '../data/rosePaths'
import { ROSE_COLORS, type RoseColor } from '../roseColors'

const DURATION_S = 5.6
const START_DELAY_MS = 500
const SPRITE_PX = 96

type Particle = {
  sprite: HTMLCanvasElement
  size: number
  x: number
  y: number
  vx: number
  vy: number
  rotation: number
  spin: number
  phase: number
  delay: number
  fallSpeed: number
}

function makeSprite(shape: 'rose' | 'petal', color: RoseColor): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = SPRITE_PX
  const ctx = sprite.getContext('2d')
  if (!ctx) return sprite
  const { fill, outline } = ROSE_COLORS[color]
  ctx.scale(SPRITE_PX / 100, SPRITE_PX / 100)
  ctx.fillStyle = fill
  if (shape === 'rose') {
    if (outline) {
      ctx.fillStyle = outline
      ctx.fill(new Path2D(ROSE_PATHS.small.base))
      ctx.fillStyle = fill
    }
    ctx.fill(new Path2D(ROSE_PATHS.small.petals), 'evenodd')
  } else {
    const petal = new Path2D(PETAL_PATH)
    ctx.fill(petal)
    if (outline) {
      ctx.strokeStyle = outline
      ctx.lineWidth = 6
      ctx.stroke(petal)
    }
  }
  return sprite
}

// Centro de la rosa del mensaje final que está a la vista (el layout de celular y
// el de compu están montados a la vez y uno de los dos queda oculto por CSS).
function originPoint() {
  for (const el of document.querySelectorAll('[data-rose-origin]')) {
    const r = el.getBoundingClientRect()
    if (r.width > 0) return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  }
  return { x: window.innerWidth / 2, y: window.innerHeight / 4 }
}

/**
 * Explosión de rosas y pétalos, rojos y blancos, desde la rosa del mensaje final.
 * Se dispara al montarse y cada vez que cambia `burst`. No recibe clics y no se
 * muestra si la persona pidió menos movimiento en su sistema.
 */
export default function RoseConfetti({ burst }: { burst: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [firstBurst] = useState(burst)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0

    const launch = () => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const width = window.innerWidth
      const height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr

      const wide = width >= 768
      const spread = wide ? 1.5 : 0.72
      const origin = originPoint()
      const sprites = {
        rose: [makeSprite('rose', 'red'), makeSprite('rose', 'white')],
        petal: [makeSprite('petal', 'red'), makeSprite('petal', 'white')],
      }
      const particles: Particle[] = Array.from({ length: wide ? 90 : 54 }, (_, i) => {
        const isPetal = i % 3 === 2
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.9
        const speed = 330 + Math.random() * 560
        return {
          sprite: sprites[isPetal ? 'petal' : 'rose'][i % 2],
          size: isPetal ? 11 + Math.random() * 8 : 18 + Math.random() * 18,
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed * spread,
          vy: Math.sin(angle) * speed,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 7,
          phase: Math.random() * Math.PI * 2,
          delay: Math.random() * 0.14,
          fallSpeed: 105 + Math.random() * 95,
        }
      })

      const start = performance.now()
      let last = start
      const tick = (now: number) => {
        const dt = Math.min(0.034, (now - last) / 1000)
        const t = (now - start) / 1000
        last = now
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        if (t >= DURATION_S) return
        const fade = Math.min(1, (DURATION_S - t) / 0.9)
        for (const p of particles) {
          if (t < p.delay) continue
          p.vx *= Math.exp(-1.5 * dt)
          p.vy += 760 * dt
          // Al caer, cada rosa se acerca a su velocidad límite, como un pétalo.
          if (p.vy > p.fallSpeed) p.vy += (p.fallSpeed - p.vy) * Math.min(1, 7 * dt)
          p.x += (p.vx + Math.sin(t * 2.6 + p.phase) * 26) * dt
          p.y += p.vy * dt
          p.rotation += p.spin * Math.exp(-0.45 * t) * dt
          const size = p.size * (0.3 + 0.7 * Math.min(1, (t - p.delay) * 5))
          ctx.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr)
          ctx.rotate(p.rotation)
          ctx.globalAlpha = fade
          ctx.drawImage(p.sprite, -size / 2, -size / 2, size, size)
        }
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    // La primera vez espera a que termine de aparecer la pantalla final.
    const timer = window.setTimeout(launch, burst === firstBurst ? START_DELAY_MS : 0)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [burst, firstBurst])

  return <canvas ref={canvasRef} aria-hidden="true" data-testid="rose-confetti" className="pointer-events-none fixed inset-0 z-40 h-full w-full" />
}
