import { motion } from 'framer-motion'
import type { Dispatch, SetStateAction } from 'react'
import { RosaryProgress, type RosaryModel } from '../RosaryProgress'
import { SIETE_DOLORES_DATA } from '../../data/sieteDolores'
import { AVE_MARIA_TEXT, PADRE_NUESTRO_TEXT, PATER_NOSTER_TEXT } from '../../data/intencionesDelPapa'
import cruzACuestasJpg from '../../assets/cruz-a-cuestas.jpg'
import crucifixionJpg from '../../assets/crucifixion.jpg'
import presentacionTemploJpg from '../../assets/presentacion-templo.jpg'
import perdidoHalladoTemploJpg from '../../assets/perdido-hallado-templo.jpg'
import sieteDoloresJpg from '../../assets/virgen-dolorosa.jpg'
import egiptoJpg from '../../assets/egipto.jpg'

type DesktopSieteDoloresProps = {
  stepIndex: number
  latinPrayers: boolean
  isFadingOut: boolean
  sdModel: RosaryModel
  advance: () => void
  back: () => void
  setGlobalMenuOpen: Dispatch<SetStateAction<boolean>>
}

// Rosario de los Siete Dolores en desktop (3 columnas).
export default function DesktopSieteDolores({
  stepIndex,
  latinPrayers,
  isFadingOut,
  sdModel,
  advance,
  back,
  setGlobalMenuOpen,
}: DesktopSieteDoloresProps) {
  const si = stepIndex
  const dolorNums = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
  const dolorOrdinales = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto', 'Séptimo']
  const sdImages = [
    presentacionTemploJpg,
    egiptoJpg,
    perdidoHalladoTemploJpg,
    cruzACuestasJpg,
    crucifixionJpg,
    crucifixionJpg,
    crucifixionJpg,
  ]

  let sdSectionLabel = 'Inicio'
  let sdTitle = ''
  let sdParas: string[] = []
  let sdNote: string | null = null
  let sdCita: string | null = null
  let sdResponse: string | null = null
  let sdImage = sieteDoloresJpg

  if (si === 0) {
    sdTitle = 'Rosario de los Siete Dolores'
    sdParas = ['Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.', 'En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.']
  } else if (si === 1) {
    sdTitle = 'Oración Inicial'
    sdParas = [
      'Dios mío, te ofrezco esta corona de los dolores principales de María, para mayor gloria vuestra, y para venerar a María Santísima, meditando y compartiendo en Ella sus dolores. Alcánzame la gracia del perdón de mis culpas y una verdadera disposición para obtener las gracias prometidas a los que se ocupan en este santo ejercicio.',
    ]
  } else if (si === 2) {
    sdTitle = 'Acto de Contrición'
    sdParas = ['Señor mío, Jesucristo, me arrepiento profundamente de todos mis pecados. Humildemente suplico tu perdón y por medio de tu gracia concédeme ser verdaderamente merecedor de tu amor, por los méritos de tu Pasión y Muerte y por los dolores de tu Madre santísima.']
  } else if (si >= 3 && si <= 5) {
    sdTitle = 'Ave María'
    sdNote = `${si - 2}/3`
    sdParas = [AVE_MARIA_TEXT]
  } else if (si >= 6 && si <= 82) {
    const dolorIdx = Math.floor((si - 6) / 11)
    const prayerInDolor = (si - 6) % 11
    const dolor = SIETE_DOLORES_DATA[dolorIdx]
    sdImage = sdImages[dolorIdx]
    sdSectionLabel = `${dolorNums[dolorIdx]}° Dolor`
    if (prayerInDolor === 0) {
      sdTitle = dolor.titulo
      sdCita = dolor.cita
      sdParas = [dolor.meditacion]
    } else if (prayerInDolor === 1) {
      sdTitle = `Oración ${dolorOrdinales[dolorIdx]} Dolor`
      sdParas = [dolor.oracion]
    } else if (prayerInDolor === 2) {
      sdTitle = 'Padre Nuestro'
      sdNote = dolor.titulo
      sdParas = [latinPrayers ? PATER_NOSTER_TEXT : PADRE_NUESTRO_TEXT]
    } else if (prayerInDolor >= 3 && prayerInDolor <= 9) {
      sdTitle = 'Ave María'
      sdNote = `${prayerInDolor - 2}/7`
      sdParas = [AVE_MARIA_TEXT]
    } else {
      sdTitle = 'Invocación'
      sdParas = ['Corazón doloroso, Inmaculado y Dulcísimo de María.']
      sdResponse = 'R/ Ruega por nosotros.'
    }
  } else if (si === 83) {
    sdSectionLabel = 'Cierre'
    sdTitle = 'Oración Final'
    sdParas = ['Reina de los Mártires, cuyo corazón fue atravesado por la espada del dolor, por los dolores que sufriste en la tierra y por los méritos de los sufrimientos de tu Hijo, alcánzanos una contrición profunda de nuestras culpas, la perseverancia en el bien y la gracia de una muerte santa.']
  } else {
    sdSectionLabel = 'Cierre'
    sdTitle = 'Jaculatoria'
    sdNote = `${si - 83}/3`
    sdParas = ['María, que fuiste concebida sin pecado y sufriste por nosotros, ruega por nosotros.']
  }

  // The name of each sorrow is a heading like a mystery's, not a prayer title.
  const isDolorName = si >= 6 && si <= 82 && (si - 6) % 11 === 0

  const sdMenuSections = [
    { label: 'Inicio', num: null as string | null, range: [0, 5] as [number, number] },
    { label: SIETE_DOLORES_DATA[0].titulo, num: 'I', range: [6, 16] as [number, number] },
    { label: SIETE_DOLORES_DATA[1].titulo, num: 'II', range: [17, 27] as [number, number] },
    { label: SIETE_DOLORES_DATA[2].titulo, num: 'III', range: [28, 38] as [number, number] },
    { label: SIETE_DOLORES_DATA[3].titulo, num: 'IV', range: [39, 49] as [number, number] },
    { label: SIETE_DOLORES_DATA[4].titulo, num: 'V', range: [50, 60] as [number, number] },
    { label: SIETE_DOLORES_DATA[5].titulo, num: 'VI', range: [61, 71] as [number, number] },
    { label: SIETE_DOLORES_DATA[6].titulo, num: 'VII', range: [72, 82] as [number, number] },
    { label: 'Cierre', num: null as string | null, range: [83, 86] as [number, number] },
  ]

  return (
    <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">
      {/* Top bar */}
      <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
        <div className="flex items-center gap-3">
          <span className="text-[20px] font-semibold text-[#b2985f]">Rosario Virtual</span>
          <span className="text-[var(--rv-border)]">|</span>
          <span className="text-[20px] text-[var(--rv-ink-muted)]">Rosario de los Siete Dolores</span>
        </div>
        <button
          type="button"
          onClick={() => setGlobalMenuOpen(true)}
          className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
        >
          Menú
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Col 1: image + section nav */}
        <div className="flex w-[340px] flex-shrink-0 flex-col overflow-y-auto border-r border-[var(--rv-border)]">
          <div className="p-6 pb-4">
            <img
              src={sdImage}
              alt=""
              draggable={false}
              className="w-full rounded border border-[var(--rv-border)] bg-white/40 object-cover"
              style={{ maxHeight: '380px', objectPosition: 'center top' }}
            />
          </div>
          <div className="mt-2 flex-1 px-8 pb-6">
            {sdMenuSections.map((section, i) => {
              const isCurrent = si >= section.range[0] && si <= section.range[1]
              const isDone = si > section.range[1]
              return (
                <div
                  key={i}
                  className={`flex items-start gap-3 border-l-2 py-2 pl-3 ${isCurrent ? 'border-[#b2985f]' : 'border-transparent'}`}
                >
                  {section.num ? (
                    <span className="w-8 flex-shrink-0 text-[13px] text-[#b2985f]">{section.num}</span>
                  ) : (
                    <span className="w-8 flex-shrink-0" />
                  )}
                  <span className={`text-[16px] leading-snug ${isCurrent ? 'font-semibold text-[var(--rv-ink)]' : 'text-[var(--rv-ink-muted)]'}`}>
                    {section.label}
                    {isDone ? <span className="ml-1 text-[#b2985f]">✓</span> : null}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Col 2: prayer text */}
        <div
          className="flex flex-1 flex-col justify-center overflow-y-auto px-16 py-10 cursor-pointer"
          onClick={advance}
        >
          <motion.div
            key={`sd-${si}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
            transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
              {sdSectionLabel}
            </p>
            <h2 className={`${isDolorName ? 'text-[42px] font-medium leading-tight' : 'text-[28px] font-semibold uppercase leading-tight tracking-[0.08em] text-[#8a6d2f]'} ${sdCita || sdNote ? 'mb-2' : 'mb-6'}`}>{sdTitle}</h2>
            {sdCita ? (
              <p className="mb-6 text-[15px] text-[var(--rv-rubric)]">{sdCita}</p>
            ) : sdNote ? (
              <p className="mb-4 text-[15px] font-semibold text-[var(--rv-rubric)]">{sdNote}</p>
            ) : null}
            <hr className="mb-8 border-[var(--rv-border)]" />
            {sdParas.map((p, i) => (
              <p key={i} className={`mb-5 whitespace-pre-line text-justify text-[20px] leading-relaxed${isDolorName ? ' italic' : ''}`}>
                {p}
              </p>
            ))}
            {sdResponse ? (
              <p className="text-[20px] leading-relaxed text-[var(--rv-rubric)]">{sdResponse}</p>
            ) : null}
          </motion.div>
        </div>

        {/* Col 3: rosary bead progress graphic */}
        <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-l border-[var(--rv-border)] px-10 py-8">
          <RosaryProgress
            loop={sdModel.loop}
            medal={sdModel.medal}
            tail={sdModel.tail}
            cross={sdModel.cross}
            onAdvance={advance}
            onBack={() => back}
            centerEyebrow={si >= 6 && si <= 82 ? `${dolorNums[Math.floor((si - 6) / 11)]}° Dolor` : 'Siete Dolores'}
            centerLabel={si >= 6 && si <= 82 ? SIETE_DOLORES_DATA[Math.floor((si - 6) / 11)].titulo : undefined}
            largeBeadStep={8}
            showOurFather={false}
            showMedal={false}
          />
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="flex flex-shrink-0 items-center gap-5 border-t border-[var(--rv-border)] px-16 py-5">
        <button
          type="button"
          onClick={() => back}
          className="flex items-center gap-2 border border-[var(--rv-border)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
        >
          ← Anterior
        </button>
        <button
          type="button"
          onClick={advance}
          className="flex items-center gap-2 border border-[#b2985f] bg-[#b2985f] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] text-white hover:bg-[#a08850]"
        >
          {si >= 86 ? 'Finalizar' : 'Continuar'} →
        </button>
        <span className="text-[13px] text-[var(--rv-ink-muted)]">
          o hacé click · espacio
        </span>
      </div>
    </div>
  )
}
