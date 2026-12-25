import coronillaJpg from '../assets/oracion-coronilla.jpg'
import coronillaMiniJpg from '../assets/oracion-coronilla-mini.jpg'
import sieteDoloresJpg from '../assets/7-dolores.jpg'
import sieteDoloresMiniJpg from '../assets/oracion-siete-dolores-mini.jpg'
import letaniasJpg from '../assets/oracion-letanias.jpg'
import letaniasMiniJpg from '../assets/oracion-letanias-mini.jpg'
import salveJpg from '../assets/oracion-salve.jpg'
import salveMiniJpg from '../assets/oracion-salve-mini.jpg'
import type { StandalonePrayerId } from '../screen'

type Textos = { titulo: string; subtitulo: string; nombre: string }

export type OtraOracion = {
  id: StandalonePrayerId
  img: string // vertical, para la compu
  mini: string // cuadrada, para las listas
  es: Textos
  en: Textos
}

// Oraciones que no son el Santo Rosario: página /oraciones, home y menú.
export const OTRAS_ORACIONES: OtraOracion[] = [
  {
    id: 'divina-misericordia', img: coronillaJpg, mini: coronillaMiniJpg,
    es: { titulo: 'Coronilla', subtitulo: 'de la Divina Misericordia', nombre: 'Coronilla de la Divina Misericordia' },
    en: { titulo: 'Chaplet', subtitulo: 'of Divine Mercy', nombre: 'Chaplet of Divine Mercy' },
  },
  {
    id: 'siete-dolores', img: sieteDoloresJpg, mini: sieteDoloresMiniJpg,
    es: { titulo: 'Rosario', subtitulo: 'de los Siete Dolores', nombre: 'Rosario de los Siete Dolores' },
    en: { titulo: 'Rosary', subtitulo: 'of the Seven Sorrows', nombre: 'Seven Sorrows Rosary' },
  },
  {
    id: 'letanias', img: letaniasJpg, mini: letaniasMiniJpg,
    es: { titulo: 'Letanías', subtitulo: 'a la Virgen', nombre: 'Letanías a la Virgen' },
    en: { titulo: 'Litany', subtitulo: 'of the Virgin', nombre: 'Litany of the Virgin' },
  },
  {
    id: 'salve', img: salveJpg, mini: salveMiniJpg,
    es: { titulo: 'Salve', subtitulo: 'a la Virgen', nombre: 'Salve' },
    en: { titulo: 'Hail Holy Queen', subtitulo: 'to the Virgin', nombre: 'Hail Holy Queen' },
  },
]
