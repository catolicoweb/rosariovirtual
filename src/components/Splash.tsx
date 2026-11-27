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

      <PrayerCard onAdvance={onStart}>
        <img
          src={coverImg}
          alt={mysteryLabel}
          className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
          draggable={false}
        />
      </PrayerCard>

      <p className="text-center text-[16px] text-[var(--rv-ink-muted)]">
        {idioma === 'en' ? '5 mysteries · about 20 minutes' : '5 misterios · unos 20 minutos'}
      </p>

      <button
        type="button"
        onClick={onStartSingleDecade}
        className="mx-auto -mt-1 text-[16px] text-[var(--rv-ink-muted)] underline underline-offset-4 hover:text-[var(--rv-ink)]"
      >
        {idioma === 'en' ? 'Pray just one decade · 4 min' : 'Rezar solo una decena · 4 min'}
      </button>
    </div>
  )
}
