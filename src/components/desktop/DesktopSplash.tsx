import type { Dispatch, SetStateAction } from 'react'
import { MYSTERY_NAMES, type Mystery } from '../../data/mystery'

type DesktopSplashProps = {
  coverImgSrc: string
  idioma: 'es' | 'en'
  mysteryLabelEn: string
  mystery: Mystery
  todayLabel: string
  advance: () => void
  startSingleDecade: () => void
  setGlobalMenuOpen: Dispatch<SetStateAction<boolean>>
  setMenuMysteriesOpen: Dispatch<SetStateAction<boolean>>
  setMenuPrayersOpen: Dispatch<SetStateAction<boolean>>
  setMenuSettingsOpen: Dispatch<SetStateAction<boolean>>
  v2?: boolean
}

// Splash de desktop (portada editorial a pantalla completa).
export default function DesktopSplash({
  coverImgSrc,
  idioma,
  mysteryLabelEn,
  mystery,
  todayLabel,
  advance,
  startSingleDecade,
  setGlobalMenuOpen,
  setMenuMysteriesOpen,
  setMenuPrayersOpen,
  setMenuSettingsOpen,
  v2 = false,
}: DesktopSplashProps) {
  return (
    <div className="fixed inset-0 z-30 hidden md:flex bg-[var(--rv-paper)]">

      {/* Left: full-height cover image */}
      <div className="relative h-full w-[45%] flex-shrink-0 overflow-hidden">
        <img
          src={coverImgSrc}
          alt={idioma === 'en' ? mysteryLabelEn : mystery.label}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute bottom-5 left-6 text-[11px] uppercase tracking-[0.12em] text-white/60">
          {idioma === 'en' ? mysteryLabelEn : mystery.label}
        </div>
      </div>

      {/* Right: editorial content */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* Header */}
        <div className="flex flex-shrink-0 items-center justify-between px-12 pb-5 pt-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b2985f]">
            {idioma === 'en' ? 'The Holy Rosary' : 'Rosario Meditado'}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setMenuSettingsOpen(true); setMenuMysteriesOpen(false); setMenuPrayersOpen(false); setGlobalMenuOpen(true) }}
              className="border border-[var(--rv-ink)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)] transition-colors"
            >
              {idioma === 'en' ? 'Settings' : 'Ajustes'}
            </button>
            <button
              type="button"
              onClick={() => setGlobalMenuOpen(true)}
              className="border border-[var(--rv-ink)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)] transition-colors"
            >
              {idioma === 'en' ? 'Menu' : 'Menú'}
            </button>
          </div>
        </div>

        {/* Rule */}
        <div className="mx-12 flex-shrink-0 border-t border-[var(--rv-border)]" />

        {/* Main content — vertically centred */}
        <div className="flex flex-1 flex-col justify-center gap-7 overflow-hidden px-12">

          {/* Date */}
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
            {todayLabel}
          </div>

          {/* Mystery title */}
          <h1 className="text-[62px] font-medium leading-[1.05] tracking-[-0.01em]">
            {idioma === 'en' ? mysteryLabelEn : mystery.label}
          </h1>

          {/* 5-mystery columns */}
          <div className="flex divide-x divide-[var(--rv-border)] border-b border-t border-[var(--rv-border)]">
            {MYSTERY_NAMES[mystery.id][idioma].map((name, i) => (
              <div key={i} className="flex-1 px-5 py-6 first:pl-0">
                <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#b2985f]">
                  {['I', 'II', 'III', 'IV', 'V'][i]}
                </div>
                <div className="text-[20px] leading-snug">{name}</div>
              </div>
            ))}
          </div>

          {/* Actions */}
          {v2 ? (
            <>
              <div className="flex max-w-md flex-col gap-3">
                <button
                  type="button"
                  onClick={advance}
                  className="w-full rounded-2xl bg-[#7A5C22] px-8 py-4 text-[18px] font-semibold text-white transition-colors hover:bg-[#6a5020]"
                >
                  {idioma === 'en' ? 'Start Rosary' : 'Iniciar Rosario'}
                </button>
                <button
                  type="button"
                  onClick={startSingleDecade}
                  className="w-full rounded-2xl border border-[#7A5C22] px-8 py-4 text-[18px] font-semibold text-[#7A5C22] transition-colors hover:bg-[rgba(122,92,34,0.06)]"
                >
                  {idioma === 'en' ? 'Pray 1 decade (4 min)' : 'Rezar 1 decena (4 min)'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => { setMenuMysteriesOpen(true); setMenuSettingsOpen(false); setMenuPrayersOpen(false); setGlobalMenuOpen(true) }}
                className="text-[14px] text-[var(--rv-ink-muted)] underline transition-colors hover:text-[var(--rv-ink)]"
              >
                {idioma === 'en' ? 'Choose another set in Menu' : 'Elegir otro misterio en el Menú'}
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-8">
                <button
                  type="button"
                  onClick={advance}
                  className="border border-[#b2985f] bg-[#b2985f] px-10 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a08850]"
                >
                  {idioma === 'en' ? 'Begin' : 'Comenzar'}
                </button>
                <button
                  type="button"
                  onClick={() => { setMenuMysteriesOpen(true); setMenuSettingsOpen(false); setMenuPrayersOpen(false); setGlobalMenuOpen(true) }}
                  className="text-[14px] text-[var(--rv-ink-muted)] underline transition-colors hover:text-[var(--rv-ink)]"
                >
                  {idioma === 'en' ? 'Choose another set in Menu' : 'Elegir otro misterio en el Menú'}
                </button>
              </div>

              <div className="flex items-center gap-6 text-[14px] text-[var(--rv-ink-muted)]">
                <span>{idioma === 'en' ? '5 mysteries · about 20 minutes' : '5 misterios · unos 20 minutos'}</span>
                <button
                  type="button"
                  onClick={startSingleDecade}
                  className="underline underline-offset-4 transition-colors hover:text-[var(--rv-ink)]"
                >
                  {idioma === 'en' ? 'Pray just one decade · 4 min' : 'Rezar solo una decena · 4 min'}
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  )
}
