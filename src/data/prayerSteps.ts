import {
  AVE_MARIA_TEXT,
  GLORIA_TEXT,
  intencionesDelPapa,
  ORACION_FATIMA_TEXT,
  PADRE_NUESTRO_TEXT,
  type SequenceConfig,
} from './intencionesDelPapa'
import { letaniasVirgen } from './letaniasVirgen'

export type TextStep = {
  id: string
  kind: 'text'
  title?: string
  paragraphs: string[]
}

export type SequenceStep = {
  id: string
  kind: 'sequence'
  sequence: SequenceConfig
}

export type Step = TextStep | SequenceStep

const primerMisterioDecada: SequenceConfig = {
  id: 'primer-misterio-decada',
  title: 'Primer Misterio',
  intro: 'Jesús dice: recen así...',
  items: [
    { id: 'padre-nuestro', bead: 'large', text: PADRE_NUESTRO_TEXT },
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `avemaria-${i + 1}`,
      text: AVE_MARIA_TEXT,
    })),
    { id: 'gloria', bead: 'large', text: GLORIA_TEXT },
    { id: 'fatima', text: ORACION_FATIMA_TEXT },
  ],
}

const segundoMisterioDecada: SequenceConfig = {
  id: 'segundo-misterio-decada',
  title: 'Segundo Misterio',
  intro: 'Jesús dice: recen así...',
  items: [
    { id: 'padre-nuestro', bead: 'large', text: PADRE_NUESTRO_TEXT },
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `avemaria-${i + 1}`,
      text: AVE_MARIA_TEXT,
    })),
    { id: 'gloria', bead: 'large', text: GLORIA_TEXT },
    { id: 'fatima', text: ORACION_FATIMA_TEXT },
  ],
}

const tercerMisterioDecada: SequenceConfig = {
  id: 'tercer-misterio-decada',
  title: 'Tercer Misterio',
  intro: 'Jesús dice: recen así...',
  items: [
    { id: 'padre-nuestro', bead: 'large', text: PADRE_NUESTRO_TEXT },
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `avemaria-${i + 1}`,
      text: AVE_MARIA_TEXT,
    })),
    { id: 'gloria', bead: 'large', text: GLORIA_TEXT },
    { id: 'fatima', text: ORACION_FATIMA_TEXT },
  ],
}

const cuartoMisterioDecada: SequenceConfig = {
  id: 'cuarto-misterio-decada',
  title: 'Cuarto Misterio',
  intro: 'Jesús dice: recen así...',
  items: [
    { id: 'padre-nuestro', bead: 'large', text: PADRE_NUESTRO_TEXT },
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `avemaria-${i + 1}`,
      text: AVE_MARIA_TEXT,
    })),
    { id: 'gloria', bead: 'large', text: GLORIA_TEXT },
    { id: 'fatima', text: ORACION_FATIMA_TEXT },
  ],
}

const quintoMisterioDecada: SequenceConfig = {
  id: 'quinto-misterio-decada',
  title: 'Quinto Misterio',
  intro: 'Jesús dice: recen así...',
  items: [
    { id: 'padre-nuestro', bead: 'large', text: PADRE_NUESTRO_TEXT },
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `avemaria-${i + 1}`,
      text: AVE_MARIA_TEXT,
    })),
    { id: 'gloria', bead: 'large', text: GLORIA_TEXT },
    { id: 'fatima', text: ORACION_FATIMA_TEXT },
  ],
}

// Exported on its own because the Divine Mercy chaplet also prays it, whatever
// the opening of the rosary is.
export const credoStep: TextStep = {
  id: 'credo',
  kind: 'text',
  title: 'Credo',
  paragraphs: [
    'Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra.',
    'Creo en Jesucristo, su único Hijo, Nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos.',
    'Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.',
  ],
}

