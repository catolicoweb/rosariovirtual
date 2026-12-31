import type { MysteryId } from '../data/mystery'
import OtrasOracionesCard from './OtrasOracionesCard'
import VideoCard from './VideoCard'

type Props = {
  mysteryId: MysteryId
  mysteryLabel: string
  mysteryDays: string
  coverImg: string
  onStart: () => void
  onStartSingleDecade: () => void
  onOpenOraciones: () => void
  onOpenVideo: () => void
  isManuallySelected: boolean
  idioma: 'es' | 'en'
}

// La portada es vertical y acá se ve apaisada: qué franja mostrar de cada una.
const COVER_POSITION: Record<MysteryId, string> = {
  gozosos: '50% 50%',
  dolorosos: '50% 18%',
  gloriosos: '50% 10%',
  luminosos: '50% 24%',
}

export default function Splash({ mysteryId, mysteryLabel, mysteryDays, coverImg, onStart, onStartSingleDecade, onOpenOraciones, onOpenVideo, isManuallySelected, idioma }: Props) {
  return (
    <div className="flex flex-col gap-[18px] md:hidden">
      <div className="pt-2 text-center">
        <h1 className="text-4xl font-medium tracking-wide">{idioma === 'en' ? 'The Holy Rosary' : 'Rosario Meditado'}</h1>
        <div className="mt-1.5 text-lg text-[var(--rv-ink-muted)]">
          {!isManuallySelected && <div>{idioma === 'en' ? 'Today we meditate:' : 'Hoy meditamos:'}</div>}
          <div className="text-[25px] font-medium leading-8 text-[#b2985f]">{mysteryLabel}</div>
          {isManuallySelected && <div>{mysteryDays}</div>}
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--rv-border)] bg-white/60 p-4 shadow-sm">
        <img
          src={coverImg}
          alt={mysteryLabel}
          className="aspect-[4/3] w-full rounded-xl border border-[var(--rv-border)] object-cover"
          style={{ objectPosition: COVER_POSITION[mysteryId] }}
          draggable={false}
        />
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          data-testid="prayer-advance"
          onClick={onStart}
          className="w-full rounded-2xl bg-[#7A5C22] px-6 py-3.5 text-[18px] font-semibold text-white hover:bg-[#6a5020]"
        >
          {idioma === 'en' ? 'Start Rosary' : 'Iniciar Rosario'}
        </button>
        <button
          type="button"
          onClick={onStartSingleDecade}
          className="w-full rounded-2xl border border-[#7A5C22] px-6 py-3.5 text-[18px] font-semibold text-[#7A5C22] hover:bg-[rgba(122,92,34,0.06)]"
        >
          {idioma === 'en' ? 'Pray 1 decade (4 min)' : 'Rezar 1 decena (4 min)'}
        </button>
      </div>

      {idioma === 'es' ? <VideoCard mysteryId={mysteryId} onOpen={onOpenVideo} /> : null}
      <OtrasOracionesCard idioma={idioma} onClick={onOpenOraciones} />
    </div>
  )
}
