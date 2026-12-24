// Pure helpers for the v2 flow, shared by App.tsx (mobile) and the desktop
// component. No React, no app state — just the progress/time/label model.

export const V2_SEGMENT_MIN = [4, 3, 3, 3, 3, 3, 1] // ≈ 20 min total; 7 segments
const V2_ORDINALES = ['PRIMER', 'SEGUNDO', 'TERCER', 'CUARTO', 'QUINTO']
const V2_MYSTERY_ADJ: Record<string, string> = {
  luminosos: 'LUMINOSO', gozosos: 'GOZOSO', dolorosos: 'DOLOROSO', gloriosos: 'GLORIOSO',
}
const V2_ORDINALES_EN = ['FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH']
const V2_MYSTERY_ADJ_EN: Record<string, string> = {
  luminosos: 'LUMINOUS', gozosos: 'JOYFUL', dolorosos: 'SORROWFUL', gloriosos: 'GLORIOUS',
}
export const V2_WEEKDAYS = {
  es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
}

// "PRIMER MISTERIO GOZOSO" / "FIRST JOYFUL MYSTERY"
export function v2MysteryHeading(idioma: 'es' | 'en', mysteryId: string, num: number): string {
  return idioma === 'en'
    ? `${V2_ORDINALES_EN[num - 1]} ${V2_MYSTERY_ADJ_EN[mysteryId]} MYSTERY`
    : `${V2_ORDINALES[num - 1]} MISTERIO ${V2_MYSTERY_ADJ[mysteryId]}`
}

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

// Fold id and title of a prayer inside an opening sequence ("avemaria-2" → Ave María).
export function v2SequencePrayer(idioma: 'es' | 'en', itemId: string | undefined): { id: string; title: string } {
  const en = idioma === 'en'
  if (itemId === 'padre-nuestro') return { id: 'padre-nuestro', title: en ? 'Our Father' : 'Padre nuestro' }
  if (itemId === 'gloria') return { id: 'gloria', title: en ? 'Glory Be' : 'Gloria' }
  return { id: 'avemaria', title: en ? 'Hail Mary' : 'Ave María' }
}
