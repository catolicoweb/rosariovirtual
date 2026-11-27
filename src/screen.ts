import { buildStepsV2 } from './data/prayerSteps'

export type Screen =
  | { kind: 'splash' }
  | { kind: 'step'; stepIndex: number; sequenceIndex: number }
  | { kind: 'done' }
  | { kind: 'standalone'; prayerId: 'letanias' | 'salve' | 'divina-misericordia' | 'siete-dolores'; stepIndex: number }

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
