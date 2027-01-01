import gozososJpg from '../assets/video-gozosos-mini.jpg'
import dolorososJpg from '../assets/video-dolorosos-mini.jpg'
import gloriososJpg from '../assets/video-gloriosos-mini.jpg'
import luminososJpg from '../assets/video-luminosos-mini.jpg'
import gozososPintura from '../assets/portada-gozosos-nacimiento.jpg'
import gozososPanoramica from '../assets/gozoso-3-nacimiento-mobile.jpg'
import dolorososPintura from '../assets/portada-dolorosos-crucifixion.jpg'
import dolorososPanoramica from '../assets/doloroso-5-crucifixion-mobile.jpg'
import gloriososPintura from '../assets/portada-gloriosos-resurreccion.jpg'
import gloriososPanoramica from '../assets/glorioso-1-resurreccion-mobile.jpg'
import luminososPintura from '../assets/portada-luminosos-eucaristia.jpg'
import luminososPanoramica from '../assets/luminoso-5-eucaristia-mobile.jpg'
import type { MysteryId } from './mystery'

export type VideoRosario = {
  id: string | null // lo que va después de "watch?v="; null: sin enlace todavía, no se ofrece
  minutos: number
  mini: string // cuadrada, recortada de la portada del video
  pintura: string // vertical, para el celular
  encuadre: string // qué parte de la pintura se ve (object-position)
  panoramica: string // para la compu
}

// Videos del Rosario en YouTube. Están en español: la app no los ofrece en inglés.
export const VIDEOS_ROSARIO: Record<MysteryId, VideoRosario> = {
  gozosos: { id: 'YjyUXpi8AzE', minutos: 20, mini: gozososJpg, pintura: gozososPintura, encuadre: '50% 50%', panoramica: gozososPanoramica },
  dolorosos: { id: 'l_IEzwxQ64E', minutos: 20, mini: dolorososJpg, pintura: dolorososPintura, encuadre: '50% 29%', panoramica: dolorososPanoramica },
  gloriosos: { id: 'TYNXSNYoHoA', minutos: 20, mini: gloriososJpg, pintura: gloriososPintura, encuadre: '50% 12%', panoramica: gloriososPanoramica },
  luminosos: { id: 'Q4W19SVNNYQ', minutos: 20, mini: luminososJpg, pintura: luminososPintura, encuadre: '50% 24%', panoramica: luminososPanoramica },
}

export const conVideo = (Object.keys(VIDEOS_ROSARIO) as MysteryId[]).filter((id) => VIDEOS_ROSARIO[id].id)

// El video de esos misterios o, si todavía no tiene enlace, el primero que haya.
export const videoDestacado = (id: MysteryId): MysteryId | null => (VIDEOS_ROSARIO[id].id ? id : conVideo[0] ?? null)

export const CANAL_YOUTUBE = '@rosario_virtual'

// Con sub_confirmation, YouTube pregunta si la persona quiere suscribirse.
export const URL_SUSCRIPCION = `https://www.youtube.com/${CANAL_YOUTUBE}?sub_confirmation=1`
