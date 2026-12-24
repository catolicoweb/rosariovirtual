import PrayerCard from './PrayerCard'

type MysteryId = 'gozosos' | 'dolorosos' | 'gloriosos' | 'luminosos'

type Props = {
  mysteryLabel: string
  mysteryDays: string
  coverImg: string
  onStart: () => void
  onStartSingleDecade: () => void
  onSelectMystery: (id: MysteryId) => void
  onStandalonePrayer: (prayerId: 'letanias' | 'salve' | 'divina-misericordia' | 'siete-dolores') => void
  isManuallySelected: boolean
  showMeditaciones: boolean
  onToggleMeditaciones: () => void
  idioma: 'es' | 'en'
  onSetIdioma: (id: 'es' | 'en') => void
  latinPrayers: boolean
  onToggleLatinPrayers: () => void
}

export default function Splash({ mysteryLabel, mysteryDays, coverImg, onStart, onStartSingleDecade, isManuallySelected, idioma }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center pt-5">
        <div className="text-4xl font-medium tracking-wide">{idioma === 'en' ? 'The Holy Rosary' : 'Rosario Meditado'}</div>
        <div className="mt-2 text-lg text-[var(--rv-ink-muted)]">
          {!isManuallySelected && <div>{idioma === 'en' ? 'Today we meditate:' : 'Hoy meditamos:'}</div>}
          <div className="font-medium text-[25px] text-[#b2985f]">{mysteryLabel}</div>
          {isManuallySelected && <div className="text-[var(--rv-ink-muted)]">{mysteryDays}</div>}
        </div>
      </div>

      <PrayerCard>
        <img
          src={coverImg}
          alt={mysteryLabel}
          className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 aspect-[3/4] object-cover object-center"
          draggable={false}
        />
      </PrayerCard>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          data-testid="prayer-advance"
          onClick={onStart}
          className="w-full rounded-2xl bg-[#7A5C22] px-6 py-4 text-[18px] font-semibold text-white hover:bg-[#6a5020]"
        >
          {idioma === 'en' ? 'Start Rosary' : 'Iniciar Rosario'}
        </button>
        <button
          type="button"
          onClick={onStartSingleDecade}
          className="w-full rounded-2xl border border-[#7A5C22] px-6 py-4 text-[18px] font-semibold text-[#7A5C22] hover:bg-[rgba(122,92,34,0.06)]"
        >
          {idioma === 'en' ? 'Pray 1 decade (4 min)' : 'Rezar 1 decena (4 min)'}
        </button>
      </div>
    </div>
  )
}
