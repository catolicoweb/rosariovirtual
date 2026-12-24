import { useEffect, useMemo, useRef, useState } from 'react'
import { buildGeometry, type RosaryShape } from '../../rosaryGeometry'
import { RosaryProgress, type RosaryModel } from '../RosaryProgress'

type Props = {
  model: RosaryModel
  heading: string
  title: string
  image?: string // sin imagen se muestra una cruz
  prayer?: string
  detail?: string
  onAdvance: () => void
}

const clamp = (min: number, value: number, max: number) => Math.min(max, Math.max(min, value))

// El rosario se estira o se aplasta según el alto que deja el celular, para usar
// todo el ancho también cuando el navegador muestra sus barras.
function shapeFor(box: { width: number; height: number }): RosaryShape {
  const beads = (357 * box.height) / box.width - 90
  const pendant = Math.round(clamp(104, beads * 0.28, 160))
  return { wobble: 0.7, ry: Math.round(clamp(126, (beads - pendant) / 2, 205)), pendant, compact: true }
}

// Modo simple en celular: el rosario entero y, adentro, solo lo necesario para
// saber por dónde se va. El texto de las oraciones está en el modo completo.
export default function SimpleRosary({ model, heading, title, image, prayer, detail, onAdvance }: Props) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ width: 390, height: 600 })
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width > 0 && height > 0) setBox({ width, height })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const { wobble, ry, pendant, compact } = shapeFor(box)
  const shape = useMemo(() => ({ wobble, ry, pendant, compact }), [wobble, ry, pendant, compact])
  const { width, height, loop } = useMemo(() => buildGeometry(shape), [shape])
  const scale = Math.min(box.width / width, box.height / height)
  // En los celulares más chicos la letra se achica un poco y la imagen y el
  // número de misterio (que también está en la banda de arriba) dejan su lugar al resto.
  const px = (size: number) => ({ fontSize: size * clamp(0.82, scale, 1) })
  const fitsImage = (loop.bottom - loop.top) * height * scale > 225

  return (
    <div ref={boxRef} data-testid="simple-rosary" className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
      <div className="relative shrink-0" style={{ width: width * scale, height: height * scale }}>
        <RosaryProgress {...model} shape={shape} roses />
        <div
          className="absolute left-[15%] right-[17%] flex flex-col items-center justify-center text-center"
          style={{ top: `${(loop.top + 0.05) * 100}%`, bottom: `${(1 - loop.bottom + 0.05) * 100}%` }}
        >
          {!fitsImage ? null : image ? (
            <img src={image} alt="" draggable={false} className="aspect-square min-h-0 max-h-[148px] shrink rounded-full border-[3px] border-[#fffaf0] object-cover shadow-[0_0_0_1.5px_#b2985f]" />
          ) : (
            <svg aria-hidden="true" width="34" height="48" viewBox="0 0 24 34" fill="none" className="shrink-0"><path d="M12 2v30M4 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          )}
          {fitsImage ? <p style={px(13)} className="mt-3 shrink-0 text-balance font-semibold uppercase leading-[1.3] tracking-[0.1em] text-[#7A5C22]">{heading}</p> : null}
          <h2 style={px(27)} className="mt-1 shrink-0 text-balance font-medium leading-[1.12]">{title}</h2>
          <div aria-live="polite" className="shrink-0">
            {prayer ? <p style={px(21)} className="mt-2.5 font-medium leading-[1.2] text-[#a3262a]">{prayer}</p> : null}
            {/* La línea se reserva siempre, para que nada salte entre una oración y otra */}
            {detail || prayer ? <p style={px(18)} className="leading-[1.3] text-[var(--rv-ink-muted)]">{detail ?? '\u00a0'}</p> : null}
          </div>
        </div>
      </div>
      {/* Tocar el rosario avanza, como en la compu. Es un atajo del botón de abajo. */}
      <div className="absolute inset-0 cursor-pointer" aria-hidden="true" onClick={onAdvance} />
    </div>
  )
}
