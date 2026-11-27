import type { Dispatch, SetStateAction } from 'react'
import type { Mystery } from '../../data/mystery'
import cruzPng from '../../assets/cruz.png'

type DesktopEndProps = {
  idioma: 'es' | 'en'
  mysteryLabelEn: string
  mystery: Mystery
  restart: () => void
  setGlobalMenuOpen: Dispatch<SetStateAction<boolean>>
}

// Pantalla final de desktop (v1).
export default function DesktopEnd({
  idioma,
  mysteryLabelEn,
  mystery,
  restart,
  setGlobalMenuOpen,
}: DesktopEndProps) {
  return (
    <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">
      {/* Top bar */}
      <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
        <div className="flex items-center gap-3">
          <span className="text-[20px] font-semibold text-[#b2985f]">Rosario Virtual</span>
          <span className="text-[var(--rv-border)]">|</span>
          <span className="text-[20px] text-[var(--rv-ink-muted)]">
            {idioma === 'en' ? mysteryLabelEn : mystery.label}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setGlobalMenuOpen(true)}
          className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
        >
          {idioma === 'en' ? 'Menu' : 'Menú'}
        </button>
      </div>

      {/* Centred closing message */}
      <div className="flex flex-1 flex-col items-center justify-center px-12 text-center">
        <img src={cruzPng} alt="" draggable={false} className="mb-10 h-[180px] w-auto object-contain opacity-90" />
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b2985f]">
          {idioma === 'en' ? mysteryLabelEn : mystery.label}
        </p>
        <h1 className="mb-6 text-[62px] font-medium leading-[1.05] tracking-[-0.01em]">
          {idioma === 'en' ? 'The End' : 'Fin'}
        </h1>
        <p className="mb-12 max-w-[520px] text-[22px] leading-relaxed text-[var(--rv-ink-muted)]">
          {idioma === 'en'
            ? 'May the Lord grant you perseverance and peace.'
            : 'Que el Señor te conceda perseverancia y paz.'}
        </p>
        <button
          type="button"
          onClick={restart}
          className="border border-[#b2985f] bg-[#b2985f] px-10 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a08850]"
        >
          {idioma === 'en' ? 'Back to start' : 'Volver al inicio'}
        </button>
      </div>
    </div>
  )
}
