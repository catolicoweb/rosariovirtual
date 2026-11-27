import type { CSSProperties, Dispatch, SetStateAction } from 'react'
import { getMysteryOfDay, MYSTERY_NAMES, type Mystery } from '../../data/mystery'
import { PADRE_NUESTRO, AVE_MARIA, GLORIA as GLORIA_V2, ORACION_FATIMA, type Step } from '../../data/prayerSteps'
import { V2_ORDINALES, V2_MYSTERY_ADJ, V2_WEEKDAYS, v2SegmentOf, v2RemainingMin } from '../../v2shared'
import { CITAS_BIBLICAS, meditacionAt } from '../../data/meditaciones'
import type { Screen } from '../../screen'

type RosaryV2MobileProps = {
  screen: Screen
  activeSteps: Step[]
  mystery: Mystery
  idioma: 'es' | 'en'
  singleDecade: boolean
  ofrecerLetanias: boolean
  ofrecerPapa: boolean
  fatimaJaculatoria: boolean
  showMeditaciones: boolean
  v2PapaOpen: boolean
  setV2PapaOpen: Dispatch<SetStateAction<boolean>>
  rosaryStartTimeRef: { current: number | null }
  prayerText: (itemId: string | undefined, originalText: string | undefined) => string
  v2DecadeImage: (num: number) => string
  advance: () => void
  back: () => void
  restart: () => void
  startLitanyFromFinal: () => void
  openPapaIntentions: () => void
}

