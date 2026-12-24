import { OTRAS_ORACIONES } from '../data/otrasOraciones'
import Chevron from './Chevron'

type Props = { idioma: 'es' | 'en'; onClick: () => void }

// Acceso desde la home a la página de oraciones.
export default function OtrasOracionesCard({ idioma, onClick }: Props) {
  const en = idioma === 'en'
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3.5 rounded-2xl border border-[var(--rv-border)] bg-white/60 px-3.5 py-4 text-left shadow-sm transition-colors hover:bg-white"
    >
      <span className="flex flex-none -space-x-6" aria-hidden="true">
        {OTRAS_ORACIONES.slice(0, 3).map((o, i) => (
          <img
            key={o.id}
            src={o.mini}
            alt=""
            className="relative h-[52px] w-[52px] rounded-full border-2 border-[#faf8f3] object-cover"
            style={{ zIndex: 3 - i }}
            draggable={false}
          />
        ))}
      </span>
      <span className="flex-1">
        <span className="block text-[20px] font-medium leading-6">{en ? 'Other prayers' : 'Otras oraciones'}</span>
        <span className="mt-0.5 block text-[15px] leading-5 text-[var(--rv-ink-muted)]">
          {en ? 'Chaplet, Litany and more' : 'Coronilla, Letanías y más'}
        </span>
      </span>
      <Chevron />
    </button>
  )
}
