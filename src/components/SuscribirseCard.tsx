import type { Mystery } from '../data/mystery'
import { VIDEOS_ROSARIO, urlSuscripcion } from '../data/videosYoutube'
import YouTubeIcon from './YouTubeIcon'

type Props = { canal: string; manana: Mystery; dia: string; onSubscribe: () => void }

// Mensaje final: los misterios de mañana y la invitación a suscribirse al canal.
export default function SuscribirseCard({ canal, manana, dia, onSubscribe }: Props) {
  return (
    <div className="flex w-full flex-col gap-3.5 rounded-2xl border border-[var(--rv-border)] bg-white/60 p-3.5 text-left shadow-sm">
      <div className="flex items-center gap-3.5">
        <img
          src={VIDEOS_ROSARIO[manana.id].mini}
          alt=""
          className="h-[84px] w-[84px] flex-none rounded-xl border border-[var(--rv-border)] object-cover"
          draggable={false}
        />
        <div>
          <div className="text-[17px] leading-[22px] text-[var(--rv-ink-muted)]">Mañana, {dia}</div>
          <div className="text-[22px] font-medium leading-7">{manana.label}</div>
          {VIDEOS_ROSARIO[manana.id].id ? (
            <div className="text-[16px] leading-[21px] text-[var(--rv-ink-muted)]">También puedes rezarlos en video</div>
          ) : null}
        </div>
      </div>
      <a
        href={urlSuscripcion(canal)}
        target="_blank"
        rel="noopener"
        onClick={onSubscribe}
        className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#7A5C22] px-6 py-3.5 text-[18px] font-semibold text-[#7A5C22] hover:bg-[rgba(122,92,34,0.06)]"
      >
        <YouTubeIcon width={24} />
        Suscríbete en YouTube
      </a>
    </div>
  )
}
