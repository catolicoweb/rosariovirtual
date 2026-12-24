import { ROSE_PATHS } from '../data/rosePaths'
import { roseLayers, type RoseColor } from '../roseColors'

const LAYERS = {
  large: { red: roseLayers(ROSE_PATHS.large, 'red'), white: roseLayers(ROSE_PATHS.large, 'white') },
  small: { red: roseLayers(ROSE_PATHS.small, 'red'), white: roseLayers(ROSE_PATHS.small, 'white') },
}

type RoseProps = {
  size: number
  color?: RoseColor
  /** `small` simplifica el dibujo para tamaños de cuenta. */
  variant?: keyof typeof ROSE_PATHS
  /** Posición dentro de otro <svg>. */
  x?: number
  y?: number
  className?: string
}

export default function Rose({ size, color = 'red', variant = 'large', x, y, className }: RoseProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true" data-rose={color}>
      {LAYERS[variant][color].map((layer, i) => (
        <path key={i} d={layer.d} fill={layer.fill} opacity={layer.opacity} />
      ))}
    </svg>
  )
}
