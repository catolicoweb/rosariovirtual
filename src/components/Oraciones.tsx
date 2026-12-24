import { OTRAS_ORACIONES } from '../data/otrasOraciones'
import type { StandalonePrayerId } from '../screen'
import Chevron from './Chevron'

type Props = {
  idioma: 'es' | 'en'
  onSelect: (id: StandalonePrayerId) => void
  onBack: () => void
}

const BackArrow = () => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Página "Otras oraciones" en celular: lista dentro del AppShell.
export function OracionesMobile({ idioma, onSelect, onBack }: Props) {
  const en = idioma === 'en'
  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={onBack}
        aria-label={en ? 'Back to home' : 'Volver al inicio'}
        className="-ml-2.5 -mt-4 mb-2 flex h-11 w-11 items-center justify-center text-[var(--rv-ink-muted)]"
      >
        <BackArrow />
      </button>
      <h1 className="mb-5 text-[34px] font-medium leading-10">{en ? 'Other prayers' : 'Otras oraciones'}</h1>
      <div className="divide-y divide-[var(--rv-border)] overflow-hidden rounded-2xl border border-[var(--rv-border)] bg-white/60 shadow-sm">
        {OTRAS_ORACIONES.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onSelect(o.id)}
            className="flex w-full items-center gap-4 p-3.5 text-left active:bg-[rgba(178,152,95,0.15)]"
          >
            <img src={o.mini} alt="" className="h-[76px] w-[76px] flex-none rounded-xl border border-[var(--rv-border)] object-cover" draggable={false} />
            <span className="flex-1">
              <span className="block text-[22px] leading-7">{o[idioma].titulo}</span>
              <span className="block text-[17px] leading-6 text-[var(--rv-ink-muted)]">{o[idioma].subtitulo}</span>
            </span>
            <Chevron />
          </button>
        ))}
      </div>
    </div>
  )
}

// La misma página en compu: cuatro imágenes a pantalla completa.
export function OracionesDesktop({ idioma, onSelect, onBack }: Props) {
  const en = idioma === 'en'
  return (
    <div className="fixed inset-0 z-30 hidden flex-col overflow-y-auto bg-[var(--rv-paper)] md:flex">
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-12 pb-10 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="-ml-2 flex h-11 items-center gap-1 self-start pr-3 text-[17px] text-[var(--rv-ink-muted)] hover:text-[var(--rv-ink)]"
        >
          <BackArrow />
          {en ? 'Home' : 'Inicio'}
        </button>
        <div className="my-auto py-6">
          <h1 className="mb-8 text-[52px] font-medium leading-[1.05]">{en ? 'Other prayers' : 'Otras oraciones'}</h1>
          <div className="grid grid-cols-4 gap-6">
            {OTRAS_ORACIONES.map((o) => (
              <button key={o.id} type="button" onClick={() => onSelect(o.id)} className="group text-left">
                <span className="block overflow-hidden rounded-2xl border border-[var(--rv-border)] shadow-sm">
                  <img src={o.img} alt="" className="aspect-[3/4] max-h-[52vh] w-full object-cover object-top transition-opacity group-hover:opacity-90" draggable={false} />
                </span>
                <span className="mt-4 block text-[24px] leading-7 group-hover:text-[#7A5C22]">{o[idioma].titulo}</span>
                <span className="block text-[18px] leading-6 text-[var(--rv-ink-muted)]">{o[idioma].subtitulo}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
