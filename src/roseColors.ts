export type RoseColor = 'red' | 'white'

// La blanca lleva contorno dorado para que se distinga sobre fondos claros.
export const ROSE_COLORS: Record<RoseColor, { fill: string; outline: string | null }> = {
  red: { fill: '#a3262a', outline: null },
  white: { fill: '#fffaf0', outline: '#8a6d2f' },
}
