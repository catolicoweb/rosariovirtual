import gozososJpg from '../assets/video-gozosos-mini.jpg'
import dolorososJpg from '../assets/video-dolorosos-mini.jpg'
import gloriososJpg from '../assets/video-gloriosos-mini.jpg'
import luminososJpg from '../assets/video-luminosos-mini.jpg'
import type { MysteryId } from './mystery'

export type VideoRosario = {
  id: string | null // lo que va después de "watch?v="; null: sin enlace todavía, no se ofrece
  minutos: number
  mini: string // cuadrada, recortada de la portada del video
}

// Videos del Rosario en YouTube. Están en español: la app no los ofrece en inglés.
export const VIDEOS_ROSARIO: Record<MysteryId, VideoRosario> = {
  gozosos: { id: 'YjyUXpi8AzE', minutos: 20, mini: gozososJpg },
  dolorosos: { id: 'l_IEzwxQ64E', minutos: 20, mini: dolorososJpg },
  gloriosos: { id: 'TYNXSNYoHoA', minutos: 20, mini: gloriososJpg },
  luminosos: { id: 'Q4W19SVNNYQ', minutos: 20, mini: luminososJpg },
}

export const conVideo = (Object.keys(VIDEOS_ROSARIO) as MysteryId[]).filter((id) => VIDEOS_ROSARIO[id].id)

// El video de esos misterios o, si todavía no tiene enlace, el primero que haya.
export const videoDestacado = (id: MysteryId): MysteryId | null => (VIDEOS_ROSARIO[id].id ? id : conVideo[0] ?? null)

export const CANAL_YOUTUBE = '@rosario_virtual'

// Con sub_confirmation, YouTube pregunta si la persona quiere suscribirse.
export const URL_SUSCRIPCION = `https://www.youtube.com/${CANAL_YOUTUBE}?sub_confirmation=1`
