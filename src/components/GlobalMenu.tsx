import type { Dispatch, SetStateAction } from 'react'
import { MYSTERIES, type Mystery } from '../data/mystery'
import type { Screen } from '../screen'

type GlobalMenuProps = {
  open: boolean
  idioma: 'es' | 'en'
  setIdioma: Dispatch<SetStateAction<'es' | 'en'>>
  latinPrayers: boolean
  setLatinPrayers: Dispatch<SetStateAction<boolean>>
  textSize: number
  setTextSize: Dispatch<SetStateAction<number>>
  showMeditaciones: boolean
  setShowMeditaciones: Dispatch<SetStateAction<boolean>>
  menuMysteriesOpen: boolean
  setMenuMysteriesOpen: Dispatch<SetStateAction<boolean>>
  menuPrayersOpen: boolean
  setMenuPrayersOpen: Dispatch<SetStateAction<boolean>>
  menuSettingsOpen: boolean
  setMenuSettingsOpen: Dispatch<SetStateAction<boolean>>
  setGlobalMenuOpen: Dispatch<SetStateAction<boolean>>
  setMystery: Dispatch<SetStateAction<Mystery>>
  setIsManuallySelected: Dispatch<SetStateAction<boolean>>
  screen: Screen
  navigate: (next: Screen) => void
  flowVersion: 'v1' | 'v2'
  inicioTradicional: boolean
  setInicioTradicional: Dispatch<SetStateAction<boolean>>
  fatimaJaculatoria: boolean
  setFatimaJaculatoria: Dispatch<SetStateAction<boolean>>
  ofrecerLetanias: boolean
  setOfrecerLetanias: Dispatch<SetStateAction<boolean>>
  ofrecerPapa: boolean
  setOfrecerPapa: Dispatch<SetStateAction<boolean>>
}

