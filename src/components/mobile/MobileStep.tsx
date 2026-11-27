import type { ReactNode, Dispatch, SetStateAction } from 'react'
import PrayerCard from '../PrayerCard'
import CrossIcon from '../CrossIcon'
import { type Mystery } from '../../data/mystery'
import type { Step } from '../../data/prayerSteps'
import type { Screen } from '../../screen'
import { letaniasVirgenEn } from '../../data/letaniasVirgenEn'
import {
  SIGNUM_CRUCIS_PARAGRAPHS, SIGN_OF_CROSS_EN_PARAGRAPHS, CREDO_LATIN_PARAGRAPHS, APOSTLES_CREED_EN_PARAGRAPHS,
  AVE_MARIA_TEXT, AVE_MARIA_LATIN_TEXT, HAIL_MARY_EN_TEXT,
} from '../../data/intencionesDelPapa'
import {
  CITAS_BIBLICAS,
  PRIMER_MISTERIO_MEDITACIONES, SEGUNDO_MISTERIO_MEDITACIONES, TERCER_MISTERIO_MEDITACIONES, CUARTO_MISTERIO_MEDITACIONES, QUINTO_MISTERIO_MEDITACIONES,
  DOLOROSO_1_MEDITACIONES, DOLOROSO_2_MEDITACIONES, DOLOROSO_3_MEDITACIONES, DOLOROSO_4_MEDITACIONES, DOLOROSO_5_MEDITACIONES,
  GOZOSO_1_MEDITACIONES, GOZOSO_2_MEDITACIONES, GOZOSO_3_MEDITACIONES, GOZOSO_4_MEDITACIONES, GOZOSO_5_MEDITACIONES,
  LUMINOSO_1_MEDITACIONES, LUMINOSO_2_MEDITACIONES, LUMINOSO_3_MEDITACIONES, LUMINOSO_4_MEDITACIONES, LUMINOSO_5_MEDITACIONES,
} from '../../data/meditaciones'
import {
  GLORIOUS_1_EN_MEDITACIONES, GLORIOUS_2_EN_MEDITACIONES, GLORIOUS_3_EN_MEDITACIONES, GLORIOUS_4_EN_MEDITACIONES, GLORIOUS_5_EN_MEDITACIONES,
  SORROWFUL_1_EN_MEDITACIONES, SORROWFUL_2_EN_MEDITACIONES, SORROWFUL_3_EN_MEDITACIONES, SORROWFUL_4_EN_MEDITACIONES, SORROWFUL_5_EN_MEDITACIONES,
  JOYFUL_1_EN_MEDITACIONES, JOYFUL_2_EN_MEDITACIONES, JOYFUL_3_EN_MEDITACIONES, JOYFUL_4_EN_MEDITACIONES, JOYFUL_5_EN_MEDITACIONES,
  LUMINOUS_1_EN_MEDITACIONES, LUMINOUS_2_EN_MEDITACIONES, LUMINOUS_3_EN_MEDITACIONES, LUMINOUS_4_EN_MEDITACIONES, LUMINOUS_5_EN_MEDITACIONES,
} from '../../data/meditacionesEn'
import banderaVaticanoJpg from '../../assets/bandera-vaticano.jpg'
import misteriosGloriososJpg from '../../assets/misterios-gloriosos.jpg'
import oracionHuertoJpg from '../../assets/oracion-huerto.jpg'
import flagelacionJpg from '../../assets/flagelacion.jpg'
import coronacionJpg from '../../assets/coronacion.jpg'
import cruzACuestasJpg from '../../assets/cruz-a-cuestas.jpg'
import crucifixionJpg from '../../assets/crucifixion.jpg'
import resurreccionJpg from '../../assets/Resurrecion.jpg'
import ascencionJpg from '../../assets/ascencion.jpg'
import pentecostesJpg from '../../assets/pentecostes.jpg'
import asuncionVirgenJpg from '../../assets/asuncion-virgen.jpg'
import coronacionVirgenJpg from '../../assets/coronacion-virgen.jpg'
import bautismoJpg from '../../assets/bautismo.jpg'
import bodasDeCanaJpg from '../../assets/bodas-de-cana.jpg'
import reinoDiosJpg from '../../assets/reino-Dios.jpg'
import transfiguracionJpg from '../../assets/transfiguracion.jpg'
import eucaristiaJpg from '../../assets/Eucaristia.jpg'
import anunciacionJpg from '../../assets/anunciacion.jpg'
import visitaJpg from '../../assets/visita.jpg'
import nacimientoJpg from '../../assets/Nacimiento.jpg'
import presentacionTemploJpg from '../../assets/presentacion-templo.jpg'
import perdidoHalladoTemploJpg from '../../assets/perdido-hallado-templo.jpg'