// ── v2 redesigned mobile flow ───────────────────────────────────────────
// Re-skin of the same step machine: every tap is still advance()/back(), so
// analytics and the v1 tests are untouched. Returns null for screens it does
// not own (splash/standalone) so the shared render handles them.
export default function RosaryV2Mobile({
  screen,
  activeSteps,
  mystery,
  idioma,
  singleDecade,
  ofrecerLetanias,
  ofrecerPapa,
  fatimaJaculatoria,
  showMeditaciones,
  v2PapaOpen,
  setV2PapaOpen,
  rosaryStartTimeRef,
  prayerText,
  v2DecadeImage,
  advance,
  back,
  restart,
  startLitanyFromFinal,
  openPapaIntentions,
}: RosaryV2MobileProps) {
  // Banda de encabezado a todo el ancho (reemplaza la barra de 7 segmentos).
  const headerBand = (left: string, right: string) => (
    <div
      className="-mx-5 flex items-center justify-between"
      style={{ backgroundColor: '#EAE4D5', padding: '12px 20px', color: '#4A443B', fontSize: '15px' }}
    >
      <span>{left}</span>
      <span>{right}</span>
    </div>
  )
  // Estilo de una cuenta del rosario de la decena.
  //   rezada  → relleno dorado   · pendiente → blanco con borde · actual → borde dorado + aro
  const beadStyle = (state: 'prayed' | 'current' | 'pending', size: number): CSSProperties => ({
    width: size,
    height: size,
    borderRadius: '9999px',
    boxSizing: 'border-box',
    ...(state === 'prayed'
      ? { backgroundColor: '#7A5C22' }
      : state === 'current'
        ? { backgroundColor: '#ffffff', border: '1px solid #7A5C22', boxShadow: '0 0 0 4px rgba(122,92,34,0.18)' }
        : { backgroundColor: '#ffffff', border: '1px solid #C9B994' }),
  })
  const v2MysteryAdj = V2_MYSTERY_ADJ[mystery.id]
  const v2Ordinales = V2_ORDINALES
  const v2WeekdayNames = V2_WEEKDAYS

  if (screen.kind !== 'step' && screen.kind !== 'done') return null

  // Shared bottom bar
  const bottomBar = (primary: { label: string; onClick: () => void; testid?: boolean }, showBack: boolean) => (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--rv-border)] bg-white px-4 pb-6 pt-4">
      <div className="mx-auto flex max-w-xl items-stretch gap-3">
        {showBack ? (
          <button
            type="button"
            onClick={back}
            className="rounded-2xl border border-[var(--rv-border)] px-7 py-4 text-[18px] text-[var(--rv-ink)] hover:bg-[rgba(26,26,26,0.04)]"
          >
            Atrás
          </button>
        ) : null}
        <button
          type="button"
          onClick={primary.onClick}
          data-testid={primary.testid ? 'prayer-advance' : undefined}
          className="flex-1 rounded-2xl bg-[#8a6d2f] px-6 py-4 text-[20px] font-semibold text-white hover:bg-[#785d28]"
        >
          {primary.label}
        </button>
      </div>
    </div>
  )

  if (screen.kind === 'done') {
    const elapsed = rosaryStartTimeRef.current
      ? Math.max(1, Math.round((Date.now() - rosaryStartTimeRef.current) / 60000))
      : 20
    const tomorrow = getMysteryOfDay(new Date(Date.now() + 86_400_000))
    const tmwDay = v2WeekdayNames[new Date(Date.now() + 86_400_000).getDay()]
    return (
      <div className="pb-40">
        {headerBand(singleDecade ? 'Una decena' : 'Santo Rosario', '')}
        <div className="mt-10 flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#8a6d2f]">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#8a6d2f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <h1 className="mt-6 text-[34px] font-medium">{singleDecade ? 'Rezaste una decena' : 'Rezaste el Santo Rosario'}</h1>
          <p className="mt-2 text-[18px] text-[var(--rv-ink-muted)]">{mystery.label} · {elapsed} {elapsed === 1 ? 'minuto' : 'minutos'}</p>
        </div>

        {!singleDecade && (ofrecerLetanias || ofrecerPapa) ? (
          <div className="mx-auto mt-10 max-w-xl">
            <p className="mb-3 text-[17px] text-[var(--rv-ink-muted)]">Si quieres, puedes sumar:</p>
            {ofrecerLetanias ? (
              <button type="button" onClick={startLitanyFromFinal} className="mb-3 flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                <span><span className="block text-[20px] font-medium">Letanías de la Virgen</span><span className="block text-[15px] text-[var(--rv-ink-muted)]">Unos 5 minutos</span></span>
                <span className="text-[#8a6d2f]">›</span>
              </button>
            ) : null}
            {ofrecerPapa ? (
              <button type="button" onClick={openPapaIntentions} className="flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                <span><span className="block text-[20px] font-medium">Por las intenciones del Papa</span><span className="block text-[15px] text-[var(--rv-ink-muted)]">Padre nuestro, Ave María y Gloria · para la indulgencia</span></span>
                <span className="text-[#8a6d2f]">›</span>
              </button>
            ) : null}
            {v2PapaOpen ? (
              <div className="mt-4 rounded-2xl border border-[var(--rv-border)] bg-white/60 p-5">
                {[['Padre nuestro', prayerText('padre-nuestro', PADRE_NUESTRO)], ['Ave María', prayerText('avemaria-1', AVE_MARIA)], ['Gloria', prayerText('gloria', GLORIA_V2)]].map(([t, body]) => (
                  <div key={t} className="mb-4">
                    <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">{t}</div>
                    <p className="mt-1 whitespace-pre-line text-[17px] leading-relaxed">{body}</p>
                  </div>
                ))}
                <button type="button" onClick={() => setV2PapaOpen(false)} className="mt-1 rounded-xl border border-[var(--rv-border)] px-5 py-2.5 text-[16px]">Listo</button>
              </div>
            ) : null}
          </div>
        ) : null}

        {!singleDecade ? <p className="mt-10 text-center text-[16px] text-[var(--rv-ink-muted)]">Mañana, {tmwDay}: {tomorrow.label}</p> : null}
        {bottomBar({ label: 'Terminar', onClick: restart }, false)}
      </div>
    )
  }

  // screen.kind === 'step'
  const step = activeSteps[screen.stepIndex]
  if (!step) return null
  const segment = v2SegmentOf(step.id)
  const misterioNum = segment >= 1 && segment <= 5 ? segment : 0

  // Opening (inicio / credo / intenciones)
  if (segment === 0) {
    const remaining = v2RemainingMin(0, 0)
    return (
      <div className="pb-40">
        {headerBand('Oraciones iniciales', `Faltan unos ${remaining} min`)}
        <div className="mt-5 rounded-3xl border border-[var(--rv-border)] bg-white/55 p-6">
          <div className="mb-4 flex justify-center text-[var(--rv-ink)]">
            <svg width="30" height="42" viewBox="0 0 24 34" fill="none"><path d="M12 2v30M4 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </div>
          {step.kind === 'text' && step.id === 'inicio' ? (
            <div className="flex flex-col gap-5" style={{ fontSize: 'var(--rv-prayer-size)' }}>
              <div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Señal de la Cruz</div>
                <p className="mt-1 leading-relaxed">{step.paragraphs[0]} {step.paragraphs[1]}</p>
              </div>
              <div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Invocación</div>
                <p className="mt-1 whitespace-pre-line leading-relaxed">{step.paragraphs[2]}</p>
              </div>
              <div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Gloria</div>
                <p className="mt-1 whitespace-pre-line leading-relaxed">{step.paragraphs[3]}</p>
              </div>
            </div>
          ) : step.kind === 'text' ? (
            <div className="flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
              {step.title ? <h2 className="text-center text-[26px] font-medium">{step.title}</h2> : null}
              {step.paragraphs.map((p, i) => <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>)}
            </div>
          ) : (
            <div className="flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
              <div className="text-center">
                <div className="text-[22px] font-medium">{step.sequence.title}</div>
                {step.sequence.intro ? <div className="mt-1 text-[16px] text-[var(--rv-ink-muted)]">{step.sequence.intro}</div> : null}
              </div>
              <p className="whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                {prayerText(step.sequence.items[screen.sequenceIndex]?.id, step.sequence.items[screen.sequenceIndex]?.text)}
              </p>
            </div>
          )}
        </div>
        {(() => {
          const nextIsMystery = v2SegmentOf(activeSteps[screen.stepIndex + 1]?.id) !== 0
          const onLastItem = step.kind === 'text' || screen.sequenceIndex >= step.sequence.items.length - 1
          const label = nextIsMystery && onLastItem ? 'Ir al primer misterio' : 'Continuar'
          return bottomBar({ label, onClick: advance, testid: true }, true)
        })()}
      </div>
    )
  }

  // Cierre (la-salve): Salve + final sign of the cross
  if (segment === 6) {
    return (
      <div className="pb-40">
        {headerBand('Cierre', 'Falta 1 min')}
        <div className="mt-5 rounded-3xl border border-[var(--rv-border)] bg-white/55 p-6">
          <div className="text-center text-[13px] font-semibold uppercase tracking-[0.12em] text-[#8a6d2f]">Para terminar</div>
          <h2 className="mt-2 text-center text-[30px] font-medium">La Salve</h2>
          <div className="mt-4 flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
            {(step.kind === 'text' ? step.paragraphs : []).map((p, i) => (
              <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>
            ))}
            <p className="mt-2 leading-relaxed">En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.</p>
          </div>
        </div>
        {bottomBar({ label: 'Amén', onClick: advance, testid: true }, true)}
      </div>
    )
  }

  // Decade (segment 1..5). v2 decade items: padre-nuestro (seq 0),
  // avemaria-1..10 (seq 1..10), gloria (seq 11).
  const seqIdx = screen.sequenceIndex
  const atPadre = seqIdx === 0
  const atGloria = seqIdx >= 11
  const beadsFilled = Math.max(0, Math.min(seqIdx - 1, 10))
  const fraction = beadsFilled / 10
  const remaining = v2RemainingMin(segment, fraction)
  const title = MYSTERY_NAMES[mystery.id].es[misterioNum - 1]
  const cita = CITAS_BIBLICAS[mystery.id]?.[misterioNum] ?? ''
  const meditation = showMeditaciones && !atGloria && !atPadre
    ? meditacionAt(idioma, mystery.id, misterioNum, seqIdx - 1)
    : null
  const nextLabel = misterioNum < 5 ? 'Siguiente misterio' : 'Ir al cierre'

  return (
    <div className="pb-44">
      {headerBand(`Misterio ${misterioNum} de 5`, `Faltan unos ${remaining} min`)}
      <p className="mt-4 text-center text-[16px] font-semibold uppercase tracking-[0.12em] text-[#8a6d2f]">{v2Ordinales[misterioNum - 1]} MISTERIO {v2MysteryAdj}</p>
      <h2 className="mt-1 text-center text-[30px] font-medium leading-tight">{title}</h2>
      {cita ? <p className="mt-1 text-center text-[18px] text-[#9a3b2f]">{cita}</p> : null}
      <img src={v2DecadeImage(misterioNum)} alt={title} className="mt-4 h-[180px] w-full rounded-2xl border border-[var(--rv-border)] object-cover" draggable={false} />
      {meditation ? <p className="text-center italic leading-relaxed" style={{ marginTop: '16px', fontSize: '20px', color: '#1F1B16' }}>{meditation}</p> : null}

      <div className="mt-5 rounded-2xl border border-[var(--rv-border)] bg-white/55 p-5">
        {atPadre ? (
          <>
            <div className="text-[19px] font-medium">Padre nuestro</div>
            <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('padre-nuestro', PADRE_NUESTRO)}</p>
          </>
        ) : atGloria ? (
          <>
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Gloria</div>
            <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('gloria', GLORIA_V2)}</p>
            {fatimaJaculatoria ? (
              <>
                <div className="mt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Oración de Fátima</div>
                <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('fatima', ORACION_FATIMA)}</p>
              </>
            ) : null}
          </>
        ) : (
          <>
            <div className="text-[19px] font-medium">Ave María</div>
            <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('avemaria-1', AVE_MARIA)}</p>
          </>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--rv-border)] bg-white px-4 pb-6 pt-3">
        <div className="mx-auto max-w-xl">
          <div className="mb-3 flex justify-center">
            <div className="relative flex items-center gap-[11px]">
              {/* Hilo que une todas las cuentas por detrás */}
              <div
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
                style={{ height: '1.5px', backgroundColor: '#CDBF9F' }}
              />
              {/* Padre nuestro: cuenta grande a la izquierda */}
              <span className="relative z-10 block" style={beadStyle(atPadre ? 'current' : 'prayed', 22)} />
              {/* 10 Ave Marías a la derecha */}
              {Array.from({ length: 10 }).map((_, i) => {
                const state: 'prayed' | 'current' | 'pending' =
                  i < beadsFilled ? 'prayed'
                    : !atPadre && !atGloria && i === beadsFilled ? 'current'
                      : 'pending'
                return (
                  <span
                    key={i}
                    data-testid={i < beadsFilled ? 'v2-bead-filled' : undefined}
                    className="relative z-10 block"
                    style={beadStyle(state, 15)}
                  />
                )
              })}
            </div>
          </div>
          <button
            type="button"
            onClick={advance}
            data-testid="prayer-advance"
            className="w-full rounded-2xl bg-[#8a6d2f] px-6 py-4 text-[20px] font-semibold text-white hover:bg-[#785d28]"
          >
            {atGloria ? nextLabel : 'Siguiente'}
          </button>
        </div>
      </div>
    </div>
  )
}
