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
  dolorosos: { id: null, minutos: 20, mini: dolorososJpg },
  gloriosos: { id: null, minutos: 20, mini: gloriososJpg },
  luminosos: { id: null, minutos: 20, mini: luminososJpg },
}

// Dirección del canal (https://www.youtube.com/@...). null: no se invita a suscribirse.
export const CANAL_YOUTUBE: string | null = null

export const urlVideo = (id: string) => `https://www.youtube.com/watch?v=${id}`

// Con este parámetro YouTube pregunta si la persona quiere suscribirse.
export const urlSuscripcion = (canal: string) => `${canal}?sub_confirmation=1`
