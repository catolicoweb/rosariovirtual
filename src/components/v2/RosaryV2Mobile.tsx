import { motion } from 'framer-motion'
import { useEffect, useRef, type CSSProperties, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { getMysteryOfDay, MYSTERY_LABELS_EN, MYSTERY_NAMES, type Mystery } from '../../data/mystery'
import { PADRE_NUESTRO, AVE_MARIA, GLORIA as GLORIA_V2, ORACION_FATIMA, type Step } from '../../data/prayerSteps'
import { V2_WEEKDAYS, v2MysteryHeading, v2SegmentOf, v2RemainingMin, v2SequencePrayer } from '../../v2shared'
import { CITAS_BIBLICAS, meditacionAt } from '../../data/meditaciones'
import { SIGN_OF_CROSS_EN_PARAGRAPHS } from '../../data/intencionesDelPapa'
import type { Screen } from '../../screen'
import type { PrayerFold } from '../../hooks/useCollapsedPrayers'
import PrayerSection from './PrayerSection'
import FinalRose from '../FinalRose'
import Rose from '../Rose'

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
  prayerFold: PrayerFold
  prayerText: (itemId: string | undefined, originalText: string | undefined) => string
  v2DecadeImage: (num: number) => string
  isFadingOut: boolean
  advance: () => void
  back: () => void
  restart: () => void
  onRose: () => void
  startLitanyFromFinal: () => void
  openPapaIntentions: () => void
}

