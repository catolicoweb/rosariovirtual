import type { ReactNode, Dispatch, SetStateAction } from 'react'
import PrayerCard from '../PrayerCard'
import CrossIcon from '../CrossIcon'
import type { Step } from '../../data/prayerSteps'
import type { Screen } from '../../screen'
import { letaniasVirgen } from '../../data/letaniasVirgen'
import { letaniasVirgenEn } from '../../data/letaniasVirgenEn'
import { SIETE_DOLORES_DATA } from '../../data/sieteDolores'
import {
  SIGNUM_CRUCIS_PARAGRAPHS, SIGN_OF_CROSS_EN_PARAGRAPHS, CREDO_LATIN_PARAGRAPHS, APOSTLES_CREED_EN_PARAGRAPHS,
  AVE_MARIA_TEXT, AVE_MARIA_LATIN_TEXT, HAIL_MARY_EN_TEXT, GLORIA_LATIN_TEXT, GLORY_BE_EN_TEXT,
  PADRE_NUESTRO_TEXT, PATER_NOSTER_TEXT,
} from '../../data/intencionesDelPapa'
import divinaMisericordiaJpg from '../../assets/DivinaMisericordia.jpg'
import divinaMisericordiaHuertoJpg from '../../assets/divinamicericordia-huerto.jpg'
import divinaMisericordiaFlagelacionJpg from '../../assets/divinamicericordia-flagelacion.jpg'
import divinaMisericordiaCoronacionJpg from '../../assets/divinamicericordia-coronacion.jpg'
import divinaMisericordiaCruzCuestasJpg from '../../assets/divinamicericordia-cruzcuestas.jpg'
import divinaMisericordiaCruzJpg from '../../assets/divinamicericordia-cruz.jpg'
import cruzACuestasJpg from '../../assets/cruz-a-cuestas.jpg'
import crucifixionJpg from '../../assets/crucifixion.jpg'
import presentacionTemploJpg from '../../assets/presentacion-templo.jpg'
import perdidoHalladoTemploJpg from '../../assets/perdido-hallado-templo.jpg'
import sieteDoloresJpg from '../../assets/virgen-dolorosa.jpg'
import nacimientoJpg from '../../assets/Nacimiento.jpg'

type MobileStandaloneProps = {
  screen: Extract<Screen, { kind: 'standalone' }>
  activeSteps: Step[]
  idioma: 'es' | 'en'
  latinPrayers: boolean
  showPrayerExpanded: boolean
  setShowPrayerExpanded: Dispatch<SetStateAction<boolean>>
  advance: () => void
  restart: () => void
  inCardHamburger: ReactNode
}

