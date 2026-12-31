import type { MysteryId } from '../data/mystery'
import { VIDEOS_ROSARIO, videoDestacado } from '../data/videosYoutube'
import Chevron from './Chevron'
import YouTubeIcon from './YouTubeIcon'

type Props = { mysteryId: MysteryId; onOpen: () => void }

// Acceso desde la home a la página de videos, con la imagen de los misterios elegidos.
export default function VideoCard({ mysteryId, onOpen }: Props) {
  const id = videoDestacado(mysteryId)
  if (!id) return null
  const video = VIDEOS_ROSARIO[id]
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full items-center gap-3.5 rounded-2xl border border-[var(--rv-border)] bg-white/60 px-3.5 py-3.5 text-left shadow-sm transition-colors hover:bg-white"
    >
      <img
        src={video.mini}
        alt=""
        className="h-[76px] w-[76px] flex-none rounded-xl border border-[var(--rv-border)] object-cover"
        draggable={false}
      />
      <span className="flex-1">
        <span className="block text-[20px] font-medium leading-6">Rosario en video</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[15px] leading-5 text-[var(--rv-ink-muted)]">
          <YouTubeIcon />
          YouTube · {video.minutos} min
        </span>
      </span>
      <Chevron />
    </button>
  )
}
