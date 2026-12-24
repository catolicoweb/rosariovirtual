import type { RoseRing } from './data/rosePaths'

export type RoseColor = 'red' | 'white'

export const STEM_COLOR = '#8a6d2f'

type Palette = { petal: string; shade: string; shadeOpacity: number; rim: string; rimOpacity: number }

// La blanca lleva bordes dorados para que se distinga sobre fondos claros.
export const ROSE_COLORS: Record<RoseColor, Palette> = {
  red: { petal: '#a3262a', shade: '#2a0508', shadeOpacity: 0.42, rim: '#ffd9c9', rimOpacity: 0.42 },
  white: { petal: '#fffaf0', shade: '#8a6d2f', shadeOpacity: 0.42, rim: '#8a6d2f', rimOpacity: 0.8 },
}

export type RoseLayer = { d: string; fill: string; opacity: number }

/** Capas a pintar, en orden, para dibujar una rosa de ese color (SVG o canvas). */
export function roseLayers(rings: RoseRing[], color: RoseColor): RoseLayer[] {
  const c = ROSE_COLORS[color]
  return rings
    .flatMap((ring) => [
      { d: ring.petals, fill: c.petal, opacity: 1 },
      { d: ring.petals, fill: c.shade, opacity: ring.depth },
      { d: ring.shade, fill: c.shade, opacity: c.shadeOpacity },
      { d: ring.rim, fill: c.rim, opacity: c.rimOpacity },
    ])
    .filter((layer) => layer.d && layer.opacity > 0)
}
