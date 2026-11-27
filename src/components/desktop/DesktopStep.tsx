import { motion } from 'framer-motion'
import type { Dispatch, SetStateAction } from 'react'
import { MYSTERY_NAMES, type Mystery } from '../../data/mystery'
import { RosaryProgress, type BeadState } from '../RosaryProgress'
import type { Screen } from '../../screen'
import cruzPng from '../../assets/cruz.png'

export type DesktopCenterContent =
  | { kind: 'text'; title: string; paras: string[]; stepId: string }
  | {
      kind: 'sequence'
      prayerName: string
      sequenceTitle: string
      text: string
      total: number
      current: number
      meditationText: string | null
      cita: string
    }

export type RosaryModel = {
  loop: BeadState[]
  medal: BeadState
  tail: BeadState[]
  cross: BeadState
}

type DesktopStepProps = {
  idioma: 'es' | 'en'
  mysteryLabelEn: string
  mystery: Mystery
  screen: Screen
  isFadingOut: boolean
  desktopCenterContent: DesktopCenterContent | null
  desktopContextImage: string
  desktopSectionLabel: string
  rosaryModel: RosaryModel
  advance: () => void
  back: () => void
  goToStepId: (id: string) => void
  setGlobalMenuOpen: Dispatch<SetStateAction<boolean>>
}

