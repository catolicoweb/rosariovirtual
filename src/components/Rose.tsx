import { ROSE_PATHS } from '../data/rosePaths'
import { ROSE_COLORS, type RoseColor } from '../roseColors'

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
  const { petals, base } = ROSE_PATHS[variant]
  const { fill, outline } = ROSE_COLORS[color]
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true" data-rose={color}>
      {outline ? <path d={base} fill={outline} /> : null}
      <path d={petals} fill={fill} />
    </svg>
  )
}