// ── v2 redesigned mobile flow ───────────────────────────────────────────
// Re-skin of the same step machine: every tap is still advance()/back(), so
// analytics stay in App. Returns null for screens it does
// not own (splash/standalone) so the shared render handles them.
//
// Layout: a fixed, full-height (100dvh) column. The top area scrolls and is the
// only thing that animates between steps; the bottom bar (beads + button) lives
// OUTSIDE the animated/scrolled area, pinned to the bottom with the iPhone safe
// area, so it never moves off-screen during the step transition.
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
  prayerFold,
  prayerText,
  v2DecadeImage,
  isFadingOut,
  advance,
  back,
  restart,
  onRose,
  startLitanyFromFinal,
  openPapaIntentions,
}: RosaryV2MobileProps) {
  const t = (es: string, en: string) => (idioma === 'en' ? en : es)
  const scrollRef = useRef<HTMLDivElement>(null)
  const scrollKey =
    screen.kind === 'step' ? `step-${screen.stepIndex}-${screen.sequenceIndex}` : screen.kind
  // Al pasar de un paso a otro, el scroll del contenido vuelve arriba.
  useEffect(() => {
    scrollRef.current?.scrollTo?.({ top: 0 })
  }, [scrollKey])

  // Banda de encabezado a todo el ancho, pegada al borde superior. Si hay safe
  // area de iPhone, su fondo ocupa también esa zona (padding superior = inset).
  const headerBand = (left: string, right: string) => (
    <div
      className="-mx-5 flex items-center justify-between"
      style={{
        backgroundColor: '#EAE4D5',
        color: '#4A443B',
        fontSize: '15px',
        paddingTop: 'calc(12px + env(safe-area-inset-top))',
        paddingRight: '20px',
        paddingBottom: '12px',
        paddingLeft: '20px',
      }}
    >
      <span>{left}</span>
      <span>{right}</span>
    </div>
  )

  // Estilo de una cuenta todavía no rezada (las rezadas son rosas).
  //   pendiente → blanco con borde · actual → borde rojo + aro
  const beadStyle = (state: 'current' | 'pending', size: number): CSSProperties => ({
    width: size,
    height: size,
    borderRadius: '9999px',
    boxSizing: 'border-box',
    flexShrink: 0,
    ...(state === 'current'
      ? { backgroundColor: '#ffffff', border: '1.5px solid #a3262a', boxShadow: '0 0 0 4px rgba(163,38,42,0.16)' }
      : { backgroundColor: '#ffffff', border: '1px solid #C9B994' }),
  })

  // Contenedor de la barra inferior: fijo al fondo de la columna (no se anima),
  // con la safe area de iPhone.
  const barShell = (inner: ReactNode) => (
    <div
      className="shrink-0 border-t border-[var(--rv-border)] bg-white px-4 pt-4"
      style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom))' }}
    >
      {inner}
    </div>
  )

  const bottomButtons = (primary: { label: string; onClick: () => void; testid?: boolean }, showBack: boolean) => (
    <div className="mx-auto flex max-w-xl items-stretch gap-3">
      {showBack ? (
        <button
          type="button"
          onClick={back}
          className="rounded-2xl border border-[var(--rv-border)] px-7 py-4 text-[18px] text-[var(--rv-ink)] hover:bg-[rgba(26,26,26,0.04)]"
        >
          {t('Atrás', 'Back')}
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
  )

  // Botón "Atrás" cuadrado (56×56) con flecha, mismo borde dorado que el inicio.
  const squareBack = (
    <button
      type="button"
      onClick={back}
      aria-label={t('Atrás', 'Back')}
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--rv-border)] text-[var(--rv-ink)] hover:bg-[rgba(26,26,26,0.04)]"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  )

  // Fila: [Atrás cuadrado] + [botón primario ocupando el resto del ancho].
  const squareBackRow = (primary: { label: string; onClick: () => void; testid?: boolean }) => (
    <div className="mx-auto flex max-w-xl items-stretch gap-3">
      {squareBack}
      <button
        type="button"
        onClick={primary.onClick}
        data-testid={primary.testid ? 'prayer-advance' : undefined}
        className="flex h-14 flex-1 items-center justify-center rounded-2xl bg-[#8a6d2f] px-6 text-[20px] font-semibold text-white hover:bg-[#785d28]"
      >
        {primary.label}
      </button>
    </div>
  )

  const mysteryLabel = t(mystery.label, MYSTERY_LABELS_EN[mystery.id])

  if (screen.kind !== 'step' && screen.kind !== 'done') return null

  let content: ReactNode = null
  let bar: ReactNode = null

  if (screen.kind === 'done') {
    const elapsed = rosaryStartTimeRef.current
      ? Math.max(1, Math.round((Date.now() - rosaryStartTimeRef.current) / 60000))
      : 20
    const tomorrow = getMysteryOfDay(new Date(Date.now() + 86_400_000))
    const tmwDay = V2_WEEKDAYS[idioma][new Date(Date.now() + 86_400_000).getDay()]
    content = (
      <>
        {headerBand(singleDecade ? t('Una decena', 'One decade') : t('Santo Rosario', 'Holy Rosary'), '')}
        <div className="mt-7 flex flex-col items-center text-center">
          <FinalRose label={t('Repetir la lluvia de rosas', 'Replay the shower of roses')} onClick={onRose} />
          <h1 className="mt-3 text-[34px] font-medium">{singleDecade ? t('Rezaste una decena', 'You prayed one decade') : t('Rezaste el Santo Rosario', 'You prayed the Holy Rosary')}</h1>
          <p className="mt-2 text-[18px] text-[var(--rv-ink-muted)]">{mysteryLabel} · {elapsed} {elapsed === 1 ? t('minuto', 'minute') : t('minutos', 'minutes')}</p>
        </div>

        {!singleDecade && (ofrecerLetanias || ofrecerPapa) ? (
          <div className="mx-auto mt-10 max-w-xl">
            <p className="mb-3 text-[17px] text-[var(--rv-ink-muted)]">{t('Si quieres, puedes sumar:', 'If you wish, you can add:')}</p>
            {ofrecerLetanias ? (
              <button type="button" onClick={startLitanyFromFinal} className="mb-3 flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                <span><span className="block text-[20px] font-medium">{t('Letanías de la Virgen', 'Litany of the Virgin Mary')}</span><span className="block text-[15px] text-[var(--rv-ink-muted)]">{t('Unos 5 minutos', 'About 5 minutes')}</span></span>
                <span className="text-[#8a6d2f]">›</span>
              </button>
            ) : null}
            {ofrecerPapa ? (
              <button type="button" onClick={openPapaIntentions} className="flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                <span><span className="block text-[20px] font-medium">{t('Por las intenciones del Papa', 'For the Pope\'s intentions')}</span><span className="block text-[15px] text-[var(--rv-ink-muted)]">{t('Padre nuestro, Ave María y Gloria · para la indulgencia', 'Our Father, Hail Mary and Glory Be · for the indulgence')}</span></span>
                <span className="text-[#8a6d2f]">›</span>
              </button>
            ) : null}
            {v2PapaOpen ? (
              <div className="mt-4 rounded-2xl border border-[var(--rv-border)] bg-white/60 p-5">
                {[['padre-nuestro', t('Padre nuestro', 'Our Father'), prayerText('padre-nuestro', PADRE_NUESTRO)], ['avemaria', t('Ave María', 'Hail Mary'), prayerText('avemaria-1', AVE_MARIA)], ['gloria', t('Gloria', 'Glory Be'), prayerText('gloria', GLORIA_V2)]].map(([id, name, body]) => (
                  <PrayerSection key={id} id={id} title={name} fold={prayerFold} className="mb-4">
                    <p className="whitespace-pre-line text-[17px] leading-relaxed">{body}</p>
                  </PrayerSection>
                ))}
                <button type="button" onClick={() => setV2PapaOpen(false)} className="mt-1 rounded-xl border border-[var(--rv-border)] px-5 py-2.5 text-[16px]">{t('Listo', 'Done')}</button>
              </div>
            ) : null}
          </div>
        ) : null}

        {!singleDecade ? <p className="mt-10 text-center text-[16px] text-[var(--rv-ink-muted)]">{t('Mañana', 'Tomorrow')}, {tmwDay}: {t(tomorrow.label, MYSTERY_LABELS_EN[tomorrow.id])}</p> : null}
      </>
    )
    bar = barShell(bottomButtons({ label: t('Terminar', 'Finish'), onClick: restart }, false))
  } else {
    // screen.kind === 'step'
    const step = activeSteps[screen.stepIndex]
    if (!step) return null
    const segment = v2SegmentOf(step.id)
    const misterioNum = segment >= 1 && segment <= 5 ? segment : 0

    if (segment === 0) {
      // Opening (inicio / credo / intenciones)
      const remaining = v2RemainingMin(0, 0)
      content = (
        <>
          {headerBand(t('Oraciones iniciales', 'Opening prayers'), t(`Faltan unos ${remaining} min`, `About ${remaining} min left`))}
          <div className="mt-5 rounded-3xl border border-[var(--rv-border)] bg-white/55 p-6">
            <div className="mb-4 flex justify-center text-[var(--rv-ink)]">
              <svg width="30" height="42" viewBox="0 0 24 34" fill="none"><path d="M12 2v30M4 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </div>
            {step.kind === 'text' && step.id === 'inicio' ? (
              <div className="flex flex-col gap-5" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                <PrayerSection id="senal-de-la-cruz" title={t('Señal de la Cruz', 'Sign of the Cross')} fold={prayerFold}>
                  <p className="leading-relaxed">{step.paragraphs[0]} {step.paragraphs[1]}</p>
                </PrayerSection>
                <PrayerSection id="invocacion" title={t('Invocación', 'Invocation')} fold={prayerFold}>
                  <p className="whitespace-pre-line leading-relaxed">{step.paragraphs[2]}</p>
                </PrayerSection>
                <PrayerSection id="gloria" title={t('Gloria', 'Glory Be')} fold={prayerFold}>
                  <p className="whitespace-pre-line leading-relaxed">{step.paragraphs[3]}</p>
                </PrayerSection>
              </div>
            ) : step.kind === 'text' ? (
              <PrayerSection id={step.id} title={step.title ?? ''} fold={prayerFold}>
                <div className="flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                  {step.paragraphs.map((p, i) => <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>)}
                </div>
              </PrayerSection>
            ) : (
              <div className="flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                <div className="text-center">
                  <div className="text-[22px] font-medium">{step.sequence.title}</div>
                  {step.sequence.intro ? <div className="mt-1 text-[16px] text-[var(--rv-ink-muted)]">{step.sequence.intro}</div> : null}
                </div>
                <PrayerSection {...v2SequencePrayer(idioma, step.sequence.items[screen.sequenceIndex]?.id)} fold={prayerFold} className="mt-2">
                  <p className="whitespace-pre-line leading-relaxed">
                    {prayerText(step.sequence.items[screen.sequenceIndex]?.id, step.sequence.items[screen.sequenceIndex]?.text)}
                  </p>
                </PrayerSection>
              </div>
            )}
          </div>
        </>
      )
      const nextIsMystery = v2SegmentOf(activeSteps[screen.stepIndex + 1]?.id) !== 0
      const onLastItem = step.kind === 'text' || screen.sequenceIndex >= step.sequence.items.length - 1
      const label = nextIsMystery && onLastItem ? t('Ir al primer misterio', 'Go to the first mystery') : t('Continuar', 'Continue')
      bar = barShell(bottomButtons({ label, onClick: advance, testid: true }, true))
    } else if (segment === 6) {
      // Cierre (la-salve): Salve + final sign of the cross
      content = (
        <>
          {headerBand(t('Cierre', 'Closing'), t('Falta 1 min', '1 min left'))}
          <p className="mt-5 text-center text-[20px] text-[var(--rv-ink-muted)]">{t('Para terminar', 'To finish')}</p>
          <div className="mt-3 rounded-3xl border border-[var(--rv-border)] bg-white/55 p-6">
            <PrayerSection id="salve" title={t('La Salve', 'Hail Holy Queen')} fold={prayerFold}>
              <div className="flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                {(step.kind === 'text' ? step.paragraphs : []).map((p, i) => (
                  <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>
                ))}
                <p className="mt-2 leading-relaxed">{t('En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.', SIGN_OF_CROSS_EN_PARAGRAPHS[1])}</p>
              </div>
            </PrayerSection>
          </div>
        </>
      )
      bar = barShell(squareBackRow({ label: t('Amén', 'Amen'), onClick: advance, testid: true }))
    } else {
      // Decade (segment 1..5): padre-nuestro (seq 0), avemaria-1..10 (seq 1..10), gloria (seq 11).
      const seqIdx = screen.sequenceIndex
      const atPadre = seqIdx === 0
      const atGloria = seqIdx >= 11
      const beadsFilled = Math.max(0, Math.min(seqIdx - 1, 10))
      const fraction = beadsFilled / 10
      const remaining = v2RemainingMin(segment, fraction)
      const title = MYSTERY_NAMES[mystery.id][idioma][misterioNum - 1]
      const cita = CITAS_BIBLICAS[mystery.id]?.[misterioNum] ?? ''
      const meditation = showMeditaciones && !atGloria && !atPadre
        ? meditacionAt(idioma, mystery.id, misterioNum, seqIdx - 1)
        : null
      const nextLabel = misterioNum < 5 ? t('Siguiente misterio', 'Next mystery') : t('Ir al cierre', 'Go to the closing')

      content = (
        <>
          {headerBand(t(`Misterio ${misterioNum} de 5`, `Mystery ${misterioNum} of 5`), t(`Faltan unos ${remaining} min`, `About ${remaining} min left`))}
          <p className="mt-4 text-center text-[16px] font-semibold uppercase tracking-[0.12em] text-[#8a6d2f]">{v2MysteryHeading(idioma, mystery.id, misterioNum)}</p>
          <h2 className="mt-1 text-center text-[30px] font-medium leading-tight">{title}</h2>
          {cita ? <p className="mt-1 text-center text-[18px] text-[#9a3b2f]">{cita}</p> : null}
          <img src={v2DecadeImage(misterioNum)} alt={title} className="mt-4 aspect-[2.2/1] w-full rounded-2xl border border-[var(--rv-border)] object-cover object-center" draggable={false} />
          {meditation ? <p className="text-center italic leading-relaxed" style={{ marginTop: '16px', fontSize: 'calc(var(--rv-prayer-size) * 1.2)', color: '#1F1B16' }}>{meditation}</p> : null}

          <div className="mt-5 rounded-2xl border border-[var(--rv-border)] bg-white/55 p-5">
            {atPadre ? (
              <PrayerSection id="padre-nuestro" title={t('Padre nuestro', 'Our Father')} fold={prayerFold}>
                <p className="whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('padre-nuestro', PADRE_NUESTRO)}</p>
              </PrayerSection>
            ) : atGloria ? (
              <>
                <PrayerSection id="gloria" title={t('Gloria', 'Glory Be')} fold={prayerFold}>
                  <p className="whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('gloria', GLORIA_V2)}</p>
                </PrayerSection>
                {fatimaJaculatoria ? (
                  <PrayerSection id="fatima" title={t('Oración de Fátima', 'Fatima Prayer')} fold={prayerFold} className="mt-4">
                    <p className="whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('fatima', ORACION_FATIMA)}</p>
                  </PrayerSection>
                ) : null}
              </>
            ) : (
              <PrayerSection id="avemaria" title={t('Ave María', 'Hail Mary')} fold={prayerFold}>
                <p className="whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('avemaria-1', AVE_MARIA)}</p>
              </PrayerSection>
            )}
          </div>
        </>
      )

      bar = barShell(
        <div className="mx-auto max-w-xl">
          {/* Rosario de la decena: ocupa el ancho del botón, cuentas con space-between */}
          <div className="relative mb-3 flex h-8 w-full items-center justify-between">
            {/* Hilo que une de la primera a la última cuenta, por detrás */}
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
              style={{ height: '1.5px', backgroundColor: '#CDBF9F' }}
            />
            {/* Padre nuestro: cuenta grande a la izquierda; rezada es una rosa blanca */}
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center">
              {atPadre ? <span className="block" style={beadStyle('current', 22)} /> : <Rose size={32} variant="small" color="white" className="rv-rose-bloom" />}
            </span>
            {/* 10 Ave Marías a la derecha; cada una rezada es una rosa roja */}
            {Array.from({ length: 10 }).map((_, i) => {
              const state: 'prayed' | 'current' | 'pending' =
                i < beadsFilled ? 'prayed'
                  : !atPadre && !atGloria && i === beadsFilled ? 'current'
                    : 'pending'
              return (
                <span
                  key={i}
                  data-testid={i < beadsFilled ? 'v2-bead-filled' : undefined}
                  className="relative z-10 flex h-[25px] w-[25px] shrink-0 items-center justify-center"
                >
                  {state === 'prayed' ? <Rose size={25} variant="small" className="rv-rose-bloom" /> : <span className="block" style={beadStyle(state, 15)} />}
                </span>
              )
            })}
          </div>
          <div className="flex items-stretch gap-3">
            {squareBack}
            <button
              type="button"
              onClick={advance}
              data-testid="prayer-advance"
              className="flex h-14 flex-1 items-center justify-center rounded-2xl bg-[#8a6d2f] px-6 text-[20px] font-semibold text-white hover:bg-[#785d28]"
            >
              {atGloria ? nextLabel : t('Siguiente', 'Next')}
            </button>
          </div>
        </div>,
      )
    }
  }

  return (
    <div
      data-testid="v2-mobile-shell"
      className="fixed inset-0 z-30 flex flex-col bg-[var(--rv-paper)] md:hidden"
      style={{ height: '100dvh' }}
    >
      <div ref={scrollRef} data-testid="v2-mobile-scroll" className="flex-1 overflow-y-auto px-5 pb-6">
        <motion.div
          key={scrollKey}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
          transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
          className="w-full"
        >
          {content}
        </motion.div>
      </div>
      {bar}
    </div>
  )
}
