import type { Step } from '../../data/prayerSteps'
import { PADRE_NUESTRO, AVE_MARIA, GLORIA, ORACION_FATIMA } from '../../data/prayerSteps'
import { MYSTERY_NAMES } from '../../data/mystery'
import { SIGN_OF_CROSS_EN_PARAGRAPHS } from '../../data/intencionesDelPapa'
import { v2SegmentOf, v2RemainingMin, v2MysteryHeading, v2SequencePrayer } from '../../v2shared'
import FinalRose from '../FinalRose'
import cruzPng from '../../assets/cruz.png'
import { RosaryProgress, type BeadState } from '../RosaryProgress'
import type { PrayerFold } from '../../hooks/useCollapsedPrayers'
import PrayerSection from './PrayerSection'

// Maps the v2 progress onto the ornate 55-bead rosary graphic (5 decades ×
// [1 Our Father + 10 Hail Marys]). The Our Father is content in v2, so its bead
// is simply marked done while that decade is active.
function buildV2Rosary(kind: 'step' | 'done', segment: number, sequenceIndex: number) {
  const loop: BeadState[] = Array(55).fill('todo')
  if (kind === 'done' || segment >= 6) {
    // Final screen or the closing (Salve): the five decades are all prayed.
    loop.fill('done')
    return { loop, cross: 'done' as BeadState, tail: ['done', 'done', 'done', 'done'] as BeadState[], medal: 'done' as BeadState }
  }
  const curMys = segment >= 1 && segment <= 5 ? segment : 0
  for (let d = 0; d < 5; d++) {
    const base = d * 11
    const decadeNum = d + 1
    if (curMys > decadeNum) {
      for (let k = 0; k < 11; k++) loop[base + k] = 'done'
    } else if (curMys === decadeNum) {
      // seq 0 = Our Father, 1..10 = Hail Marys, 11 = Gloria.
      loop[base] = sequenceIndex === 0 ? 'active' : 'done'
      for (let j = 1; j <= 10; j++) {
        loop[base + j] = sequenceIndex > j ? 'done' : sequenceIndex === j ? 'active' : 'todo'
      }
    }
  }
  const opened = segment >= 1
  return {
    loop,
    cross: (opened ? 'done' : 'active') as BeadState,
    tail: (opened ? ['done', 'done', 'done', 'done'] : ['todo', 'todo', 'todo', 'todo']) as BeadState[],
    medal: (opened ? 'done' : 'todo') as BeadState,
  }
}

// Desktop v2 — 3 columns (image + nav · prayer · rosary counter). Presentational: all
// state lives in App; the right-column rosary fills one bead per Hail Mary and
// the spacebar (handled in App) advances. Rendered only on md+ screens.

type Props = {
  kind: 'step' | 'done'
  stepIndex: number
  sequenceIndex: number
  activeSteps: Step[]
  idioma: 'es' | 'en'
  mysteryId: string
  mysteryLabel: string
  mysteryImages: string[] // una por misterio, en orden
  cita: string
  meditation: string | null
  elapsed: number
  showMeditaciones: boolean
  fatimaJaculatoria: boolean
  ofrecerLetanias: boolean
  ofrecerPapa: boolean
  singleDecade: boolean
  prayerFold: PrayerFold
  prayerText: (id: string | undefined, text: string | undefined) => string
  onAdvance: () => void
  onBack: () => void
  onGoToStepId: (id: string) => void
  onRestart: () => void
  onRose: () => void
  onStartLitany: () => void
  onOpenPapa: () => void
  papaOpen: boolean
  onClosePapa: () => void
  tomorrowLabel: string
  tomorrowDay: string
  onMenu: () => void
}

const ROMANOS = ['I', 'II', 'III', 'IV', 'V']

function stepIdForSegment(activeSteps: Step[], segment: number): string | undefined {
  if (segment === 0) return activeSteps[0]?.id
  const byId = ['', 'primer-misterio', 'segundo-misterio', 'tercer-misterio', 'cuarto-misterio', 'quinto-misterio', 'la-salve'][segment]
  return activeSteps.find((s) => s.id === byId)?.id
}

