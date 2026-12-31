import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { MYSTERIES, type MysteryId } from '../data/mystery'
import { VIDEOS_ROSARIO, conVideo, videoDestacado } from '../data/videosYoutube'
import { onVideoEnd, urlEmbed } from '../youtubePlayer'
import BackArrow from './BackArrow'
import SuscribirseButton from './SuscribirseButton'
import YouTubeIcon from './YouTubeIcon'

type Props = {
  mysteryId: MysteryId
  isToday: boolean // mysteryId es el del día, no uno elegido en el menú
  onBack: () => void
  onPlay: (id: MysteryId) => void
  onEnd: (id: MysteryId) => void
  onSubscribe: () => void
}

function Player({ videoId, title, onEnd }: { videoId: string; title: string; onEnd: () => void }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const handleEnd = useEffectEvent(onEnd)
  useEffect(() => (ref.current ? onVideoEnd(ref.current, () => handleEnd()) : undefined), [])
  return (
    <iframe
      ref={ref}
      src={urlEmbed(videoId)}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="block h-full w-full border-0"
    />
  )
}

// Página "Rosario en video" (/videos), en celular y compu. Es un solo árbol para
// los dos tamaños: con dos, habría dos reproductores sonando a la vez.
export default function Videos({ mysteryId, isToday, onBack, onPlay, onEnd, onSubscribe }: Props) {
  const [selected, setSelected] = useState(() => videoDestacado(mysteryId))
  const [playing, setPlaying] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)

  const video = selected ? VIDEOS_ROSARIO[selected] : null
  const label = selected ? MYSTERIES[selected].label : ''

  function play(id: MysteryId) {
    setSelected(id)
    setPlaying(true)
    if (pageRef.current) pageRef.current.scrollTop = 0
    onPlay(id)
  }

  return (
    <div ref={pageRef} className="fixed inset-0 z-30 overflow-y-auto bg-[var(--rv-paper)]">
      <div
        className="mx-auto w-full max-w-[1240px] px-5 pb-8 md:px-10"
        style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top))' }}
      >
        <button
          type="button"
          onClick={onBack}
          className="-ml-2 flex min-h-11 items-center gap-0.5 pr-3 text-[20px] text-[var(--rv-ink-muted)] hover:text-[var(--rv-ink)]"
        >
          <BackArrow />
          Volver
        </button>
        {selected && video?.id ? (
          <>
            <h1 className="mb-3.5 mt-2.5 text-[min(24px,6.1vw)] font-medium leading-[30px] md:mb-5 md:text-[36px] md:leading-[44px]">
              {isToday && selected === mysteryId ? 'Hoy: ' : ''}{label}{' '}
              <span className="whitespace-nowrap font-normal text-[var(--rv-ink-muted)]">· {video.minutos} min</span>
            </h1>
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-8">
              <div className="relative -mx-5 aspect-video bg-black md:mx-0">
                {playing ? (
                  <Player key={video.id} videoId={video.id} title={`Santo Rosario: ${label}`} onEnd={() => onEnd(selected)} />
                ) : (
                  <button type="button" onClick={() => play(selected)} aria-label={`Reproducir ${label}`} className="group block h-full w-full">
                    <img src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`} alt="" className="h-full w-full object-cover" draggable={false} />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-105">
                      <YouTubeIcon width={78} />
                    </span>
                  </button>
                )}
              </div>
              <div className="mt-[18px] flex flex-col gap-[18px] lg:mt-0">
                {conVideo.length > 1 ? (
                  <div className="divide-y divide-[var(--rv-border)] overflow-hidden rounded-2xl border border-[var(--rv-border)] bg-white/60 shadow-sm">
                    {conVideo.filter((id) => id !== selected).map((id) => (
                      <button key={id} type="button" onClick={() => play(id)} className="flex w-full items-center gap-[13px] p-3 text-left hover:bg-white active:bg-[rgba(178,152,95,0.15)]">
                        <img src={VIDEOS_ROSARIO[id].mini} alt="" className="h-[88px] w-[88px] flex-none rounded-xl object-cover" draggable={false} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[25px] font-medium leading-[30px]">{MYSTERIES[id].label.replace('Misterios ', '')}</span>
                          <span className="mt-0.5 block text-[19px] leading-6 text-[var(--rv-ink-muted)]">{MYSTERIES[id].days.replace(/ y ./, (s) => s.toLowerCase())}</span>
                        </span>
                        <span aria-hidden="true" className="flex h-11 w-11 flex-none items-center justify-center rounded-full border-[1.5px] border-[#7A5C22]">
                          <svg width="18" height="18" viewBox="0 0 18 18"><path d="M5.5 3.2v11.6l9.3-5.8z" fill="#7A5C22" stroke="#7A5C22" strokeWidth="1.2" strokeLinejoin="round" /></svg>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}
                <SuscribirseButton onClick={onSubscribe} />
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}