// Menú global (ajustes) — drawer a pantalla completa en mobile, popover en desktop.
export default function GlobalMenu({
  open,
  idioma, setIdioma,
  latinPrayers, setLatinPrayers,
  textSize, setTextSize,
  showMeditaciones, setShowMeditaciones,
  menuMysteriesOpen, setMenuMysteriesOpen,
  menuPrayersOpen, setMenuPrayersOpen,
  menuSettingsOpen, setMenuSettingsOpen,
  setGlobalMenuOpen,
  setMystery, setIsManuallySelected,
  screen, navigate,
  flowVersion,
  inicioTradicional, setInicioTradicional,
  fatimaJaculatoria, setFatimaJaculatoria,
  ofrecerLetanias, setOfrecerLetanias,
  ofrecerPapa, setOfrecerPapa,
}: GlobalMenuProps) {
  if (!open) return null
  return (
        <>
          {/* Desktop click-outside backdrop */}
          <div
            className="fixed inset-0 z-40 hidden md:block"
            onClick={() => setGlobalMenuOpen(false)}
          />
          <div className="fixed inset-0 z-50 flex flex-col bg-white md:inset-auto md:right-8 md:top-14 md:max-h-[calc(100vh-5rem)] md:w-[400px] md:overflow-hidden md:rounded-xl md:border md:border-[var(--rv-border)] md:shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--rv-border)] px-5 pb-4 pt-10 md:pt-4">
            <span className="text-xl font-semibold text-[var(--rv-ink)]">
              {idioma === 'en' ? 'Menu' : 'Menú'}
            </span>
            <button
              type="button"
              onClick={() => setGlobalMenuOpen(false)}
              className="-mr-2 p-2 text-[var(--rv-ink-muted)]"
              aria-label={idioma === 'en' ? 'Close' : 'Cerrar'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto">

            {/* ── Mysteries accordion ── */}
            <button
              type="button"
              onClick={() => setMenuMysteriesOpen(v => !v)}
              className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--rv-ink-muted)]">
                {idioma === 'en' ? 'Mysteries' : 'Misterios'}
              </span>
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                className={'text-[var(--rv-ink-muted)] transition-transform duration-200 ' + (menuMysteriesOpen ? 'rotate-180' : '')}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {menuMysteriesOpen ? (
              <div className="border-t border-[var(--rv-border)]">
                {([
                  { id: 'gozosos',   es: 'Misterios Gozosos',   en: 'Joyful Mysteries',    daysEs: 'Lun · Sáb', daysEn: 'Mon · Sat' },
                  { id: 'dolorosos', es: 'Misterios Dolorosos', en: 'Sorrowful Mysteries', daysEs: 'Mar · Vie', daysEn: 'Tue · Fri' },
                  { id: 'gloriosos', es: 'Misterios Gloriosos', en: 'Glorious Mysteries',  daysEs: 'Mié · Dom', daysEn: 'Wed · Sun' },
                  { id: 'luminosos', es: 'Misterios Luminosos', en: 'Luminous Mysteries',  daysEs: 'Jue',       daysEn: 'Thu' },
                ] as const).map(m => (
                  <button
                    key={m.id}
                    type="button"
                    className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)] active:bg-[rgba(178,152,95,0.15)]"
                    onClick={() => {
                      setMystery(MYSTERIES[m.id])
                      setIsManuallySelected(true)
                      if (screen.kind !== 'splash') navigate({ kind: 'splash' })
                      setGlobalMenuOpen(false)
                    }}
                  >
                    <span className="text-[18px]">{idioma === 'en' ? m.en : m.es}</span>
                    <span className="text-[18px] text-[var(--rv-ink-muted)]">{idioma === 'en' ? m.daysEn : m.daysEs}</span>
                  </button>
                ))}
              </div>
            ) : null}

            <div className="mx-5 border-t border-[var(--rv-border)]" />

            {/* ── Prayers accordion ── */}
            <button
              type="button"
              onClick={() => setMenuPrayersOpen(v => !v)}
              className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--rv-ink-muted)]">
                {idioma === 'en' ? 'Prayers' : 'Oraciones'}
              </span>
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                className={'text-[var(--rv-ink-muted)] transition-transform duration-200 ' + (menuPrayersOpen ? 'rotate-180' : '')}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {menuPrayersOpen ? (
              <div className="border-t border-[var(--rv-border)]">
                {([
                  { id: 'divina-misericordia', es: 'Coronilla de la Divina Misericordia', en: 'Chaplet of Divine Mercy' },
                  { id: 'siete-dolores', es: 'Rosario de los Siete Dolores', en: 'Seven Sorrows Rosary' },
                  { id: 'letanias', es: 'Letanías a la Virgen', en: 'Litany of the Virgin' },
                  { id: 'salve', es: 'Salve', en: 'Hail Holy Queen' },
                ] as const).map(p => (
                  <button
                    key={p.id}
                    type="button"
                    className="w-full px-5 py-4 text-left text-[18px] hover:bg-[rgba(178,152,95,0.08)] active:bg-[rgba(178,152,95,0.15)]"
                    onClick={() => {
                      navigate({ kind: 'standalone', prayerId: p.id, stepIndex: 0 })
                      setGlobalMenuOpen(false)
                    }}
                  >
                    {idioma === 'en' ? p.en : p.es}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="mx-5 border-t border-[var(--rv-border)]" />

            {/* ── Settings accordion (open by default) ── */}
            <button
              type="button"
              onClick={() => setMenuSettingsOpen(v => !v)}
              className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--rv-ink-muted)]">
                {idioma === 'en' ? 'Settings' : 'Configuración'}
              </span>
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                className={'text-[var(--rv-ink-muted)] transition-transform duration-200 ' + (menuSettingsOpen ? 'rotate-180' : '')}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {menuSettingsOpen ? (
              <div className="border-t border-[var(--rv-border)]">
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Meditations' : 'Meditaciones'}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showMeditaciones}
                    onClick={() => setShowMeditaciones(v => !v)}
                    className={'relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ' + (showMeditaciones ? 'bg-[#b2985f]' : 'bg-[rgba(26,26,26,0.2)]')}
                  >
                    <span className={'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ' + (showMeditaciones ? 'translate-x-6' : 'translate-x-1')} />
                  </button>
                </div>
                {flowVersion === 'v2' ? (
                  <>
                    {([
                      { label: 'Inicio tradicional', on: inicioTradicional, toggle: () => setInicioTradicional(v => !v) },
                      { label: 'Jaculatoria de Fátima', on: fatimaJaculatoria, toggle: () => setFatimaJaculatoria(v => !v) },
                      { label: 'Ofrecer letanías', on: ofrecerLetanias, toggle: () => setOfrecerLetanias(v => !v) },
                      { label: 'Ofrecer oración por el Papa', on: ofrecerPapa, toggle: () => setOfrecerPapa(v => !v) },
                    ]).map(row => (
                      <div key={row.label} className="flex items-center justify-between px-5 py-4">
                        <span className="text-[18px]">{row.label}</span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={row.on}
                          aria-label={row.label}
                          onClick={row.toggle}
                          className={'relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ' + (row.on ? 'bg-[#b2985f]' : 'bg-[rgba(26,26,26,0.2)]')}
                        >
                          <span className={'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ' + (row.on ? 'translate-x-6' : 'translate-x-1')} />
                        </button>
                      </div>
                    ))}
                  </>
                ) : null}
                <div className="mx-5 border-t border-[var(--rv-border)]" />
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Language' : 'Idioma'}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIdioma('es')}
                      className={'rounded-md px-2 py-1 text-2xl ' + (idioma === 'es' ? 'ring-2 ring-[#b2985f] bg-[rgba(178,152,95,0.10)]' : '')}
                      aria-label="Español"
                    >🇪🇸</button>
                    <button
                      type="button"
                      onClick={() => setIdioma('en')}
                      className={'rounded-md px-2 py-1 text-2xl ' + (idioma === 'en' ? 'ring-2 ring-[#b2985f] bg-[rgba(178,152,95,0.10)]' : '')}
                      aria-label="English"
                    >🇬🇧</button>
                  </div>
                </div>
                <div className="mx-5 border-t border-[var(--rv-border)]" />
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Latin prayers' : 'Oraciones en latín'}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={latinPrayers}
                    onClick={() => setLatinPrayers(v => !v)}
                    className={'relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ' + (latinPrayers ? 'bg-[#b2985f]' : 'bg-[rgba(26,26,26,0.2)]')}
                  >
                    <span className={'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ' + (latinPrayers ? 'translate-x-6' : 'translate-x-1')} />
                  </button>
                </div>
                <div className="mx-5 border-t border-[var(--rv-border)]" />
                <div className="px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Text size' : 'Tamaño del texto'}</span>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="select-none text-[15px] font-medium text-[var(--rv-ink-muted)]">A</span>
                    <input
                      type="range"
                      min={1}
                      max={4}
                      step={1}
                      value={textSize}
                      onChange={e => setTextSize(Number(e.target.value))}
                      className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[rgba(26,26,26,0.15)] accent-[#b2985f]"
                    />
                    <span className="select-none text-[24px] font-medium text-[var(--rv-ink-muted)]">A</span>
                  </div>
                </div>
              </div>
            ) : null}

          </div>
        </div>
        </>
  )
}
