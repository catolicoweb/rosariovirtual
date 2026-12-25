import { useEffect, useMemo } from 'react'
import Rose from './Rose'
import { ROSE_COLORS, type RoseColor } from '../roseColors'
import { buildGeometry, type Pt, type RosaryShape } from '../rosaryGeometry'
import { useBloomFrom } from '../hooks/useBloomFrom'

export type BeadState = 'done' | 'active' | 'todo'

export type RosaryModel = {
  loop: BeadState[]
  medal: BeadState
  tail: BeadState[]
  cross: BeadState
}

const GOLD = '#b2985f'
const OUTLINE = 'rgba(178,152,95,0.5)'
const STRING = 'rgba(178,152,95,0.38)'
// Empty beads take a beige a touch darker than the app background so the string
// is hidden behind them instead of showing through.
const EMPTY_FILL = '#ece4d3'

function beadFill(state: BeadState): string {
  return state === 'todo' ? EMPTY_FILL : GOLD
}
function beadStroke(state: BeadState): string {
  return state === 'todo' ? OUTLINE : GOLD
}

// `rose`: la cuenta rezada se dibuja como una rosa de ese color. La rosa es más
// grande que la cuenta lisa para que se distingan los pétalos.
// `bloom`: la rosa brota al aparecer.
function Bead({ p, r, state, rose, bloom }: { p: Pt; r: number; state: BeadState; rose?: RoseColor; bloom: boolean }) {
  if (rose && state === 'done') {
    const size = r * (r >= 7 ? 3.5 : 3.7)
    return (
      <g className={bloom ? 'rv-rose-bloom' : undefined}>
        <Rose x={p.x - size / 2} y={p.y - size / 2} size={size} variant="small" color={rose} />
      </g>
    )
  }
  if (rose && state === 'active') {
    return (
      <>
        <circle className="rv-bead-halo" cx={p.x} cy={p.y} r={r * 1.9} fill={ROSE_COLORS.red.petal} />
        <circle cx={p.x} cy={p.y} r={r} fill="#ffffff" stroke={ROSE_COLORS.red.petal} strokeWidth={2} />
      </>
    )
  }
  return (
    <>
      {state === 'active' ? (
        <circle className="rv-bead-halo" cx={p.x} cy={p.y} r={r * 1.9} fill={GOLD} />
      ) : null}
      <circle
        cx={p.x}
        cy={p.y}
        r={r}
        fill={beadFill(state)}
        stroke={beadStroke(state)}
        strokeWidth={1.5}
        style={{ transition: 'fill 300ms ease, stroke 300ms ease' }}
      />
    </>
  )
}