export const steps: Step[] = [
  {
    id: 'inicio',
    kind: 'text',
    paragraphs: [
      'Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.',
      'En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.',
    ],
  },
  credoStep,
  {
    id: 'intenciones-del-papa',
    kind: 'sequence',
    sequence: intencionesDelPapa,
  },
  {
    id: 'primer-misterio',
    kind: 'sequence',
    sequence: primerMisterioDecada,
  },
  {
    id: 'segundo-misterio',
    kind: 'sequence',
    sequence: segundoMisterioDecada,
  },
  {
    id: 'tercer-misterio',
    kind: 'sequence',
    sequence: tercerMisterioDecada,
  },
  {
    id: 'cuarto-misterio',
    kind: 'sequence',
    sequence: cuartoMisterioDecada,
  },
  {
    id: 'quinto-misterio',
    kind: 'sequence',
    sequence: quintoMisterioDecada,
  },
  {
    id: 'la-salve',
    kind: 'text',
    title: 'La Salve',
    paragraphs: [
      'Dios te salve, Reina y Madre de misericordia,\nvida, dulzura y esperanza nuestra.\n\nDios te salve.',
      'A Ti clamamos los desterrados hijos de Eva,\na Ti suspiramos, gimiendo y llorando en este valle de lágrimas.',
      'Ea, pues, Señora Abogada Nuestra,\nvuelve a nosotros tus ojos misericordiosos,\ny después de este destierro, muéstranos a Jesús,\nfruto bendito de tu vientre.',
      'Oh, clemente, oh piadosa, oh dulce Virgen María.',
      'Ruega por nosotros, Santa Madre de Dios,\npara que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo.',
      'Amén',
    ],
  },
  {
    id: 'antes-de-finalizar',
    kind: 'text',
    title: 'Antes de finalizar',
    paragraphs: [],
  },
  {
    id: 'letanias',
    kind: 'sequence',
    sequence: letaniasVirgen,
  },
  {
    id: 'cierre-final',
    kind: 'text',
    paragraphs: ['En el Nombre del Padre, del Hijo y del Espíritu Santo. Amén.'],
  },
]

// ── v2 (redesigned) flow ────────────────────────────────────────────────────
// Single opening step (sign of the cross + invocation + Gloria) instead of
// inicio + Credo + intenciones, to cut the drop-off measured in the opening.
export const inicioV2: TextStep = {
  id: 'inicio',
  kind: 'text',
  paragraphs: [
    'Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.',
    'En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.',
    'Dios mío, ven en mi auxilio.\nSeñor, date prisa en socorrerme.',
    GLORIA_TEXT,
  ],
}

export const PADRE_NUESTRO = PADRE_NUESTRO_TEXT
export const AVE_MARIA = AVE_MARIA_TEXT
export const GLORIA = GLORIA_TEXT
export const ORACION_FATIMA = ORACION_FATIMA_TEXT

export type V2Settings = {
  inicioTradicional: boolean
}

export const DEFAULT_V2_SETTINGS: V2Settings = { inicioTradicional: false }

// A v2 decade is Our Father + 10 Hail Marys + Gloria. The optional Fátima prayer
// is rendered as content on the Gloria screen, not as a tap. The Our Father is
// the first state of the decade (beads empty); the 10 Hail Marys fill the beads.
function v2Decade(base: SequenceStep): SequenceStep {
  return {
    ...base,
    sequence: {
      ...base.sequence,
      items: base.sequence.items.filter((it) => it.id !== 'fatima'),
    },
  }
}

const MISTERIO_IDS = ['primer-misterio', 'segundo-misterio', 'tercer-misterio', 'cuarto-misterio', 'quinto-misterio']

// Traditional opening after the Credo: Our Father + 3 Hail Marys (for faith,
// hope and charity). Same prayers as the v1 'intenciones-del-papa' step but
// correctly titled — the Pope's intention belongs only on the Final screen.
const tresAveMariasV2: SequenceStep = {
  id: 'tres-avemarias',
  kind: 'sequence',
  sequence: {
    id: 'tres-avemarias',
    title: '3 Ave Marías',
    intro: 'Por la fe, la esperanza y la caridad.',
    items: [
      { id: 'padre-nuestro', bead: 'large', text: PADRE_NUESTRO_TEXT },
      { id: 'avemaria-1', text: AVE_MARIA_TEXT },
      { id: 'avemaria-2', text: AVE_MARIA_TEXT },
      { id: 'avemaria-3', text: AVE_MARIA_TEXT },
      { id: 'gloria', bead: 'large', text: GLORIA_TEXT },
    ],
  },
}

export function buildStepsV2(settings: V2Settings = DEFAULT_V2_SETTINGS): Step[] {
  const opening: Step[] = settings.inicioTradicional
    ? [inicioV2, credoStep, tresAveMariasV2]
    : [inicioV2]
  const misterios = steps
    .filter((s) => MISTERIO_IDS.includes(s.id))
    .map((s) => (s.kind === 'sequence' ? v2Decade(s) : s))
  const salve = steps.find((s) => s.id === 'la-salve')! // Cierre screen (Salve + final sign)
  return [...opening, ...misterios, salve]
}

// Single-decade flow: the day's first mystery, then straight to the Final.
export function buildStepsSingleDecade(): Step[] {
  const first = steps.find((s) => s.id === 'primer-misterio') as SequenceStep
  return [v2Decade(first)]
}

export const stepsV2: Step[] = buildStepsV2()
