import { CANAL_YOUTUBE, URL_SUSCRIPCION } from '../data/videosYoutube'

// Abre el canal de YouTube con el pedido de confirmación para suscribirse.
export default function SuscribirseButton({ onClick }: { onClick: () => void }) {
  return (
    <a
      href={URL_SUSCRIPCION}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      className="flex min-h-[80px] w-full items-stretch overflow-hidden rounded-2xl border border-[var(--rv-border)] bg-white text-left transition-colors hover:bg-[#fffdf8]"
    >
      <span className="flex w-[84px] flex-none items-center justify-center bg-[#C8102E] text-white" aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5z" />
          <path d="M10 19.5a2.2 2.2 0 0 0 4 0" />
        </svg>
      </span>
      <span className="flex-1 self-center py-3.5 pl-[18px]">
        <span className="block text-[21px] font-medium leading-[26px]">Suscríbete al canal</span>
        <span className="mt-px block text-[17px] leading-[22px] text-[var(--rv-ink-muted)]">YouTube · {CANAL_YOUTUBE}</span>
      </span>
    </a>
  )
}