type MobileStepProps = {
  screen: Extract<Screen, { kind: 'step' }>
  activeSteps: Step[]
  idioma: 'es' | 'en'
  latinPrayers: boolean
  mystery: Mystery
  showMeditaciones: boolean
  showPrayerExpanded: boolean
  setShowPrayerExpanded: Dispatch<SetStateAction<boolean>>
  advance: () => void
  goToStepId: (id: string) => void
  prayerText: (itemId: string | undefined, originalText: string | undefined) => string
  inCardHamburger: ReactNode
}

// Vista de paso del Rosario en mobile (v1): oraciones iniciales, decenas y cierre.
export default function MobileStep({
  screen,
  activeSteps,
  idioma,
  latinPrayers,
  mystery,
  showMeditaciones,
  showPrayerExpanded,
  setShowPrayerExpanded,
  advance,
  goToStepId,
  prayerText,
  inCardHamburger,
}: MobileStepProps) {
  return (
    <>
      {(() => {
        const step = activeSteps[screen.stepIndex]
        if (!step) return null

        if (step.kind === 'text') {
          const showCrossGlow = step.id === 'credo'
          const crossSize =
            step.id === 'inicio' ||
            step.id === 'credo' ||
            step.id === 'la-salve' ||
            step.id === 'cierre-final'
              ? 'large'
              : 'small'
          const crossMark =
            step.id === 'inicio' ||
            step.id === 'credo' ||
            step.id === 'la-salve' ||
            step.id === 'cierre-final' ? (
              <CrossIcon glow={showCrossGlow} size={crossSize} />
            ) : undefined

          const isAntesDeFinalizar = step.id === 'antes-de-finalizar'
          const isLetanias = step.id === 'letanias'
          const isCierreFinal = step.id === 'cierre-final'

          return (
            <>
              <PrayerCard
                title={
                  step.id === 'credo' && latinPrayers ? 'Credo'
                  : step.id === 'credo' && idioma === 'en' ? "Apostles' Creed"
                  : step.id === 'la-salve' && idioma === 'en' ? 'Hail Holy Queen'
                  : step.title
                }
                mark={crossMark}
                onAdvance={isAntesDeFinalizar || isLetanias || isCierreFinal ? undefined : advance}
              menuSlot={inCardHamburger}
              >
              {isAntesDeFinalizar ? (
                <>
                  <button
                    type="button"
                    className="mt-2 flex w-full items-center justify-between rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3 text-left"
                    onClick={(e) => {
                      e.stopPropagation()
                      goToStepId('letanias')
                    }}
                  >
                    <span className="text-[0.98rem] text-[rgba(26,26,26,0.78)]">
                      {idioma === 'en' ? 'Litany of the Virgin Mary' : 'Letanias a Virgen Maria'}
                    </span>
                    <span className="text-[rgba(26,26,26,0.38)]" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M9 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="mt-3 flex w-full items-center justify-between rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3 text-left"
                    onClick={(e) => {
                      e.stopPropagation()
                      goToStepId('cierre-final')
                    }}
                  >
                    <span className="text-[0.98rem] text-[rgba(26,26,26,0.78)]">
                      {idioma === 'en' ? 'Skip and Finish' : 'Saltear y Finalizar'}
                    </span>
                    <span className="text-[rgba(26,26,26,0.38)]" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M9 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </>
              ) : (
                (latinPrayers && step.id === 'inicio' ? SIGNUM_CRUCIS_PARAGRAPHS
                  : idioma === 'en' && step.id === 'inicio' ? SIGN_OF_CROSS_EN_PARAGRAPHS
                  : latinPrayers && step.id === 'credo' ? CREDO_LATIN_PARAGRAPHS
                  : idioma === 'en' && step.id === 'credo' ? APOSTLES_CREED_EN_PARAGRAPHS
                  : step.paragraphs
                ).map((p: string) => (
                  <p
                    key={p}
                    className={
                      p === 'Jesús dice: recen así...'
                        ? 'text-center text-[1.02rem] text-[var(--rv-rubric)]'
                        : 'whitespace-pre-line [font-size:var(--rv-prayer-size)]'
                    }
                  >
                    {p}
                  </p>
                ))
              )}
              </PrayerCard>
            </>
          )
        }

        const item = step.sequence.items[screen.sequenceIndex]
        const rubricLine = (() => {
          if (step.id === 'intenciones-del-papa') {
            if (item?.id === 'avemaria-1') return '1/3'
            if (item?.id === 'avemaria-2') return '2/3'
            if (item?.id === 'avemaria-3') return '3/3'
            return null
          }
          if (step.id === 'letanias') {
            return `${screen.sequenceIndex + 1}/${step.sequence.items.length}`
          }
          if (step.id.includes('misterio')) {
            if (item?.id === 'padre-nuestro') return idioma === 'en' ? 'Jesus says: pray thus...' : step.sequence.intro
            return null
          }
          return step.sequence.intro
        })()

        const isIntencionesDelPapa = step.id === 'intenciones-del-papa'
        const isLetanias = step.id === 'letanias'
        const isMisterio = step.id.includes('misterio')
        const isAveMariaMisterio = isMisterio && !!item?.id?.startsWith('avemaria-')
        const isPadreNuestroMisterio = isMisterio && item?.id === 'padre-nuestro'

        const isAveMariaExpandable =
          isAveMariaMisterio ||
          (isIntencionesDelPapa && !!item?.id?.startsWith('avemaria-'))
        const isPadreNuestroExpandable =
          isPadreNuestroMisterio ||
          (isIntencionesDelPapa && item?.id === 'padre-nuestro')

        const mysteryHeader = (() => {
          if (!isMisterio) return null
          const titlesEs = {
            gloriosos: {
              1: 'Resurrección de Jesús',
              2: 'Ascensión del Señor',
              3: 'Pentecostés',
              4: 'La Asunción de María al Cielo',
              5: 'La Coronación de María en el Cielo',
            },
            dolorosos: {
              1: 'La Oración de Jesús en el Huerto',
              2: 'La Flagelación del Señor',
              3: 'La Coronación de Espinas',
              4: 'Jesús con la Cruz a Cuestas',
              5: 'La Crucifixión y Muerte del Señor',
            },
            gozosos: {
              1: 'La Anunciación del Ángel a María',
              2: 'La Visitación de María a su Prima Isabel',
              3: 'El Nacimiento del Hijo de Dios',
              4: 'La Presentación de Jesús en el Templo',
              5: 'El Niño Jesús Perdido y Hallado en el Templo',
            },
            luminosos: {
              1: 'El Bautismo de Jesús en el Jordán',
              2: 'Las Bodas de Caná',
              3: 'El Anuncio del Reino de Dios',
              4: 'La Transfiguración del Señor',
              5: 'La Institución de la Eucaristía',
            },
          }
          const titlesEn = {
            gloriosos: {
              1: 'The Resurrection of Jesus',
              2: 'The Ascension of the Lord',
              3: 'Pentecost',
              4: 'The Assumption of Mary into Heaven',
              5: 'The Coronation of Mary in Heaven',
            },
            dolorosos: {
              1: 'The Agony in the Garden',
              2: 'The Scourging at the Pillar',
              3: 'The Crowning with Thorns',
              4: 'Jesus Carries His Cross',
              5: 'The Crucifixion and Death of the Lord',
            },
            gozosos: {
              1: 'The Annunciation of the Angel to Mary',
              2: 'The Visitation of Mary to her Cousin Elizabeth',
              3: 'The Birth of the Son of God',
              4: 'The Presentation of Jesus in the Temple',
              5: 'The Finding of Jesus in the Temple',
            },
            luminosos: {
              1: 'The Baptism of Jesus in the Jordan',
              2: 'The Wedding at Cana',
              3: 'The Proclamation of the Kingdom of God',
              4: 'The Transfiguration of the Lord',
              5: 'The Institution of the Eucharist',
            },
          }
          const titles = idioma === 'en' ? titlesEn : titlesEs
          const images: Record<string, Record<number, string>> = {
            gloriosos: {
              1: resurreccionJpg,
              2: ascencionJpg,
              3: pentecostesJpg,
              4: asuncionVirgenJpg,
              5: coronacionVirgenJpg,
            },
            dolorosos: {
              1: oracionHuertoJpg,
              2: flagelacionJpg,
              3: coronacionJpg,
              4: cruzACuestasJpg,
              5: crucifixionJpg,
            },
            gozosos: {
              1: anunciacionJpg,
              2: visitaJpg,
              3: nacimientoJpg,
              4: presentacionTemploJpg,
              5: perdidoHalladoTemploJpg,
            },
            luminosos: {
              1: bautismoJpg,
              2: bodasDeCanaJpg,
              3: reinoDiosJpg,
              4: transfiguracionJpg,
              5: eucaristiaJpg,
            },
          }
          const mysteryNum = step.id === 'primer-misterio' ? 1
            : step.id === 'segundo-misterio' ? 2
            : step.id === 'tercer-misterio' ? 3
            : step.id === 'cuarto-misterio' ? 4
            : step.id === 'quinto-misterio' ? 5 : 0
          if (mysteryNum === 0) return null
          const labelsEs = ['', 'Primer Misterio', 'Segundo Misterio', 'Tercer Misterio', 'Cuarto Misterio', 'Quinto Misterio']
          const labelsEn = ['', 'First Mystery', 'Second Mystery', 'Third Mystery', 'Fourth Mystery', 'Fifth Mystery']
          const labels = idioma === 'en' ? labelsEn : labelsEs
          return {
            label: labels[mysteryNum],
            title: titles[mystery.id]?.[mysteryNum as 1|2|3|4|5] ?? '',
            imgSrc: images[mystery.id]?.[mysteryNum] ?? misteriosGloriososJpg,
            cita: CITAS_BIBLICAS[mystery.id]?.[mysteryNum] ?? '',
          }
        })()

        const meditationText = (() => {
          if (!isAveMariaMisterio) return null
          const match = item?.id?.match(/avemaria-(\d+)/)
          const idx = match?.[1] ? Number(match[1]) : NaN
          if (!Number.isFinite(idx) || idx < 1) return null
          const meditacionesEs: Record<string, Record<number, string[]>> = {
            gloriosos: {
              1: PRIMER_MISTERIO_MEDITACIONES,
              2: SEGUNDO_MISTERIO_MEDITACIONES,
              3: TERCER_MISTERIO_MEDITACIONES,
              4: CUARTO_MISTERIO_MEDITACIONES,
              5: QUINTO_MISTERIO_MEDITACIONES,
            },
            dolorosos: {
              1: DOLOROSO_1_MEDITACIONES,
              2: DOLOROSO_2_MEDITACIONES,
              3: DOLOROSO_3_MEDITACIONES,
              4: DOLOROSO_4_MEDITACIONES,
              5: DOLOROSO_5_MEDITACIONES,
            },
            gozosos: {
              1: GOZOSO_1_MEDITACIONES,
              2: GOZOSO_2_MEDITACIONES,
              3: GOZOSO_3_MEDITACIONES,
              4: GOZOSO_4_MEDITACIONES,
              5: GOZOSO_5_MEDITACIONES,
            },
            luminosos: {
              1: LUMINOSO_1_MEDITACIONES,
              2: LUMINOSO_2_MEDITACIONES,
              3: LUMINOSO_3_MEDITACIONES,
              4: LUMINOSO_4_MEDITACIONES,
              5: LUMINOSO_5_MEDITACIONES,
            },
          }
          const meditacionesEn: Record<string, Record<number, string[]>> = {
            gloriosos: {
              1: GLORIOUS_1_EN_MEDITACIONES,
              2: GLORIOUS_2_EN_MEDITACIONES,
              3: GLORIOUS_3_EN_MEDITACIONES,
              4: GLORIOUS_4_EN_MEDITACIONES,
              5: GLORIOUS_5_EN_MEDITACIONES,
            },
            dolorosos: {
              1: SORROWFUL_1_EN_MEDITACIONES,
              2: SORROWFUL_2_EN_MEDITACIONES,
              3: SORROWFUL_3_EN_MEDITACIONES,
              4: SORROWFUL_4_EN_MEDITACIONES,
              5: SORROWFUL_5_EN_MEDITACIONES,
            },
            gozosos: {
              1: JOYFUL_1_EN_MEDITACIONES,
              2: JOYFUL_2_EN_MEDITACIONES,
              3: JOYFUL_3_EN_MEDITACIONES,
              4: JOYFUL_4_EN_MEDITACIONES,
              5: JOYFUL_5_EN_MEDITACIONES,
            },
            luminosos: {
              1: LUMINOUS_1_EN_MEDITACIONES,
              2: LUMINOUS_2_EN_MEDITACIONES,
              3: LUMINOUS_3_EN_MEDITACIONES,
              4: LUMINOUS_4_EN_MEDITACIONES,
              5: LUMINOUS_5_EN_MEDITACIONES,
            },
          }
          const meditaciones = idioma === 'en' ? meditacionesEn : meditacionesEs
          const mysteryNum = step.id === 'primer-misterio' ? 1
            : step.id === 'segundo-misterio' ? 2
            : step.id === 'tercer-misterio' ? 3
            : step.id === 'cuarto-misterio' ? 4
            : step.id === 'quinto-misterio' ? 5 : 0
          if (mysteryNum === 0) return null
          const arr = meditaciones[mystery.id]?.[mysteryNum]
          if (!arr || idx > arr.length) return null
          return arr[idx - 1]
        })()
        return (
          <>
            <PrayerCard
              title={isMisterio ? undefined
                : step.id === 'letanias' && idioma === 'en' ? letaniasVirgenEn.title
                : step.id === 'intenciones-del-papa' && idioma === 'en' ? "Pope's Intentions"
                : step.sequence.title}
              onAdvance={advance}
            menuSlot={inCardHamburger}
            >
              {mysteryHeader ? (
                <div className="text-center">
                  <div className="text-xl font-medium tracking-wide text-[#b2985f]">
                    {mysteryHeader.label}
                  </div>
                  <div className="mt-1 text-3xl font-medium tracking-wide text-[var(--rv-ink)]">
                    {mysteryHeader.title}
                  </div>
                  {mysteryHeader.cita ? (
                    <div className="mt-1 text-[var(--rv-rubric)]">
                      {mysteryHeader.cita}
                    </div>
                  ) : null}
                  <div className="mt-4 flex justify-center">
                    <img
                      src={mysteryHeader.imgSrc}
                      alt=""
                      className="h-auto max-h-80 w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                      draggable={false}
                    />
                  </div>
                </div>
              ) : null}

              {isIntencionesDelPapa ? (
                <div className="mt-1 flex justify-center">
                  <img
                    src={banderaVaticanoJpg}
                    alt=""
                    className="h-auto max-h-80 w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                    draggable={false}
                  />
                </div>
              ) : null}

              {rubricLine ? (
                <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">
                  {rubricLine}
                </p>
              ) : null}

              {isAveMariaExpandable ? (
                <>
                  {isAveMariaMisterio && meditationText && showMeditaciones ? (
                    <p className="text-left text-[28px] italic whitespace-pre-line">
                      {meditationText}
                    </p>
                  ) : null}
                  <div
                    className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowPrayerExpanded((v) => !v)
                    }}
                  >
                    <div className="flex w-full items-center justify-between text-left cursor-pointer">
                      <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">{idioma === 'en' ? 'Hail Mary' : 'Avemaría'}</span>
                      <span
                        className={
                          'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' +
                          (showPrayerExpanded ? 'rotate-180' : '')
                        }
                        aria-hidden="true"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                    {showPrayerExpanded ? (
                      <>
                        <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                        <div className="[font-size:var(--rv-prayer-size)]">
                          <p className="whitespace-pre-line">{(latinPrayers ? AVE_MARIA_LATIN_TEXT : idioma === 'en' ? HAIL_MARY_EN_TEXT : AVE_MARIA_TEXT).replace(/\s*Am[eé]n\.?$/i, '')}</p>
                          <p className="text-right mt-1">{latinPrayers || idioma === 'en' ? 'Amen.' : 'Amén.'}</p>
                        </div>
                      </>
                    ) : null}
                  </div>
                </>
              ) : isPadreNuestroExpandable ? (
                <>
                  <div
                    className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowPrayerExpanded((v) => !v)
                    }}
                  >
                    <div className="flex w-full items-center justify-between text-left cursor-pointer">
                      <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">{idioma === 'en' ? 'Our Father' : 'Padre Nuestro'}</span>
                      <span
                        className={
                          'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' +
                          (showPrayerExpanded ? 'rotate-180' : '')
                        }
                        aria-hidden="true"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                    {showPrayerExpanded ? (
                      <>
                        <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                        <p className="text-right whitespace-pre-line [font-size:var(--rv-prayer-size)]">{prayerText(item?.id, item?.text)}</p>
                      </>
                    ) : null}
                  </div>
                </>
              ) : isLetanias ? (
                <div className="space-y-4">
                  {(() => {
                    const letaniaItem = idioma === 'en' ? letaniasVirgenEn.items[screen.sequenceIndex] : item
                    return (
                      <>
                        {letaniaItem?.response ? (
                          <p className="text-left [font-size:var(--rv-prayer-size)] text-[var(--rv-rubric)]">
                            {idioma === 'en' ? 'Respond to each line:' : 'Responder a cada línea:'}<br/>
                            <span className="font-bold">"{letaniaItem.response}"</span>
                          </p>
                        ) : null}
                        <p className="text-left whitespace-pre-line [font-size:var(--rv-prayer-size)] text-[var(--rv-ink)]">{letaniaItem?.text}</p>
                      </>
                    )
                  })()}
                </div>
              ) : (
                <p className="text-center whitespace-pre-line [font-size:var(--rv-prayer-size)]">{prayerText(item?.id, item?.text)}</p>
              )}
            </PrayerCard>
          </>
        )
      })()}
    </>
  )
}