// Oraciones standalone en mobile: Coronilla, Siete Dolores, Letanías y La Salve.
export default function MobileStandalone({
  screen,
  activeSteps,
  idioma,
  latinPrayers,
  showPrayerExpanded,
  setShowPrayerExpanded,
  advance,
  restart,
  inCardHamburger,
}: MobileStandaloneProps) {
  return (
    <>
      {screen.prayerId === 'divina-misericordia' ? (
        screen.stepIndex === 0 ? (
          <PrayerCard
            title={idioma === 'en' ? 'Chaplet of Divine Mercy' : 'Coronilla de la Divina Misericordia'}
            onAdvance={advance}
          menuSlot={inCardHamburger}
          >
            <img
              src={divinaMisericordiaJpg}
              alt={idioma === 'en' ? 'Divine Mercy' : 'Divina Misericordia'}
              className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
              draggable={false}
            />
            <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
              {latinPrayers
                ? SIGNUM_CRUCIS_PARAGRAPHS.join('\n\n')
                : idioma === 'en'
                ? SIGN_OF_CROSS_EN_PARAGRAPHS.join('\n\n')
                : 'Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.\n\nEn el nombre del Padre, del Hijo y del Espíritu Santo. Amén.'}
            </p>
          </PrayerCard>
        ) : screen.stepIndex === 1 ? (
          (() => {
            const credoStep = activeSteps.find(
              (s): s is Extract<typeof s, { kind: 'text' }> =>
                s.kind === 'text' && s.id === 'credo',
            )
            return (
              <PrayerCard
                title={latinPrayers ? 'Credo' : idioma === 'en' ? "Apostles' Creed" : 'Credo'}
                mark={<CrossIcon glow size="large" />}
                onAdvance={advance}
              menuSlot={inCardHamburger}
              >
                {(latinPrayers ? CREDO_LATIN_PARAGRAPHS : idioma === 'en' ? APOSTLES_CREED_EN_PARAGRAPHS : credoStep?.paragraphs ?? []).map((p) => (
                  <p key={p} className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                    {p}
                  </p>
                ))}
              </PrayerCard>
            )
          })()
        ) : screen.stepIndex === 2 ? (
          <PrayerCard
            title={idioma === 'en' ? 'Hail Mary' : 'Ave María'}
            mark={<CrossIcon glow size="large" />}
            onAdvance={advance}
          menuSlot={inCardHamburger}
          >
            <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
              {(latinPrayers ? AVE_MARIA_LATIN_TEXT : idioma === 'en' ? HAIL_MARY_EN_TEXT : AVE_MARIA_TEXT).replace(/\s*Am[eé]n\.?$/i, '')}
            </p>
            <p className="text-right [font-size:var(--rv-prayer-size)]">{latinPrayers || idioma === 'en' ? 'Amen.' : 'Amén.'}</p>
          </PrayerCard>
        ) : screen.stepIndex === 3 ? (
          <PrayerCard
            title={latinPrayers ? 'Glória Patri' : idioma === 'en' ? 'Glory Be' : 'Gloria'}
            mark={<CrossIcon glow size="large" />}
            onAdvance={advance}
          menuSlot={inCardHamburger}
          >
            <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
              {latinPrayers
                ? GLORIA_LATIN_TEXT.replace(/\nAmen$/, '')
                : idioma === 'en'
                ? GLORY_BE_EN_TEXT.replace(/\nAmen$/, '')
                : 'Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos.'}
            </p>
            <p className="text-right [font-size:var(--rv-prayer-size)]">{latinPrayers || idioma === 'en' ? 'Amen.' : 'Amén.'}</p>
          </PrayerCard>
        ) : screen.stepIndex >= 59 && screen.stepIndex <= 61 ? (
          <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
            <img
              src={divinaMisericordiaJpg}
              alt="Divina Misericordia"
              className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
              draggable={false}
            />
            <p className="text-center text-[var(--rv-rubric)] text-[18px]">
              {`${screen.stepIndex - 58}/3`}
            </p>
            <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
              {idioma === 'en'
                ? `Holy God, Holy Mighty One, Holy Immortal One,\nhave mercy on us and on the whole world.`
                : `Santo Dios, Santo Fuerte, Santo Inmortal,\nten misericordia de nosotros y del mundo entero.`}
            </p>
          </PrayerCard>
        ) : screen.stepIndex === 62 ? (
          <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
            <img
              src={divinaMisericordiaJpg}
              alt="Divina Misericordia"
              className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
              draggable={false}
            />
            <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
              {idioma === 'en'
                ? 'O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in Thee.'
                : 'Oh Sangre y Agua que brotasteis del Corazón de Jesús como una fuente de misericordia para nosotros, en Vos confío.'}
            </p>
          </PrayerCard>
        ) : screen.stepIndex === 63 ? (
          <PrayerCard
            mark={<CrossIcon glow size="large" />}
            onAdvance={advance}
          menuSlot={inCardHamburger}
          >
            <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
              {idioma === 'en'
                ? 'In the name of the Father, and of the Son, and of the Holy Spirit.'
                : 'En el nombre del Padre, del Hijo y del Espíritu Santo.'}
            </p>
          </PrayerCard>
        ) : (() => {
          const beadStep = screen.stepIndex - 4
          const decadeIdx = Math.floor(beadStep / 11)
          const beadInDecade = beadStep % 11
          const decadeImages = [
            divinaMisericordiaHuertoJpg,
            divinaMisericordiaFlagelacionJpg,
            divinaMisericordiaCoronacionJpg,
            divinaMisericordiaCruzCuestasJpg,
            divinaMisericordiaCruzJpg,
          ]
          const decadeAlts = [
            'Jesús en el huerto',
            'La flagelación',
            'La coronación de espinas',
            'Jesús con la cruz a cuestas',
            'Jesús en la cruz',
          ]
          if (beadInDecade === 0) {
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <img
                  src={divinaMisericordiaJpg}
                  alt="Divina Misericordia"
                  className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                  draggable={false}
                />
                <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                  {idioma === 'en'
                    ? 'Eternal Father, I offer Thee the Body and Blood, Soul and Divinity of Thy dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world.'
                    : 'Padre Eterno, te ofrezco el Cuerpo y Sangre, el Alma y la Divinidad de Tu Amadísimo Hijo y Señor Nuestro Jesucristo, en propiciación de nuestros pecados y los del mundo entero.'}
                </p>
              </PrayerCard>
            )
          }
          return (
            <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
              <img
                src={decadeImages[decadeIdx]}
                alt={decadeAlts[decadeIdx]}
                className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                draggable={false}
              />
              <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                {idioma === 'en'
                  ? 'For the sake of His sorrowful Passion, have mercy on us and on the whole world.'
                  : 'Por Su Dolorosa Pasión, ten misericordia de nosotros y del mundo entero.'}
              </p>
            </PrayerCard>
          )
        })()
      ) : screen.prayerId === 'siete-dolores' ? (
        (() => {
          const si = screen.stepIndex
          const dolorNums = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
          const dolorOrdinales = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto', 'Séptimo']
          const sdImages = [
            presentacionTemploJpg,
            nacimientoJpg,
            perdidoHalladoTemploJpg,
            cruzACuestasJpg,
            crucifixionJpg,
            crucifixionJpg,
            crucifixionJpg,
          ]

          if (si === 0) {
            return (
              <PrayerCard
                title="Rosario de los Siete Dolores"
                onAdvance={advance}
                menuSlot={inCardHamburger}
              >
                <img
                  src={sieteDoloresJpg}
                  alt="Siete Dolores"
                  className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                  draggable={false}
                />
                <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
                  {'Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.\n\nEn el nombre del Padre, del Hijo y del Espíritu Santo. Amén.'}
                </p>
              </PrayerCard>
            )
          }
          if (si === 1) {
            return (
              <PrayerCard
                title="Oración Inicial"
                onAdvance={advance}
                menuSlot={inCardHamburger}
              >
                <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                  {'Dios mío, te ofrezco esta corona de los dolores principales de María, para mayor gloria vuestra, y para venerar a María Santísima, meditando y compartiendo en Ella sus dolores. Alcánzame la gracia del perdón de mis culpas y una verdadera disposición para obtener las gracias prometidas a los que se ocupan en este santo ejercicio.'}
                </p>
              </PrayerCard>
            )
          }
          if (si === 2) {
            return (
              <PrayerCard title="Acto de Contrición" onAdvance={advance} menuSlot={inCardHamburger}>
                <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                  {'Señor mío, Jesucristo, me arrepiento profundamente de todos mis pecados. Humildemente suplico tu perdón y por medio de tu gracia concédeme ser verdaderamente merecedor de tu amor, por los méritos de tu Pasión y Muerte y por los dolores de tu Madre santísima.'}
                </p>
              </PrayerCard>
            )
          }
          if (si >= 3 && si <= 5) {
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">{si - 2}/3</p>
                <div
                  className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                  onClick={(e) => { e.stopPropagation(); setShowPrayerExpanded((v) => !v) }}
                >
                  <div className="flex w-full items-center justify-between text-left cursor-pointer">
                    <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">Avemaría</span>
                    <span className={'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' + (showPrayerExpanded ? 'rotate-180' : '')} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                  </div>
                  {showPrayerExpanded ? (
                    <>
                      <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                      <div className="[font-size:var(--rv-prayer-size)]">
                        <p className="whitespace-pre-line">{AVE_MARIA_TEXT.replace(/\s*Amén\.?$/i, '')}</p>
                        <p className="text-right mt-1">Amén.</p>
                      </div>
                    </>
                  ) : null}
                </div>
              </PrayerCard>
            )
          }
          if (si === 83) {
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <img
                  src={sieteDoloresJpg}
                  alt="Siete Dolores"
                  className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                  draggable={false}
                />
                <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                  {'Reina de los Mártires, cuyo corazón fue atravesado por la espada del dolor, por los dolores que sufriste en la tierra y por los méritos de los sufrimientos de tu Hijo, alcánzanos una contrición profunda de nuestras culpas, la perseverancia en el bien y la gracia de una muerte santa.'}
                </p>
              </PrayerCard>
            )
          }
          if (si >= 84 && si <= 86) {
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <p className="text-center text-[var(--rv-rubric)] text-[18px]">{`${si - 83}/3`}</p>
                <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
                  {'María, que fuiste concebida sin pecado y sufriste por nosotros, ruega por nosotros.'}
                </p>
              </PrayerCard>
            )
          }
          // Dolor steps (si 6..82)
          const dolorIdx = Math.floor((si - 6) / 11)
          const prayerInDolor = (si - 6) % 11
          const dolor = SIETE_DOLORES_DATA[dolorIdx]

          if (prayerInDolor === 0) {
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <div className="text-center">
                  <div className="text-xl font-medium tracking-wide text-[#b2985f]">
                    {dolorNums[dolorIdx]}° Dolor
                  </div>
                  <div className="mt-1 text-3xl font-medium tracking-wide text-[var(--rv-ink)]">
                    {dolor.titulo}
                  </div>
                  <div className="mt-1 text-[var(--rv-rubric)]">{dolor.cita}</div>
                  <div className="mt-4 flex justify-center">
                    <img
                      src={sdImages[dolorIdx]}
                      alt={dolor.titulo}
                      className="h-auto max-h-80 w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                      draggable={false}
                    />
                  </div>
                </div>
                <p className="mt-4 text-center italic [font-size:var(--rv-prayer-size)]">{dolor.meditacion}</p>
              </PrayerCard>
            )
          }
          if (prayerInDolor === 1) {
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <p className="text-center text-[1.02rem] font-semibold text-[var(--rv-rubric)]">{`Oración ${dolorOrdinales[dolorIdx]} Dolor`}</p>
                <p className="mt-2 whitespace-pre-line [font-size:var(--rv-prayer-size)]">{dolor.oracion}</p>
              </PrayerCard>
            )
          }
          if (prayerInDolor === 2) {
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">{dolor.titulo}</p>
                <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">{latinPrayers ? PATER_NOSTER_TEXT : PADRE_NUESTRO_TEXT}</p>
              </PrayerCard>
            )
          }
          if (prayerInDolor >= 3 && prayerInDolor <= 9) {
            const aveNum = prayerInDolor - 2
            return (
              <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">{aveNum}/7</p>
                <div
                  className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                  onClick={(e) => { e.stopPropagation(); setShowPrayerExpanded((v) => !v) }}
                >
                  <div className="flex w-full items-center justify-between text-left cursor-pointer">
                    <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">Avemaría</span>
                    <span className={'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' + (showPrayerExpanded ? 'rotate-180' : '')} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                  </div>
                  {showPrayerExpanded ? (
                    <>
                      <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                      <div className="[font-size:var(--rv-prayer-size)]">
                        <p className="whitespace-pre-line">{AVE_MARIA_TEXT.replace(/\s*Amén\.?$/i, '')}</p>
                        <p className="text-right mt-1">Amén.</p>
                      </div>
                    </>
                  ) : null}
                </div>
              </PrayerCard>
            )
          }
          // prayerInDolor === 10: Versículo final del dolor
          return (
            <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
              <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
                Corazón doloroso, Inmaculado y Dulcísimo de María.
              </p>
              <p className="mt-3 text-center text-[var(--rv-rubric)] [font-size:var(--rv-prayer-size)]">
                R/ Ruega por nosotros.
              </p>
            </PrayerCard>
          )
        })()
      ) : screen.prayerId === 'letanias' ? (
        (() => {
          const letaniaData = idioma === 'en' ? letaniasVirgenEn : letaniasVirgen
          const letaniaItem = letaniaData.items[screen.stepIndex]
          return (
            <PrayerCard
              title={letaniaData.title}
              onAdvance={advance}
            menuSlot={inCardHamburger}
            >
              <div className="space-y-4">
                {letaniaItem?.response ? (
                  <p className="text-left [font-size:var(--rv-prayer-size)] text-[var(--rv-rubric)]">
                    {idioma === 'en' ? 'Respond to each line:' : 'Responder a cada línea:'}<br/>
                    <span className="font-bold">"{letaniaItem.response}"</span>
                  </p>
                ) : null}
                <p className="text-left whitespace-pre-line [font-size:var(--rv-prayer-size)] text-[var(--rv-ink)]">
                  {letaniaItem?.text}
                </p>
              </div>
            </PrayerCard>
          )
        })()
      ) : (
        <PrayerCard
          title={idioma === 'en' ? 'Hail Holy Queen' : 'La Salve'}
          onAdvance={restart}
        menuSlot={inCardHamburger}
        >
          <p className="text-center whitespace-pre-line [font-size:var(--rv-prayer-size)]">
            {idioma === 'en'
              ? `Hail, Holy Queen, Mother of Mercy,\nour life, our sweetness, and our hope.\n\nHail, Holy Queen.\n\nTo thee do we cry, poor banished children of Eve;\nto thee do we send up our sighs,\nmourning and weeping in this valley of tears.\n\nTurn then, most gracious Advocate,\nthine eyes of mercy toward us;\nand after this our exile,\nshow unto us the blessed fruit of thy womb, Jesus.\n\nO clement, O loving, O sweet Virgin Mary.\n\nPray for us, O holy Mother of God,\nthat we may be made worthy\nof the promises of Christ.\n\nAmen.`
              : `Dios te salve, Reina y Madre de misericordia,\nvida, dulzura y esperanza nuestra.\n\nDios te salve.\n\nA Ti clamamos los desterrados hijos de Eva,\na Ti suspiramos, gimiendo y llorando en este valle de lágrimas.\n\nEa, pues, Señora Abogada Nuestra,\nvuelve a nosotros tus ojos misericordiosos,\ny después de este destierro, muéstranos a Jesús,\nfruto bendito de tu vientre.\n\nOh, clemente, oh piadosa, oh dulce Virgen María.\n\nRuega por nosotros, Santa Madre de Dios,\npara que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo.\n\nAmén`}
          </p>
        </PrayerCard>
      )}
    </>
  )
}
