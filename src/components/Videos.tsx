import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { MYSTERIES, type MysteryId } from '../data/mystery'
import { VIDEOS_ROSARIO, conVideo, videoDestacado } from '../data/videosYoutube'
import { onVideoEnd, urlEmbed } from '../youtubePlayer'
import BackArrow from './BackArrow'
import Chevron from './Chevron'
import SuscribirseButton from './SuscribirseButton'

type Props = {
  mysteryId: MysteryId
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
export default function Videos({ mysteryId, onBack, onPlay, onEnd, onSubscribe }: Props) {
  const [selected, setSelected] = useState(() => videoDestacado(mysteryId))
  const [playing, setPlaying] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)

  const video = selected ? VIDEOS_ROSARIO[selected] : null
  const label = selected ? MYSTERIES[selected].label : ''

  function play(id: MysteryId) {
    setPlaying(true)
    onPlay(id)
  }

  // Elegir otros misterios cambia la pintura, pero no arranca el video solo.
  function choose(id: MysteryId) {
    setSelected(id)
    setPlaying(false)
    if (pageRef.current) pageRef.current.scrollTop = 0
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
          <div className="mt-1.5 lg:mt-[9vh] lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-12">
            <h1 className="sr-only">{label}</h1>
            <div className={`relative -mx-5 overflow-hidden bg-[#2b2018] md:mx-0 md:aspect-video ${playing ? 'aspect-video' : 'aspect-[12/11]'}`}>
              {playing ? (
                <Player key={video.id} videoId={video.id} title={`Santo Rosario: ${label}`} onEnd={() => onEnd(selected)} />
              ) : (
                <button type="button" onClick={() => play(selected)} aria-label={`Ver el video de los ${label}`} className="group block h-full w-full text-left text-white">
                  <picture>
                    <source media="(min-width: 48rem)" srcSet={video.panoramica} />
                    <img src={video.pintura} alt="" className="h-full w-full object-cover" style={{ objectPosition: video.encuadre }} draggable={false} />
                  </picture>
                  <span className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 bg-[linear-gradient(to_bottom,rgba(24,16,8,0),rgba(24,16,8,0.62)_50%,rgba(24,16,8,0.86))] px-5 pb-[18px] pt-[90px] md:px-8 md:pb-[30px]">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[min(31px,7.9vw)] font-medium leading-[1.2] md:text-[42px]">{label}</span>
                      <span className="mt-0.5 block text-[18px] leading-[23px] text-white/90">Video de YouTube, {video.minutos} min</span>
                    </span>
                    <span aria-hidden="true" className="flex h-[54px] w-[54px] flex-none items-center justify-center rounded-full border-[1.5px] border-white/85 bg-[rgba(20,14,8,0.28)] transition-colors group-hover:bg-white/20 md:h-[72px] md:w-[72px]">
                      <svg viewBox="0 0 18 18" className="w-[42%]"><path d="M5.5 3.2v11.6l9.3-5.8z" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" /></svg>
                    </span>
                  </span>
                </button>
              )}
            </div>
            <div className="mt-4 lg:mt-0">
              {conVideo.length > 1 ? (
                <>
                  <h2 className="mb-[3px] text-[19px] leading-6 text-[var(--rv-ink-muted)]">Otros misterios</h2>
                  <div className="divide-y divide-[var(--rv-border)]">
                    {conVideo.filter((id) => id !== selected).map((id) => (
                      <button key={id} type="button" onClick={() => choose(id)} className="group flex w-full items-center gap-3.5 py-[11px] text-left">
                        <img src={VIDEOS_ROSARIO[id].mini} alt="" className="h-16 w-16 flex-none rounded-[10px] object-cover" draggable={false} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[22px] leading-[27px] group-hover:text-[#7A5C22]">{MYSTERIES[id].label}</span>
                          <span className="block text-[18px] leading-[22px] text-[var(--rv-ink-muted)]">{MYSTERIES[id].days.replace(/ y ./, (s) => s.toLowerCase())}</span>
                        </span>
                        <Chevron />
                      </button>
                    ))}
                  </div>
                </>
              ) : null}
              <div className="mt-5">
                <SuscribirseButton onClick={onSubscribe} />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
