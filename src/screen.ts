import type { MysteryId } from './data/mystery'
import { buildStepsV2 } from './data/prayerSteps'

export type StandalonePrayerId = 'letanias' | 'salve' | 'divina-misericordia' | 'siete-dolores'

// Pantallas con URL propia.
export function screenPath(screen: Screen): string | null {
  if (screen.kind === 'oraciones') return '/oraciones'
  if (screen.kind === 'videos') return '/videos'
  if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') return '/divinamisericordia'
  if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') return '/sietedolores'
  return null
}

export function screenFromPath(pathname: string): Screen | null {
  if (pathname.endsWith('/divinamisericordia')) return { kind: 'standalone', prayerId: 'divina-misericordia', stepIndex: 0 }
  if (pathname.endsWith('/sietedolores')) return { kind: 'standalone', prayerId: 'siete-dolores', stepIndex: 0 }
  if (pathname.endsWith('/oraciones')) return { kind: 'oraciones' }
  if (pathname.endsWith('/videos')) return { kind: 'videos' }
  return null
}

export type Screen =
  | { kind: 'splash' }
  | { kind: 'oraciones' }
  | { kind: 'videos' }
  | { kind: 'step'; stepIndex: number; sequenceIndex: number }
  | { kind: 'done'; video?: MysteryId } // video: rezó con el video de esos misterios
  | { kind: 'standalone'; prayerId: StandalonePrayerId; stepIndex: number }

// Deep links for reviewing v2 screens directly: ?flow=v2&screen=inicio|decena|cierre|final
// ('ajustes' opens the settings menu and is handled in an effect).
export function v2DeepLinkScreen(): Screen | null {
  try {
    const q = new URLSearchParams(window.location.search)
    if (q.get('flow') !== 'v2') return null
    const s = q.get('screen')
    if (!s) return null
    const list = buildStepsV2()
    const idx = (id: string) => Math.max(0, list.findIndex((st) => st.id === id))
    if (s === 'inicio') return { kind: 'step', stepIndex: 0, sequenceIndex: 0 }
    if (s === 'decena') return { kind: 'step', stepIndex: idx('primer-misterio'), sequenceIndex: 0 }
    if (s === 'cierre') return { kind: 'step', stepIndex: idx('la-salve'), sequenceIndex: 0 }
    if (s === 'final') return { kind: 'done' }
  } catch { /* noop */ }
  return null
}

// ¿Hay un rezo empezado? En la primera pantalla todavía no hay nada que perder.
export function hasProgress(screen: Screen): boolean {
  if (screen.kind === 'step') return screen.stepIndex > 0 || screen.sequenceIndex > 0
  return screen.kind === 'standalone' && screen.stepIndex > 0
}