export default function RosaryV2Desktop(props: Props) {
  const { activeSteps, idioma, mysteryLabel, kind, stepIndex, sequenceIndex } = props
  const mysteryId = props.mysteryId as keyof typeof MYSTERY_NAMES
  const t = (es: string, en: string) => (idioma === 'en' ? en : es)
  const step = activeSteps[stepIndex]
  const segment = kind === 'done' ? 7 : v2SegmentOf(step?.id)
  const misterioNum = segment >= 1 && segment <= 5 ? segment : 0

  const rosary = buildV2Rosary(kind, segment, sequenceIndex)

  const header = (() => {
    if (kind === 'done') return ''
    if (segment === 0) return t(`Oraciones iniciales · faltan unos ${v2RemainingMin(0, 0)} min`, `Opening prayers · about ${v2RemainingMin(0, 0)} min left`)
    if (segment === 6) return t('Cierre · falta 1 min', 'Closing · 1 min left')
    const fraction = Math.min(sequenceIndex, 10) / 10
    const min = v2RemainingMin(segment, fraction)
    return t(`Misterio ${misterioNum} de 5 · faltan unos ${min} min`, `Mystery ${misterioNum} of 5 · about ${min} min left`)
  })()

  const rightColumn = (
    <div className="flex h-full items-center justify-center px-4 py-3">
      <RosaryProgress
        loop={rosary.loop}
        medal={rosary.medal}
        tail={rosary.tail}
        cross={rosary.cross}
        roses
        onAdvance={props.onAdvance}
        onBack={props.onBack}
        centerEyebrow={mysteryLabel}
        centerLabel={misterioNum > 0 ? MYSTERY_NAMES[mysteryId][idioma][misterioNum - 1] : undefined}
      />
    </div>
  )

  const image = misterioNum > 0 ? props.mysteryImages[misterioNum - 1] : cruzPng
  const sections = [
    { segment: 0, num: null, label: t('Oraciones iniciales', 'Opening prayers') },
    ...MYSTERY_NAMES[mysteryId][idioma].map((label, i) => ({ segment: i + 1, num: ROMANOS[i], label })),
    { segment: 6, num: null, label: t('Salve y cierre', 'Closing') },
  ]

  const leftColumn = (
    <div className="flex w-[30vw] max-w-[480px] flex-shrink-0 flex-col overflow-y-auto border-r border-[var(--rv-border)]">
      <div className="flex-shrink-0 p-6 pb-2 xl:p-8 xl:pb-3">
        {misterioNum > 0 ? (
          <img src={image} alt="" draggable={false} className="max-h-[38vh] w-full rounded border border-[var(--rv-border)] object-cover object-top" />
        ) : (
          <img src={image} alt="" draggable={false} className="mx-auto h-[30vh] w-auto max-w-full object-contain" />
        )}
      </div>
      <nav className="px-6 pb-6 xl:px-8">
        {sections.map((n) => {
          const target = stepIdForSegment(activeSteps, n.segment)
          if (!target) return null // "Rezar 1 decena" tiene un solo misterio
          const current = n.segment === segment
          return (
            <button
              key={n.segment}
              type="button"
              onClick={() => props.onGoToStepId(target)}
              aria-current={current ? 'step' : undefined}
              className={'flex w-full items-start gap-3 border-l-2 py-2.5 pl-3 text-left text-[18px] leading-snug hover:text-[var(--rv-ink)] ' + (current ? 'border-[#b2985f] font-semibold text-[var(--rv-ink)]' : 'border-transparent text-[var(--rv-ink-muted)]')}
            >
              <span className="w-6 flex-shrink-0 pt-0.5 text-[13px] font-normal text-[#8a6d2f]">{n.num}</span>
              <span>
                {n.label}
                {n.segment < segment ? <span className="ml-1.5 text-[#8a6d2f]" aria-hidden="true">✓</span> : null}
              </span>
            </button>
          )
        })}
      </nav>
    </div>
  )

  // Center content
  let center
  if (kind === 'done') {
    center = (
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <FinalRose label={t('Repetir la lluvia de rosas', 'Replay the shower of roses')} onClick={props.onRose} />
        <h1 className="mt-3 text-[36px] font-medium">{props.singleDecade ? t('Rezaste una decena', 'You prayed one decade') : t('Rezaste el Santo Rosario', 'You prayed the Holy Rosary')}</h1>
        <p className="mt-2 text-[18px] text-[var(--rv-ink-muted)]">{mysteryLabel} · {props.elapsed} {props.elapsed === 1 ? t('minuto', 'minute') : t('minutos', 'minutes')}</p>
        {!props.singleDecade && (props.ofrecerLetanias || props.ofrecerPapa) ? (
          <div className="mt-8 w-full">
            <p className="mb-3 text-left text-[16px] text-[var(--rv-ink-muted)]">{t('Si quieres, puedes sumar:', 'If you wish, you can add:')}</p>
            {props.ofrecerLetanias ? (
              <button type="button" onClick={props.onStartLitany} className="mb-3 flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                <span className="text-[19px] font-medium">{t('Letanías de la Virgen', 'Litany of the Virgin Mary')}</span><span className="text-[#8a6d2f]">›</span>
              </button>
            ) : null}
            {props.ofrecerPapa ? (
              <button type="button" onClick={props.onOpenPapa} className="flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                <span className="text-[19px] font-medium">{t('Por las intenciones del Papa', 'For the Pope\'s intentions')}</span><span className="text-[#8a6d2f]">›</span>
              </button>
            ) : null}
            {props.papaOpen ? (
              <div className="mt-4 rounded-2xl border border-[var(--rv-border)] bg-white/60 p-5 text-left">
                {[['padre-nuestro', t('Padre nuestro', 'Our Father'), props.prayerText('padre-nuestro', PADRE_NUESTRO)], ['avemaria', t('Ave María', 'Hail Mary'), props.prayerText('avemaria-1', AVE_MARIA)], ['gloria', t('Gloria', 'Glory Be'), props.prayerText('gloria', GLORIA)]].map(([id, name, body]) => (
                  <PrayerSection key={id} id={id} title={name} fold={props.prayerFold} className="mb-3">
                    <p className="whitespace-pre-line text-[17px] leading-relaxed">{body}</p>
                  </PrayerSection>
                ))}
                <button type="button" onClick={props.onClosePapa} className="rounded-xl border border-[var(--rv-border)] px-5 py-2 text-[16px]">{t('Listo', 'Done')}</button>
              </div>
            ) : null}
          </div>
        ) : null}
        {!props.singleDecade ? <p className="mt-8 text-[15px] text-[var(--rv-ink-muted)]">{t('Mañana', 'Tomorrow')}, {props.tomorrowDay}: {props.tomorrowLabel}</p> : null}
        <button type="button" onClick={props.onRestart} className="mt-8 rounded-2xl bg-[#8a6d2f] px-10 py-3.5 text-[18px] font-semibold text-white hover:bg-[#785d28]">{t('Terminar', 'Finish')}</button>
      </div>
    )
  } else if (segment === 0) {
    center = (
      <div className="mx-auto w-full max-w-2xl">
        {step?.kind === 'text' && step.id === 'inicio' ? (
          <div className="flex flex-col gap-5 text-[20px]">
            <PrayerSection id="senal-de-la-cruz" title={t('Señal de la Cruz', 'Sign of the Cross')} fold={props.prayerFold}>
              <p className="leading-relaxed">{step.paragraphs[0]} {step.paragraphs[1]}</p>
            </PrayerSection>
            <PrayerSection id="invocacion" title={t('Invocación', 'Invocation')} fold={props.prayerFold}>
              <p className="whitespace-pre-line leading-relaxed">{step.paragraphs[2]}</p>
            </PrayerSection>
            <PrayerSection id="gloria" title={t('Gloria', 'Glory Be')} fold={props.prayerFold}>
              <p className="whitespace-pre-line leading-relaxed">{step.paragraphs[3]}</p>
            </PrayerSection>
          </div>
        ) : step?.kind === 'text' ? (
          <PrayerSection id={step.id} title={step.title ?? ''} fold={props.prayerFold}>
            <div className="flex flex-col gap-3 text-[20px]">
              {step.paragraphs.map((p, i) => <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>)}
            </div>
          </PrayerSection>
        ) : step?.kind === 'sequence' ? (
          <div className="flex flex-col gap-3 text-[20px]">
            <div className="text-[24px] font-medium">{step.sequence.title}</div>
            {step.sequence.intro ? <div className="text-[16px] text-[var(--rv-ink-muted)]">{step.sequence.intro}</div> : null}
            <PrayerSection {...v2SequencePrayer(idioma, step.sequence.items[sequenceIndex]?.id)} fold={props.prayerFold} className="mt-2">
              <p className="whitespace-pre-line leading-relaxed">{props.prayerText(step.sequence.items[sequenceIndex]?.id, step.sequence.items[sequenceIndex]?.text)}</p>
            </PrayerSection>
          </div>
        ) : null}
      </div>
    )
  } else if (segment === 6) {
    center = (
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-center text-[20px] text-[var(--rv-ink-muted)]">{t('Para terminar', 'To finish')}</p>
        <div className="mt-3 rounded-2xl border border-[var(--rv-border)] bg-white/55 p-5">
          <PrayerSection id="salve" title={t('La Salve', 'Hail Holy Queen')} fold={props.prayerFold}>
            <div className="flex flex-col gap-3 text-[20px]">
              {(step?.kind === 'text' ? step.paragraphs : []).map((p, i) => <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>)}
              <p className="mt-2 leading-relaxed">{t('En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.', SIGN_OF_CROSS_EN_PARAGRAPHS[1])}</p>
            </div>
          </PrayerSection>
        </div>
      </div>
    )
  } else {
    // Decade: seq 0 = Our Father, 1..10 = Hail Marys, 11 = Gloria.
    const seqIdx = sequenceIndex
    const atPadre = seqIdx === 0
    const atGloria = seqIdx >= 11
    const title = MYSTERY_NAMES[mysteryId][idioma][misterioNum - 1] ?? ''
    center = (
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-[15px] font-semibold uppercase tracking-[0.12em] text-[#8a6d2f]">{v2MysteryHeading(idioma, mysteryId, misterioNum)}</p>
        <h2 className="mt-1 text-[38px] font-medium leading-tight">{title}</h2>
        {props.cita ? <p className="mt-1 text-[18px] text-[#9a3b2f]">{props.cita}</p> : null}
        {props.meditation && props.showMeditaciones && !atPadre && !atGloria ? <p className="mt-4 text-[26px] font-medium italic leading-snug text-[var(--rv-ink)]">{props.meditation}</p> : null}
        <div className="mt-5 rounded-2xl border border-[var(--rv-border)] bg-white/55 p-5">
          {atPadre ? (
            <PrayerSection id="padre-nuestro" title={t('Padre nuestro', 'Our Father')} fold={props.prayerFold}>
              <p className="whitespace-pre-line text-[20px] leading-relaxed">{props.prayerText('padre-nuestro', PADRE_NUESTRO)}</p>
            </PrayerSection>
          ) : atGloria ? (
            <>
              <PrayerSection id="gloria" title={t('Gloria', 'Glory Be')} fold={props.prayerFold}>
                <p className="whitespace-pre-line text-[20px] leading-relaxed">{props.prayerText('gloria', GLORIA)}</p>
              </PrayerSection>
              {props.fatimaJaculatoria ? (
                <PrayerSection id="fatima" title={t('Oración de Fátima', 'Fatima Prayer')} fold={props.prayerFold} className="mt-4">
                  <p className="whitespace-pre-line text-[20px] leading-relaxed">{props.prayerText('fatima', ORACION_FATIMA)}</p>
                </PrayerSection>
              ) : null}
            </>
          ) : (
            <PrayerSection id="avemaria" title={t('Ave María', 'Hail Mary')} fold={props.prayerFold}>
              <p className="whitespace-pre-line text-[20px] leading-relaxed">{props.prayerText('avemaria-1', AVE_MARIA)}</p>
            </PrayerSection>
          )}
        </div>
      </div>
    )
  }

  const openingLabel = (() => {
    const nextIsMystery = v2SegmentOf(activeSteps[stepIndex + 1]?.id) >= 1
    const onLastItem = step?.kind !== 'sequence' || sequenceIndex >= step.sequence.items.length - 1
    return nextIsMystery && onLastItem ? t('Ir al primer misterio', 'Go to the first mystery') : t('Continuar', 'Continue')
  })()
  const nextLabel =
    kind === 'done' ? ''
      : segment === 0 ? openingLabel
        : segment === 6 ? t('Amén', 'Amen')
          : sequenceIndex >= 11 ? (misterioNum < 5 ? t('Siguiente misterio', 'Next mystery') : t('Ir al cierre', 'Go to the closing'))
            : t('Siguiente', 'Next')

  return (
    <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">
      {/* Top bar */}
      <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
        <div className="flex items-center gap-3 text-[20px]">
          <span className="font-semibold text-[#b2985f]">Rosario Virtual</span>
          <span className="text-[var(--rv-border)]" aria-hidden="true">|</span>
          <span className="text-[var(--rv-ink-muted)]">{mysteryLabel}</span>
        </div>
        <div className="flex items-center gap-6 text-[16px] text-[var(--rv-ink-muted)]">
          {header}
          <button
            type="button"
            onClick={props.onMenu}
            className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] text-[var(--rv-ink)] hover:bg-[rgba(26,26,26,0.05)]"
          >
            {t('Menú', 'Menu')}
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {leftColumn}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex min-h-0 flex-1 overflow-y-auto px-8 py-8 xl:px-12"><div className="m-auto w-full">{center}</div></div>
          {kind !== 'done' ? (
            <div className="flex flex-shrink-0 items-center gap-4 border-t border-[var(--rv-border)] px-8 py-4 xl:px-12">
              <button type="button" onClick={props.onBack} className="whitespace-nowrap border border-[var(--rv-border)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]">← {t('Atrás', 'Back')}</button>
              <button type="button" onClick={props.onAdvance} className="whitespace-nowrap border border-[#8a6d2f] bg-[#8a6d2f] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] text-white hover:bg-[#785d28]">{nextLabel} →</button>
              <span className="hidden text-[13px] text-[var(--rv-ink-muted)] lg:inline">{t('o barra espaciadora', 'or press space')}</span>
            </div>
          ) : null}
        </div>
        <div className="w-[26vw] max-w-[480px] flex-shrink-0 border-l border-[var(--rv-border)]">{rightColumn}</div>
      </div>
    </div>
  )
}
