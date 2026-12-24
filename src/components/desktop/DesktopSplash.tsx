import { MYSTERY_NAMES, type Mystery } from '../../data/mystery'
import type { MenuTab } from '../GlobalMenu'
import OtrasOracionesCard from '../OtrasOracionesCard'

type DesktopSplashProps = {
  coverImgSrc: string
  idioma: 'es' | 'en'
  mysteryLabelEn: string
  mystery: Mystery
  todayLabel: string
  advance: () => void
  startSingleDecade: () => void
  openMenu: (tab: MenuTab) => void
  onOpenOraciones: () => void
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
  openMenu,
  onOpenOraciones,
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
              onClick={() => openMenu('ajustes')}
              className="border border-[var(--rv-ink)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)] transition-colors"
            >
              {idioma === 'en' ? 'Settings' : 'Ajustes'}
            </button>
            <button
              type="button"
              onClick={() => openMenu('rezar')}
              className="border border-[var(--rv-ink)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)] transition-colors"
            >
              {idioma === 'en' ? 'Menu' : 'Menú'}
            </button>
          </div>
        </div>

        {/* Rule */}
        <div className="mx-12 flex-shrink-0 border-t border-[var(--rv-border)]" />

        {/* Main content — vertically centred */}
        <div className="flex flex-1 flex-col overflow-y-auto px-12 py-4">
        <div className="my-auto flex flex-col gap-6">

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
          <div className="flex max-w-xl flex-wrap gap-3">
            <button
              type="button"
              onClick={advance}
              className="min-w-[230px] flex-1 rounded-2xl bg-[#7A5C22] px-6 py-4 text-[18px] font-semibold text-white transition-colors hover:bg-[#6a5020]"
            >
              {idioma === 'en' ? 'Start Rosary' : 'Iniciar Rosario'}
            </button>
            <button
              type="button"
              onClick={startSingleDecade}
              className="min-w-[230px] flex-1 rounded-2xl border border-[#7A5C22] px-6 py-4 text-[18px] font-semibold text-[#7A5C22] transition-colors hover:bg-[rgba(122,92,34,0.06)]"
            >
              {idioma === 'en' ? 'Pray 1 decade (4 min)' : 'Rezar 1 decena (4 min)'}
            </button>
            <OtrasOracionesCard idioma={idioma} onClick={onOpenOraciones} />
          </div>
          <button
            type="button"
            onClick={() => openMenu('rezar')}
            className="text-[14px] text-[var(--rv-ink-muted)] underline transition-colors hover:text-[var(--rv-ink)]"
          >
            {idioma === 'en' ? 'Choose another set in Menu' : 'Elegir otro misterio en el Menú'}
          </button>

        </div>
        </div>
      </div>
    </div>
  )
}
