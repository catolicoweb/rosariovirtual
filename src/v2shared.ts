// Pure helpers for the v2 flow, shared by App.tsx (mobile) and the desktop
// component. No React, no app state — just the progress/time/label model.

export const V2_SEGMENT_MIN = [4, 3, 3, 3, 3, 3, 1] // ≈ 20 min total; 7 segments
export const V2_ORDINALES = ['PRIMER', 'SEGUNDO', 'TERCER', 'CUARTO', 'QUINTO']
export const V2_MYSTERY_ADJ: Record<string, string> = {
  luminosos: 'LUMINOSO', gozosos: 'GOZOSO', dolorosos: 'DOLOROSO', gloriosos: 'GLORIOSO',
}
export const V2_WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

// 0 = opening (inicio/credo/3 Ave Marías), 1..5 = mysteries, 6 = closing (Salve).
export function v2SegmentOf(stepId: string | undefined): number {
  switch (stepId) {
    case 'primer-misterio': return 1
    case 'segundo-misterio': return 2
    case 'tercer-misterio': return 3
    case 'cuarto-misterio': return 4
    case 'quinto-misterio': return 5
    case 'la-salve': return 6
    default: return 0
  }
}

export function v2RemainingMin(segment: number, fraction: number): number {
  let total = 0
  for (let s = segment; s < V2_SEGMENT_MIN.length; s++) total += V2_SEGMENT_MIN[s]
  total -= Math.round(V2_SEGMENT_MIN[segment] * Math.min(Math.max(fraction, 0), 1))
  return Math.max(1, total)
}
