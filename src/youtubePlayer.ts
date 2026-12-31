// API oficial del reproductor de YouTube. Se carga recién al tocar play; si no
// carga, el video se ve igual y solo se pierde el aviso de que terminó.
type YT = {
  Player: new (iframe: HTMLIFrameElement, opts: { events: { onStateChange: (e: { data: number }) => void } }) => unknown
}
type YTWindow = Window & { YT?: Partial<YT>; onYouTubeIframeAPIReady?: () => void }

const ENDED = 0
let api: Promise<YT> | null = null

function loadApi(): Promise<YT> {
  const w = window as YTWindow
  if (w.YT?.Player) return Promise.resolve(w.YT as YT)
  api ??= new Promise((resolve, reject) => {
    w.onYouTubeIframeAPIReady = () => resolve(w.YT as YT)
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.onerror = () => { api = null; script.remove(); reject(new Error('iframe_api')) }
    document.head.append(script)
  })
  return api
}

// Avisa cuando termina el video del iframe. Devuelve cómo dejar de escuchar.
export function onVideoEnd(iframe: HTMLIFrameElement, onEnd: () => void): () => void {
  let active = true
  loadApi().then((yt) => {
    if (!active) return
    new yt.Player(iframe, { events: { onStateChange: (e) => { if (active && e.data === ENDED) onEnd() } } })
  }).catch(() => { /* sin aviso de final */ })
  return () => { active = false }
}

export const urlEmbed = (id: string) =>
  `https://www.youtube.com/embed/${id}?${new URLSearchParams({
    autoplay: '1', playsinline: '1', rel: '0', hl: 'es', enablejsapi: '1', origin: window.location.origin,
  })}`