export function RosaryProgress({
  loop,
  medal,
  tail,
  cross,
  centerEyebrow,
  centerLabel,
  shape,
  largeBeadStep = 11,
  showOurFather = true,
  showMedal = true,
  roses = false,
  onAdvance,
  onBack,
}: {
  loop: BeadState[] // 55, index 0 = 1st Our Father near the medal
  medal: BeadState
  tail: BeadState[] // 4 beads top→bottom: [ave, ave, ave, Our Father]
  cross: BeadState
  centerEyebrow?: string
  centerLabel?: string
  shape?: RosaryShape
  largeBeadStep?: number
  showOurFather?: boolean
  showMedal?: boolean
  roses?: boolean // cuentas rezadas como rosas: Ave Marías rojas, Padrenuestros blancos
  onAdvance?: () => void
  onBack?: () => void
}) {
  const { wobble, ry, pendant, compact } = shape ?? {}
  const g = useMemo(() => buildGeometry({ wobble, ry, pendant, compact }), [wobble, ry, pendant, compact])

  // Advance/back with keyboard (click is wired on the <svg>)
  useEffect(() => {
    if (!onAdvance && !onBack) return
    const handler = (e: KeyboardEvent) => {
      // Desktop only — the layout that mounts this graphic is hidden on mobile
      if (!window.matchMedia('(min-width: 768px)').matches) return
      const el = document.activeElement
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'BUTTON')) return
      if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        onAdvance?.()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        onBack?.()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onAdvance, onBack])

  const hailMaryRose: RoseColor | undefined = roses ? 'red' : undefined
  const ourFatherRose: RoseColor | undefined = roses ? 'white' : undefined
  // Todas las cuentas en el orden en que se rezan: colgante de abajo hacia arriba y después el círculo.
  const prayed = [...tail, medal, ...loop].filter((state) => state === 'done').length
  const bloomFrom = useBloomFrom(prayed)
  const beads = [
    ...(showOurFather ? [{ key: 'pn', p: g.pnPend, r: 8, state: tail[3] ?? 'todo', rose: ourFatherRose, order: 0 }] : []),
    ...[2, 1, 0].map((i) => ({ key: `ave-${i}`, p: g.ave[i], r: 5, state: tail[i] ?? 'todo', rose: hailMaryRose, order: 3 - i })),
    ...(showMedal ? [{ key: 'medal', p: g.medal, r: 7, state: medal, rose: hailMaryRose, order: 4 }] : []),
    ...g.loopBeads.map((p, i) => {
      const large = i % largeBeadStep === 0
      return { key: `loop-${i}`, p, r: large ? 8 : 5.5, state: loop[i] ?? 'todo', rose: large ? ourFatherRose : hailMaryRose, order: 5 + i }
    }),
  ].map(({ order, ...bead }) => ({ ...bead, bloom: order >= bloomFrom }))

  const crossFill = cross === 'todo' ? EMPTY_FILL : GOLD
  const crossStroke = cross === 'todo' ? OUTLINE : GOLD

  return (
    <svg
      viewBox={g.viewBox}
      className="h-auto max-h-full w-full"
      role="img"
      aria-label="Rosario"
      onClick={onAdvance}
      style={onAdvance ? { cursor: 'pointer' } : undefined}
    >
      <g
        className="rv-rosary-sway"
        style={{ transformOrigin: `${g.top.x}px ${g.top.y}px` }}
      >
        {/* Strings */}
        <path d={g.d} fill="none" stroke={STRING} strokeWidth={1.1} />
        <path d={g.pendD} fill="none" stroke={STRING} strokeWidth={1.1} />

        {/* Las rosas van después de las cuentas sin rezar, para que al brotar queden por encima */}
        {[...beads.filter((b) => b.state !== 'done'), ...beads.filter((b) => b.state === 'done')].map(({ key, ...b }) => (
          <Bead key={key} {...b} />
        ))}

        {/* Cross — two rounded rects, rotated to follow the pendant tangent */}
        <g transform={`translate(${g.crossCenter.x} ${g.crossCenter.y}) rotate(${g.crossAngle})`}>
          <rect x={-6} y={-16} width={12} height={54} rx={3} fill={crossFill} stroke={crossStroke} strokeWidth={1.5} />
          <rect x={-19} y={-4} width={38} height={13} rx={3} fill={crossFill} stroke={crossStroke} strokeWidth={1.5} />
        </g>
      </g>

      {/* Centre label — static, inside the loop */}
      {centerEyebrow || centerLabel ? (
        <foreignObject x={-130} y={-72} width={260} height={170}>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '8px',
              padding: '0 8px',
            }}
          >
            {centerEyebrow ? (
              <div style={{ fontSize: '16px', fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', lineHeight: 1.15, color: GOLD }}>
                {centerEyebrow.split(' ').map((word, i) => (
                  <div key={i}>{word}</div>
                ))}
              </div>
            ) : null}
            {centerLabel ? (
              <div style={{ fontSize: '27px', lineHeight: 1.2, color: 'var(--rv-ink)' }}>{centerLabel}</div>
            ) : null}
          </div>
        </foreignObject>
      ) : null}
    </svg>
  )
}