// Vista de paso en desktop v1 (3 columnas: contexto, oración, rosario).
export default function DesktopStep({
  idioma,
  mysteryLabelEn,
  mystery,
  screen,
  isFadingOut,
  desktopCenterContent,
  desktopContextImage,
  desktopSectionLabel,
  rosaryModel,
  advance,
  back,
  goToStepId,
  setGlobalMenuOpen,
}: DesktopStepProps) {
  return (
    <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">

      {/* Top bar */}
      <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
        <div className="flex items-center gap-3">
          <span className="text-[20px] font-semibold text-[#b2985f]">
            Rosario Virtual
          </span>
          <span className="text-[var(--rv-border)]">|</span>
          <span className="text-[20px] text-[var(--rv-ink-muted)]">
            {idioma === 'en' ? mysteryLabelEn : mystery.label}
          </span>
        </div>
        <div className="flex items-center gap-4">
          {desktopCenterContent?.kind === 'sequence' ? (
            <span className="text-[13px] text-[var(--rv-ink-muted)]">
              {desktopCenterContent.current + 1} of {desktopCenterContent.total}
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => setGlobalMenuOpen(true)}
            className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
          >
            {idioma === 'en' ? 'Menu' : 'Menú'}
          </button>
        </div>
      </div>

      {/* Three columns */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Col 1: Context panel (mystery image + section steps) ── */}
        <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-r border-[var(--rv-border)]">
          <div className="p-8 pb-4">
            {desktopContextImage === cruzPng ? (
              <img
                src={desktopContextImage}
                alt=""
                draggable={false}
                className="mx-auto h-[320px] w-auto max-w-full object-contain"
              />
            ) : (
              <img
                src={desktopContextImage}
                alt=""
                draggable={false}
                className="w-full rounded border border-[var(--rv-border)] object-cover"
                style={{ maxHeight: '380px', objectPosition: 'center top' }}
              />
            )}
          </div>
          <div className="px-8 pt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b2985f]">
            {desktopSectionLabel}
          </div>
          {/* High-level section navigation */}
          <div className="mt-2 flex-1 px-8 pb-6">
            {[
              { label: idioma === 'en' ? 'Opening' : 'Inicio', num: null, range: [0, 1] as [number, number] },
              { label: idioma === 'en' ? "Pope's Intentions" : 'Intenciones del Papa', num: null, range: [2, 2] as [number, number] },
              { label: MYSTERY_NAMES[mystery.id][idioma][0], num: 'I', range: [3, 3] as [number, number] },
              { label: MYSTERY_NAMES[mystery.id][idioma][1], num: 'II', range: [4, 4] as [number, number] },
              { label: MYSTERY_NAMES[mystery.id][idioma][2], num: 'III', range: [5, 5] as [number, number] },
              { label: MYSTERY_NAMES[mystery.id][idioma][3], num: 'IV', range: [6, 6] as [number, number] },
              { label: MYSTERY_NAMES[mystery.id][idioma][4], num: 'V', range: [7, 7] as [number, number] },
              { label: idioma === 'en' ? 'Closing' : 'Cierre', num: null, range: [8, 11] as [number, number] },
            ].map((section, i) => {
              const si = screen.kind === 'step' ? screen.stepIndex : -1
              const isCurrent = si >= section.range[0] && si <= section.range[1]
              const isDone = si > section.range[1]
              const num = section.num
              return (
                <div
                  key={i}
                  className={`flex items-start gap-3 border-l-2 py-3 pl-3 ${isCurrent ? 'border-[#b2985f]' : 'border-transparent'}`}
                >
                  {num ? (
                    <span className="w-6 flex-shrink-0 text-[13px] text-[#b2985f]">{num}</span>
                  ) : (
                    <span className="w-6 flex-shrink-0" />
                  )}
                  <span className={`text-[18px] leading-snug ${
                    isCurrent ? 'font-semibold text-[var(--rv-ink)]' :
                    isDone ? 'text-[var(--rv-ink-muted)]' :
                    'text-[var(--rv-ink-muted)]'
                  }`}>
                    {section.label}
                    {isDone ? <span className="ml-1 text-[#b2985f]">✓</span> : null}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Col 2: Prayer text (center) ─────────────────────── */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <motion.div
            key={`desktop-step-${screen.kind === 'step' ? screen.stepIndex : 0}-${screen.kind === 'step' ? screen.sequenceIndex : 0}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
            transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
            className="flex-1 overflow-y-auto px-16 py-12"
          >

            {desktopCenterContent?.kind === 'text' ? (
              <>
                {desktopCenterContent.stepId === 'antes-de-finalizar' ? (
                  <div className="flex flex-col gap-4 max-w-xl">
                    <h2 className="text-[36px] font-medium">{idioma === 'en' ? 'Before we finish' : 'Antes de finalizar'}</h2>
                    <hr className="border-[var(--rv-border)]" />
                    <button
                      type="button"
                      onClick={() => goToStepId('letanias')}
                      className="flex items-center justify-between rounded-xl border border-[rgba(178,152,95,0.3)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]"
                    >
                      <span className="text-[18px]">{idioma === 'en' ? 'Litany of the Virgin Mary' : 'Letanías a la Virgen María'}</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStepId('cierre-final')}
                      className="flex items-center justify-between rounded-xl border border-[rgba(178,152,95,0.3)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]"
                    >
                      <span className="text-[18px]">{idioma === 'en' ? 'Skip and Finish' : 'Saltear y Finalizar'}</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </div>
                ) : (
                  <div className="max-w-2xl">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                      {desktopSectionLabel}
                    </p>
                    {desktopCenterContent.title ? (
                      <h2 className="mb-6 text-[42px] font-medium leading-tight">
                        {desktopCenterContent.title}
                      </h2>
                    ) : null}
                    <hr className="mb-8 border-[var(--rv-border)]" />
                    {desktopCenterContent.paras.map((p, i) => (
                      <p key={i} className="mb-5 text-justify text-[20px] leading-relaxed whitespace-pre-line">
                        {p}
                      </p>
                    ))}
                  </div>
                )}
              </>
            ) : desktopCenterContent?.kind === 'sequence' ? (
              desktopCenterContent.meditationText ? (
                /* Contemplation-first: the mystery meditation is the focus, the
                   Hail Mary prayer supports it underneath */
                <div className="max-w-2xl">
                  <div className="mb-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b2985f]">
                      {desktopSectionLabel} · {desktopCenterContent.sequenceTitle}
                    </p>
                    {desktopCenterContent.cita ? (
                      <p className="mt-1.5 text-[15px] text-[var(--rv-rubric)]">{desktopCenterContent.cita}</p>
                    ) : null}
                  </div>
                  <p className="whitespace-pre-line text-[38px] font-medium italic leading-[1.28] text-[var(--rv-ink)]">
                    {desktopCenterContent.meditationText}
                  </p>
                  <hr className="my-9 border-[var(--rv-border)]" />
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                    {desktopCenterContent.prayerName}
                  </p>
                  {desktopCenterContent.text.split('\n\n').filter(Boolean).map((p, i) => (
                    <p key={i} className="mb-5 whitespace-pre-line text-justify text-[20px] leading-relaxed text-[var(--rv-ink-muted)]">
                      {p}
                    </p>
                  ))}
                </div>
              ) : (
                /* Prayer-first: Our Father, Glory Be, or meditations turned off */
                <div className="max-w-2xl">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                    {desktopSectionLabel} · {desktopCenterContent.sequenceTitle}
                  </p>
                  <h2 className={`text-[42px] font-medium leading-tight ${desktopCenterContent.cita ? 'mb-2' : 'mb-6'}`}>
                    {desktopCenterContent.prayerName}
                  </h2>
                  {desktopCenterContent.cita ? (
                    <p className="mb-6 text-[15px] text-[var(--rv-rubric)]">{desktopCenterContent.cita}</p>
                  ) : null}
                  <hr className="mb-8 border-[var(--rv-border)]" />
                  {desktopCenterContent.text.split('\n\n').filter(Boolean).map((p, i) => (
                    <p key={i} className="mb-5 whitespace-pre-line text-justify text-[20px] leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              )
            ) : null}

          </motion.div>

          {/* Bottom navigation */}
          <div className="flex flex-shrink-0 items-center gap-5 border-t border-[var(--rv-border)] px-16 py-5">
            <button
              type="button"
              onClick={() => back}
              className="flex items-center gap-2 border border-[var(--rv-border)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
            >
              ← {idioma === 'en' ? 'Back' : 'Anterior'}
            </button>
            <button
              type="button"
              onClick={advance}
              className="flex items-center gap-2 border border-[#b2985f] bg-[#b2985f] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] text-white hover:bg-[#a08850]"
            >
              {idioma === 'en' ? 'Continue' : 'Continuar'} →
            </button>
            <span className="text-[13px] text-[var(--rv-ink-muted)]">
              {idioma === 'en' ? 'or click anywhere · space' : 'o hacé click · espacio'}
            </span>
          </div>
        </div>

        {/* ── Col 3: Rosary progress graphic ────────────────────── */}
        <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-l border-[var(--rv-border)] px-10 py-8">
          <RosaryProgress
            loop={rosaryModel.loop}
            medal={rosaryModel.medal}
            tail={rosaryModel.tail}
            cross={rosaryModel.cross}
            onAdvance={advance}
            onBack={() => back}
            centerEyebrow={idioma === 'en' ? mysteryLabelEn : mystery.label}
            centerLabel={
              screen.kind === 'step' && screen.stepIndex >= 3 && screen.stepIndex <= 7
                ? MYSTERY_NAMES[mystery.id][idioma][screen.stepIndex - 3]
                : undefined
            }
          />
        </div>

      </div>
    </div>
  )
}
