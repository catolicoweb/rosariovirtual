import canalJpg from '../assets/canal-youtube.jpg'
import { CANAL_YOUTUBE, URL_SUSCRIPCION } from '../data/videosYoutube'

// Tarjeta del canal de YouTube: lo abre con el pedido de confirmación para suscribirse.
export default function SuscribirseButton({ onClick }: { onClick: () => void }) {
  return (
    <a
      href={URL_SUSCRIPCION}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      className="flex min-h-[80px] w-full items-center gap-3 rounded-2xl border border-[var(--rv-border)] bg-white px-3.5 text-left transition-colors hover:bg-[#fffdf8]"
    >
      <img src={canalJpg} alt="" className="h-14 w-14 flex-none rounded-full object-cover" draggable={false} />
      <span className="min-w-0 flex-1">
        <span className="block text-[19px] font-medium leading-6">{CANAL_YOUTUBE}</span>
        <span className="block text-[16px] leading-5 text-[var(--rv-ink-muted)]">En YouTube</span>
      </span>
      <span className="flex min-h-11 flex-none items-center rounded-full bg-[#C8102E] px-4 text-[17px] font-medium text-white">Suscríbete</span>
    </a>
  )
}
