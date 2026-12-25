import type { CSSProperties } from 'react'
import { useBloomFrom } from '../../hooks/useBloomFrom'
import Rose from '../Rose'

// Estilo de una cuenta todavía no rezada (las rezadas son rosas).
//   pendiente → blanco con borde · actual → borde rojo + aro
const beadStyle = (state: 'current' | 'pending', size: number): CSSProperties => ({
  width: size,
  height: size,
  borderRadius: '9999px',
  boxSizing: 'border-box',
  flexShrink: 0,
  ...(state === 'current'
    ? { backgroundColor: '#ffffff', border: '1.5px solid #a3262a', boxShadow: '0 0 0 4px rgba(163,38,42,0.16)' }
    : { backgroundColor: '#ffffff', border: '1px solid #C9B994' }),
})

// Rosario de la decena, en fila: un Padre nuestro (rosa blanca) y diez Ave Marías
// (rosas rojas). `sequenceIndex`: 0 = Padre nuestro, 1..10 = Ave Marías, 11 = Gloria.
export default function DecadeRail({ sequenceIndex }: { sequenceIndex: number }) {
  const bloomFrom = useBloomFrom(sequenceIndex)
  return (
    <div className="relative mb-3 flex h-8 w-full items-center justify-between">
      {/* Hilo que une de la primera a la última cuenta, por detrás */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
        style={{ height: '1.5px', backgroundColor: '#CDBF9F' }}
      />
      {Array.from({ length: 11 }).map((_, i) => {
        const prayed = i < sequenceIndex
        const padre = i === 0
        return (
          <span
            key={i}
            data-testid={prayed && !padre ? 'v2-bead-filled' : undefined}
            className={`relative flex shrink-0 items-center justify-center ${prayed ? 'z-20' : 'z-10'} ${padre ? 'h-8 w-8' : 'h-[25px] w-[25px]'}`}
          >
            {prayed ? (
              <Rose size={padre ? 32 : 25} variant="small" color={padre ? 'white' : 'red'} className={i >= bloomFrom ? 'rv-rose-bloom' : undefined} />
            ) : (
              <span className="block" style={beadStyle(i === sequenceIndex ? 'current' : 'pending', padre ? 22 : 15)} />
            )}
          </span>
        )
      })}
    </div>
  )
}
