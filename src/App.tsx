import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import AppShell from './components/AppShell'
import RosaryRail from './components/RosaryRail'
import { type BeadState } from './components/RosaryProgress'
import Splash from './components/Splash'
import Videos from './components/Videos'
import oracionHuertoJpg from './assets/oracion-huerto.jpg'
import flagelacionJpg from './assets/flagelacion.jpg'
import coronacionJpg from './assets/coronacion.jpg'
import cruzACuestasJpg from './assets/cruz-a-cuestas.jpg'
import crucifixionJpg from './assets/crucifixion.jpg'
import resurreccionJpg from './assets/Resurrecion.jpg'
import ascencionJpg from './assets/ascencion.jpg'
import pentecostesJpg from './assets/pentecostes.jpg'
import asuncionVirgenJpg from './assets/asuncion-virgen.jpg'
import coronacionVirgenJpg from './assets/coronacion-virgen.jpg'
import bautismoJpg from './assets/bautismo.jpg'
import bodasDeCanaJpg from './assets/bodas-de-cana.jpg'
import reinoDiosJpg from './assets/reino-Dios.jpg'
import transfiguracionJpg from './assets/transfiguracion.jpg'
import eucaristiaJpg from './assets/Eucaristia.jpg'
import anunciacionJpg from './assets/anunciacion.jpg'
import visitaJpg from './assets/visita.jpg'
import nacimientoJpg from './assets/Nacimiento.jpg'
import presentacionTemploJpg from './assets/presentacion-templo.jpg'
import perdidoHalladoTemploJpg from './assets/perdido-hallado-templo.jpg'
import gozoso1MobileJpg from './assets/gozoso-1-anunciacion-mobile.jpg'
import gozoso2MobileJpg from './assets/gozoso-2-visitacion-mobile.jpg'
import gozoso3MobileJpg from './assets/gozoso-3-nacimiento-mobile.jpg'
import gozoso4MobileJpg from './assets/gozoso-4-presentacion-mobile.jpg'
import gozoso5MobileJpg from './assets/gozoso-5-hallado-templo-mobile.jpg'
import doloroso1MobileJpg from './assets/doloroso-1-huerto-mobile.jpg'
import doloroso2MobileJpg from './assets/doloroso-2-flagelacion-mobile.jpg'
import doloroso3MobileJpg from './assets/doloroso-3-coronacion-mobile.jpg'
import doloroso4MobileJpg from './assets/doloroso-4-cruz-mobile.jpg'
import doloroso5MobileJpg from './assets/doloroso-5-crucifixion-mobile.jpg'
import glorioso1MobileJpg from './assets/glorioso-1-resurreccion-mobile.jpg'
import glorioso2MobileJpg from './assets/glorioso-2-ascension-mobile.jpg'
import glorioso3MobileJpg from './assets/glorioso-3-pentecostes-mobile.jpg'
import glorioso4MobileJpg from './assets/glorioso-4-asuncion-mobile.jpg'
import glorioso5MobileJpg from './assets/glorioso-5-coronacion-mobile.jpg'
import luminoso1MobileJpg from './assets/luminoso-1-bautismo-mobile.jpg'
import luminoso2MobileJpg from './assets/luminoso-2-cana-mobile.jpg'
import luminoso3MobileJpg from './assets/luminoso-3-anuncio-reino-mobile.jpg'
import luminoso4MobileJpg from './assets/luminoso-4-transfiguracion-mobile.jpg'
import luminoso5MobileJpg from './assets/luminoso-5-eucaristia-mobile.jpg'
import portadaGozososJpg from './assets/portada-gozosos-nacimiento.jpg'
import portadaDolorososJpg from './assets/portada-dolorosos-crucifixion.jpg'
import portadaGloriososJpg from './assets/portada-gloriosos-resurreccion.jpg'
import portadaLuminososJpg from './assets/portada-luminosos-eucaristia.jpg'
import { getMysteryOfDay, MYSTERIES, MYSTERY_LABELS_EN, type MysteryId } from './data/mystery'
import { buildStepsV2, buildStepsSingleDecade, translateStepsEn } from './data/prayerSteps'
import { type Screen, type StandalonePrayerId, screenFromPath, screenPath, v2DeepLinkScreen } from './screen'
import HeaderBand from './components/HeaderBand'
import GlobalMenu, { type MenuTab } from './components/GlobalMenu'
import { OracionesDesktop, OracionesMobile } from './components/Oraciones'
import { useRosaryAnalytics } from './hooks/useRosaryAnalytics'
import { useCollapsedPrayers } from './hooks/useCollapsedPrayers'
import { v2SegmentOf } from './v2shared'
import RosaryV2Desktop from './components/v2/RosaryV2Desktop'
import RosaryV2Mobile from './components/v2/RosaryV2Mobile'
import RoseConfetti from './components/RoseConfetti'
import DesktopSplash from './components/desktop/DesktopSplash'
import DesktopDivinaMisericordia from './components/desktop/DesktopDivinaMisericordia'
import DesktopSieteDolores from './components/desktop/DesktopSieteDolores'
import MobileStandalone from './components/mobile/MobileStandalone'
import { AVE_MARIA_LATIN_TEXT, PATER_NOSTER_TEXT, GLORIA_LATIN_TEXT, OUR_FATHER_EN_TEXT, HAIL_MARY_EN_TEXT, GLORY_BE_EN_TEXT, ORATIO_FATIMAE_LATIN_TEXT, FATIMA_PRAYER_EN_TEXT } from './data/intencionesDelPapa'
import { letaniasVirgen } from './data/letaniasVirgen'
import { CITAS_BIBLICAS, meditacionAt } from './data/meditaciones'

export default function App() {
  const [mystery, setMystery] = useState(() => getMysteryOfDay())
  const [isManuallySelected, setIsManuallySelected] = useState(false)

  // ── Rosary settings ───────────────────────────────────────────────────────
  const readBool = (key: string, dflt: boolean) => {
    if (typeof window === 'undefined') return dflt
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === '1') return true
      if (raw === '0') return false
      return dflt
    } catch { return dflt }
  }
  // "Rezar solo una decena": a one-decade flow, tagged rosary_type 'decena' so
  // it stays out of the full-rosary funnel.
  const [singleDecade, setSingleDecade] = useState(false)
  const singleDecadeRef = useRef(false)
  const [inicioTradicional, setInicioTradicional] = useState<boolean>(() => readBool('rv_v2_inicio_tradicional', false))
  const [fatimaJaculatoria, setFatimaJaculatoria] = useState<boolean>(() => readBool('rv_v2_fatima', false))
  const [ofrecerLetanias, setOfrecerLetanias] = useState<boolean>(() => readBool('rv_v2_letanias', true))
  const [ofrecerPapa, setOfrecerPapa] = useState<boolean>(() => readBool('rv_v2_papa', true))
  useEffect(() => { try { localStorage.setItem('rv_v2_inicio_tradicional', inicioTradicional ? '1' : '0') } catch { /* noop */ } }, [inicioTradicional])
  useEffect(() => { try { localStorage.setItem('rv_v2_fatima', fatimaJaculatoria ? '1' : '0') } catch { /* noop */ } }, [fatimaJaculatoria])
  useEffect(() => { try { localStorage.setItem('rv_v2_letanias', ofrecerLetanias ? '1' : '0') } catch { /* noop */ } }, [ofrecerLetanias])
  useEffect(() => { try { localStorage.setItem('rv_v2_papa', ofrecerPapa ? '1' : '0') } catch { /* noop */ } }, [ofrecerPapa])

  const [screen, setScreen] = useState<Screen>(() => {
    const fromPath = typeof window !== 'undefined' ? screenFromPath(window.location.pathname) : null
    if (fromPath) return fromPath
    const deep = typeof window !== 'undefined' ? v2DeepLinkScreen() : null
    if (deep) return deep
    return { kind: 'splash' }
  })
  const [isFadingOut, setIsFadingOut] = useState(false)
  const pendingRef = useRef<Screen | null>(null)
  const timeoutRef = useRef<number | null>(null)
  const [showPrayerExpanded, setShowPrayerExpanded] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      const raw = window.localStorage.getItem('rv_prayer_expanded')
      if (raw === '1') return true
      if (raw === '0') return false
      return false
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('rv_prayer_expanded', showPrayerExpanded ? '1' : '0')
    } catch {
      return
    }
  }, [showPrayerExpanded])

  const [showMeditaciones, setShowMeditaciones] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    try {
      const raw = window.localStorage.getItem('rv_show_meditaciones')
      if (raw === '0') return false
      return true
    } catch {
      return true
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('rv_show_meditaciones', showMeditaciones ? '1' : '0')
    } catch {
      return
    }
  }, [showMeditaciones])

  const [v2PapaOpen, setV2PapaOpen] = useState(false)
  const prayerFold = useCollapsedPrayers()
  // Celular: rezar con el rosario a la vista y sin el texto de las oraciones.
  const [simpleMode, setSimpleMode] = useState<boolean>(() => readBool('rv_simple_mode', false))
  useEffect(() => { try { localStorage.setItem('rv_simple_mode', simpleMode ? '1' : '0') } catch { /* noop */ } }, [simpleMode])
  const [roseBurst, setRoseBurst] = useState(0)
  const replayRoses = () => setRoseBurst((n) => n + 1)

  const [idioma, setIdioma] = useState<'es' | 'en'>(() => {
    if (typeof window === 'undefined') return 'es'
    try {
      const raw = window.localStorage.getItem('rv_idioma')
      if (raw === 'en') return 'en'
      if (raw === 'es' || raw === 'la') return 'es'
      // No saved preference: detect from browser language
      const lang = navigator.language ?? ''
      if (lang.startsWith('en')) return 'en'
      return 'es'
    } catch {
      return 'es'
    }
  })

  const activeSteps = useMemo(() => {
    const list = singleDecade ? buildStepsSingleDecade() : buildStepsV2({ inicioTradicional })
    return idioma === 'en' ? translateStepsEn(list) : list
  }, [inicioTradicional, singleDecade, idioma])

  // Analytics (GA4): refs de estado del intento, trackEvent, startAttempt y los
  // efectos de abandono/reanudación. navigate() dispara los milestones usando
  // estos refs y trackEvent.
  const {
    trackEvent,
    trackSimpleModeToggle,
    startAttempt,
    firedMilestonesRef,
    rosaryTypeRef,
    rosaryStartTimeRef,
  } = useRosaryAnalytics({ mystery, idioma, activeSteps, screen, simpleMode })

  const [latinPrayers, setLatinPrayers] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      // Migrate legacy 'la' idioma setting
      if (window.localStorage.getItem('rv_idioma') === 'la') return true
      return window.localStorage.getItem('rv_latin_prayers') === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('rv_latin_prayers', latinPrayers ? '1' : '0')
    } catch {
      return
    }
  }, [latinPrayers])

  const [textSize, setTextSize] = useState<number>(() => {
    const saved = localStorage.getItem('rv-text-size')
    return saved ? parseInt(saved, 10) : 2
  })

  useEffect(() => {
    const sizes = ['18px', '20px', '24px', '28px']
    document.documentElement.style.setProperty('--rv-prayer-size', sizes[textSize - 1])
    try { localStorage.setItem('rv-text-size', String(textSize)) } catch { /* noop */ }
  }, [textSize])

  function prayerText(itemId: string | undefined, originalText: string | undefined): string {
    if (!itemId || !originalText) return originalText ?? ''
    if (latinPrayers) {
      if (itemId === 'padre-nuestro') return PATER_NOSTER_TEXT
      if (itemId.startsWith('avemaria-')) return AVE_MARIA_LATIN_TEXT
      if (itemId === 'gloria') return GLORIA_LATIN_TEXT
      if (itemId === 'fatima') return ORATIO_FATIMAE_LATIN_TEXT
      return originalText
    }
    if (idioma === 'en') {
      if (itemId === 'padre-nuestro') return OUR_FATHER_EN_TEXT
      if (itemId.startsWith('avemaria-')) return HAIL_MARY_EN_TEXT
      if (itemId === 'gloria') return GLORY_BE_EN_TEXT
      if (itemId === 'fatima') return FATIMA_PRAYER_EN_TEXT
      return originalText
    }
    return originalText
  }

  // Review deep link ?flow=v2&screen=ajustes opens the settings menu on mount.
  const [globalMenuOpen, setGlobalMenuOpen] = useState(() => {
    try {
      const q = new URLSearchParams(window.location.search)
      return q.get('flow') === 'v2' && q.get('screen') === 'ajustes'
    } catch { return false }
  })
  const [menuTab, setMenuTab] = useState<MenuTab>('ajustes')
  const openMenu = (tab: MenuTab) => { setMenuTab(tab); setGlobalMenuOpen(true) }

  useEffect(() => {
    if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') {
      document.title = 'Coronilla de la Divina Misericordia - Rosario Virtual'
    } else if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') {
      document.title = 'Rosario de los Siete Dolores - Rosario Virtual'
    } else if (screen.kind === 'oraciones') {
      document.title = 'Otras oraciones - Rosario Virtual'
    } else if (screen.kind === 'videos') {
      document.title = 'Rosario en video - Rosario Virtual'
    } else {
      document.title = 'Rosario Virtual - Reza el Rosario y la Coronilla de la Divina Misericordia'
    }
  }, [screen])

  // Cada pantalla arranca arriba: en celulares chicos la home se scrollea para llegar a "Otras oraciones".
  useEffect(() => { document.documentElement.scrollTop = 0 }, [screen.kind])

  useEffect(() => {
    const currentPath = window.location.pathname
    const target = screenPath(screen)
    const current = screenFromPath(currentPath)
    const currentSuffix = current ? screenPath(current) : null
    if (target === currentSuffix) return
    const base = (currentSuffix ? currentPath.slice(0, -currentSuffix.length) : currentPath).replace(/\/$/, '')
    window.history.pushState(null, '', target ? `${base}${target}` : base || '/')
  }, [screen])

  useEffect(() => {
    const handler = () => {
      const fromPath = screenFromPath(window.location.pathname)
      if (fromPath) {
        setScreen(fromPath)
      } else {
        leaveSingleDecade()
        setScreen({ kind: 'splash' })
      }
    }
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])

  // Desktop: spacebar sums an Ave María / advances a step.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.key !== ' ') return
      if (globalMenuOpen) return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (screen.kind === 'step') { e.preventDefault(); advance() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, globalMenuOpen])

  const beadsModel = (() => {
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'siete-dolores' &&
      screen.stepIndex >= 2 && screen.stepIndex <= 4
    ) {
      const beadKinds: Array<'large' | 'normal'> = ['normal', 'normal', 'normal']
      return {
        total: 3,
        completed: screen.stepIndex - 2,
        currentIndex: screen.stepIndex - 2,
        beadKinds,
      }
    }

    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'siete-dolores' &&
      screen.stepIndex >= 6 && screen.stepIndex <= 82
    ) {
      const prayerInDolor = (screen.stepIndex - 6) % 11
      if (prayerInDolor >= 2 && prayerInDolor <= 9) {
        const beadInDolor = prayerInDolor - 2
        const beadKinds: Array<'large' | 'normal'> = [
          'large',
          ...Array.from({ length: 7 }, (): 'normal' => 'normal'),
        ]
        return {
          total: beadKinds.length,
          completed: beadInDolor,
          currentIndex: beadInDolor,
          beadKinds,
        }
      }
    }

    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'divina-misericordia' &&
      screen.stepIndex >= 4 &&
      screen.stepIndex <= 58
    ) {
      const beadInDecade = (screen.stepIndex - 4) % 11
      const beadKinds: Array<'large' | 'normal'> = [
        'large',
        ...(Array.from({ length: 10 }, () => 'normal') as 'normal'[]),
      ]
      return {
        total: beadKinds.length,
        completed: beadInDecade,
        currentIndex: beadInDecade,
        beadKinds,
      }
    }

    return null
  })()


  function computeNext(prev: Screen): Screen {
    if (prev.kind === 'splash') return { kind: 'step', stepIndex: 0, sequenceIndex: 0 }
    if (prev.kind === 'done' || prev.kind === 'oraciones' || prev.kind === 'videos') return prev
    if (prev.kind === 'standalone') {
      const maxIndex =
        prev.prayerId === 'letanias'
          ? letaniasVirgen.items.length - 1
          : prev.prayerId === 'divina-misericordia'
            ? 63
            : prev.prayerId === 'siete-dolores'
              ? 86
              : 5
      if (prev.prayerId === 'divina-misericordia') {
        const completedDecadeEnds = [14, 25, 36, 47, 58]
        if (completedDecadeEnds.includes(prev.stepIndex)) {
          const decadeNumber = completedDecadeEnds.indexOf(prev.stepIndex) + 1
          trackEvent('rosary_progress', { step_number: decadeNumber, mystery_name: 'Coronilla de la Divina Misericordia' })
        }
      }
      if (prev.prayerId === 'siete-dolores') {
        const completedDolorEnds = [16, 27, 38, 49, 60, 71, 82]
        if (completedDolorEnds.includes(prev.stepIndex)) {
          const dolorNumber = completedDolorEnds.indexOf(prev.stepIndex) + 1
          trackEvent('rosary_progress', { step_number: dolorNumber, mystery_name: 'Rosario de los Siete Dolores' })
        }
      }
      if (prev.stepIndex >= maxIndex) {
        if (prev.prayerId === 'divina-misericordia') {
          trackEvent('rosary_complete', { type: 'coronilla', mystery_name: 'Coronilla de la Divina Misericordia' })
        }
        if (prev.prayerId === 'siete-dolores') {
          trackEvent('rosary_complete', { type: 'siete_dolores', mystery_name: 'Rosario de los Siete Dolores' })
        }
        return { kind: 'splash' }
      }
      return { kind: 'standalone', prayerId: prev.prayerId, stepIndex: prev.stepIndex + 1 }
    }

    const step = activeSteps[prev.stepIndex]
    if (!step) return { kind: 'done' }

    if (step.kind === 'sequence') {
      const nextSequenceIndex = prev.sequenceIndex + 1
      if (nextSequenceIndex < step.sequence.items.length) {
        return { kind: 'step', stepIndex: prev.stepIndex, sequenceIndex: nextSequenceIndex }
      }
      const misterioIds = ['primer-misterio', 'segundo-misterio', 'tercer-misterio', 'cuarto-misterio', 'quinto-misterio']
      if (misterioIds.includes(step.id)) {
        trackEvent('rosary_progress', { step_number: misterioIds.indexOf(step.id) + 1, mystery_name: mystery.label })
      }
      const nextStepIndex = prev.stepIndex + 1
      if (nextStepIndex >= activeSteps.length) {
        return { kind: 'done' }
      }
      return { kind: 'step', stepIndex: nextStepIndex, sequenceIndex: 0 }
    }

    const nextStepIndex = prev.stepIndex + 1
    if (nextStepIndex >= activeSteps.length) {
      return { kind: 'done' }
    }
    return { kind: 'step', stepIndex: nextStepIndex, sequenceIndex: 0 }
  }

  function computePrev(prev: Screen): Screen {
    if (prev.kind === 'splash') return prev
    if (prev.kind === 'oraciones' || prev.kind === 'videos') return { kind: 'splash' }
    if (prev.kind === 'done' && prev.video) return { kind: 'videos' }
    if (prev.kind === 'done') return { kind: 'step', stepIndex: activeSteps.length - 1, sequenceIndex: 0 }
    if (prev.kind === 'standalone') {
      if (prev.stepIndex <= 0) return { kind: 'splash' }
      return { kind: 'standalone', prayerId: prev.prayerId, stepIndex: prev.stepIndex - 1 }
    }

    const step = activeSteps[prev.stepIndex]
    if (!step) return { kind: 'splash' }

    if (step.kind === 'sequence' && prev.sequenceIndex > 0) {
      return { kind: 'step', stepIndex: prev.stepIndex, sequenceIndex: prev.sequenceIndex - 1 }
    }

    const prevStepIndex = prev.stepIndex - 1
    if (prevStepIndex < 0) return { kind: 'splash' }

    const prevStep = activeSteps[prevStepIndex]
    if (!prevStep) return { kind: 'splash' }

    if (prevStep.kind === 'sequence') {
      return {
        kind: 'step',
        stepIndex: prevStepIndex,
        sequenceIndex: Math.max(0, prevStep.sequence.items.length - 1),
      }
    }

    return { kind: 'step', stepIndex: prevStepIndex, sequenceIndex: 0 }
  }

  // Lo que se muestra en la pantalla final: los misterios del video, si rezó con uno.
  const finalVideo = screen.kind === 'done' ? screen.video : undefined
  const shownMystery = finalVideo ? MYSTERIES[finalVideo] : mystery

  const trackSubscribe = () => trackEvent('youtube_subscribe_click', {
    mystery_name: shownMystery.label,
    subscribe_source: screen.kind === 'videos' ? 'videos' : finalVideo ? 'final_video' : 'final',
  })

  function openVideos() {
    trackEvent('youtube_video_click', { mystery_name: mystery.label })
    navigate({ kind: 'videos' })
  }

  // Los eventos del video van con rosary_type 'video', aparte de los del rezo guiado.
  function trackVideoPlay(id: MysteryId) {
    rosaryTypeRef.current = 'video'
    trackEvent('youtube_video_play', { mystery_name: MYSTERIES[id].label })
  }

  function finishVideo(id: MysteryId) {
    trackEvent('youtube_video_complete', { mystery_name: MYSTERIES[id].label })
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => { /* noop */ })
    leaveSingleDecade()
    rosaryStartTimeRef.current = null // la pantalla final dice 20 minutos, lo que dura el video
    navigate({ kind: 'done', video: id })
  }

  function navigate(next: Screen) {
    if (pendingRef.current || isFadingOut) return

    if (screen.kind === 'splash') {
      firedMilestonesRef.current.clear()
      if (next.kind === 'step') startAttempt(singleDecadeRef.current ? 'decena' : 'santo_rosario')
    }

    // Santo Rosario milestones — fired on arrival so they don't depend on a final tap
    if (next.kind === 'step') {
      const nextId = activeSteps[next.stepIndex]?.id
      const fireOnce = (key: string, name: string, params: Record<string, string | number>) => {
        if (firedMilestonesRef.current.has(key)) return
        firedMilestonesRef.current.add(key)
        trackEvent(name, params)
      }
      if (nextId === 'primer-misterio' && !singleDecadeRef.current) {
        // Opening just finished, before the 1st mystery. step_number:0 separates
        // "lost in the opening" from "lost in the first decade" in the funnel.
        // The single-decade flow has no opening, so it never fires this.
        fireOnce('initial-prayers', 'rosary_progress', { step_number: 0, mystery_name: mystery.label })
      } else if (nextId === 'la-salve') {
        // The 5th mystery just finished — the meaningful "prayed the rosary" milestone
        fireOnce('mysteries', 'rosary_mysteries_complete', { mystery_name: mystery.label })
        // La Salve es la pantalla de cierre, así que rosary_reached_closing se
        // dispara acá, una sola vez por intento.
        fireOnce('closing', 'rosary_reached_closing', { mystery_name: mystery.label })
      }
    }

    // The rosary completes when the Cierre (Salve) is done, before the Final
    // screen. The litany/Pope extras are offered after this, so they can't change
    // whether the rosary counted as complete.
    // El video no cuenta como rosary_complete: tiene su propio evento.
    if (next.kind === 'done' && !next.video) {
      if (!firedMilestonesRef.current.has('complete')) {
        firedMilestonesRef.current.add('complete')
        // rosary_type (centralized) is 'decena' for the single-decade flow, so the
        // funnel can exclude it from full-rosary completions.
        trackEvent('rosary_complete', { type: rosaryTypeRef.current ?? 'santo_rosario', mystery_name: mystery.label })
      }
    }

    pendingRef.current = next
    setIsFadingOut(true)

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => {
      const target = pendingRef.current
      pendingRef.current = null
      if ((target ?? next).kind === 'splash') leaveSingleDecade()
      setScreen(target ?? next)
      setIsFadingOut(false)
    }, 300)
  }

  // Empieza una oración desde el menú o la página de oraciones. El menú se puede
  // abrir en medio de otro rezo, así que el intento nuevo se cuenta desde cualquier pantalla.
  function openPrayer(prayerId: StandalonePrayerId, source: 'menu' | 'oraciones') {
    if (pendingRef.current || isFadingOut) return
    firedMilestonesRef.current.clear()
    if (prayerId === 'divina-misericordia') startAttempt('coronilla')
    else if (prayerId === 'siete-dolores') startAttempt('siete_dolores')
    else if (prayerId === 'letanias') {
      rosaryTypeRef.current = 'letanias'
      trackEvent('litany_start', { litany_source: source })
    }
    navigate({ kind: 'standalone', prayerId, stepIndex: 0 })
  }

  function advance() {
    navigate(computeNext(screen))
  }

  // Back on the home screen, "Iniciar Rosario" must start the full rosary again.
  function leaveSingleDecade() {
    singleDecadeRef.current = false
    setSingleDecade(false)
  }

  function restart() {
    pendingRef.current = null
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    setIsFadingOut(false)
    firedMilestonesRef.current.clear()
    leaveSingleDecade()
    setScreen({ kind: 'splash' })
  }

  // Home → "Rezar solo una decena": first mystery of the day, then the Final.
  function startSingleDecade() {
    singleDecadeRef.current = true
    setSingleDecade(true)
    firedMilestonesRef.current.clear()
    navigate({ kind: 'step', stepIndex: 0, sequenceIndex: 0 })
  }

  // Optional prayers offered on the Final screen (the rosary already counted
  // as complete). Litany reuses the existing standalone; the Pope intention is a
  // small inline panel (Our Father + Hail Mary + Gloria) so it needs no new route.
  function startLitanyFromFinal() {
    trackEvent('litany_start', { litany_source: finalVideo ? 'video' : 'rosario' })
    navigate({ kind: 'standalone', prayerId: 'letanias', stepIndex: 0 })
  }
  function openPapaIntentions() {
    trackEvent('papa_intentions_start', { source: finalVideo ? 'video' : 'rosario' })
    setV2PapaOpen(true)
  }

  function stepIndexById(id: string) {
    return activeSteps.findIndex((s) => s.id === id)
  }

  function goToStepId(id: string) {
    if (finalVideo) return // rezó con el video: no hay un rezo guiado al que volver
    const idx = stepIndexById(id)
    if (idx < 0) return
    navigate({ kind: 'step', stepIndex: idx, sequenceIndex: 0 })
  }

  function back() {
    navigate(computePrev(screen))
  }

  // "Inicio tradicional" agrega pasos al principio: si se cambia en medio del
  // Rosario hay que seguir en la misma oración, no en el mismo número de paso.
  const changeInicioTradicional: typeof setInicioTradicional = (value) => {
    const next = typeof value === 'function' ? value(inicioTradicional) : value
    setInicioTradicional(next)
    if (screen.kind !== 'step' || singleDecade) return
    const id = activeSteps[screen.stepIndex]?.id
    const stepIndex = buildStepsV2({ inicioTradicional: next }).findIndex((s) => s.id === id)
    setScreen(stepIndex < 0 ? { kind: 'step', stepIndex: 0, sequenceIndex: 0 } : { ...screen, stepIndex })
  }

  // Dónde va la oración standalone, para la banda superior en celular.
  const standaloneLabel = (() => {
    if (screen.kind !== 'standalone') return ''
    const en = idioma === 'en'
    const si = screen.stepIndex
    if (screen.prayerId === 'letanias') return en ? 'Litany of the Virgin' : 'Letanías a la Virgen'
    if (screen.prayerId === 'salve') return en ? 'Hail Holy Queen' : 'La Salve'
    const [first, last, total] = screen.prayerId === 'divina-misericordia' ? [4, 58, 5] : [6, 82, 7]
    if (si < first) return en ? 'Opening prayers' : 'Oraciones iniciales'
    if (si > last) return en ? 'Closing' : 'Cierre'
    const n = Math.floor((si - first) / 11) + 1
    if (screen.prayerId === 'siete-dolores') return en ? `Sorrow ${n} of ${total}` : `Dolor ${n} de ${total}`
    return en ? `Decade ${n} of ${total}` : `Decena ${n} de ${total}`
  })()

  // ── Desktop step view helpers ──────────────────────────────────
  const mysteryStepImages: Record<MysteryId, string[]> = {
    gozosos:   [anunciacionJpg, visitaJpg, nacimientoJpg, presentacionTemploJpg, perdidoHalladoTemploJpg],
    dolorosos: [oracionHuertoJpg, flagelacionJpg, coronacionJpg, cruzACuestasJpg, crucifixionJpg],
    gloriosos: [resurreccionJpg, ascencionJpg, pentecostesJpg, asuncionVirgenJpg, coronacionVirgenJpg],
    luminosos: [bautismoJpg, bodasDeCanaJpg, reinoDiosJpg, transfiguracionJpg, eucaristiaJpg],
  }
  // Optional panoramic crop per mystery for the mobile decade (imagen_mobile).
  // When absent we fall back to the normal scene image with object-fit: cover.
  const mysteryStepImagesMobile: Partial<Record<MysteryId, (string | undefined)[]>> = {
    gozosos: [gozoso1MobileJpg, gozoso2MobileJpg, gozoso3MobileJpg, gozoso4MobileJpg, gozoso5MobileJpg],
    dolorosos: [doloroso1MobileJpg, doloroso2MobileJpg, doloroso3MobileJpg, doloroso4MobileJpg, doloroso5MobileJpg],
    gloriosos: [glorioso1MobileJpg, glorioso2MobileJpg, glorioso3MobileJpg, glorioso4MobileJpg, glorioso5MobileJpg],
    luminosos: [luminoso1MobileJpg, luminoso2MobileJpg, luminoso3MobileJpg, luminoso4MobileJpg, luminoso5MobileJpg],
  }
  const v2DecadeImage = (num: number): string =>
    mysteryStepImagesMobile[mystery.id]?.[num - 1] ?? mysteryStepImages[mystery.id][num - 1]

  // Fill model for the Divine Mercy chaplet (prayed on a normal rosary).
  // steps 4..58 map directly onto the 55 loop beads (5 × [Eternal Father + 10 beads]).
  const dmModel = (() => {
    const loop: BeadState[] = Array(55).fill('todo')
    let cross: BeadState = 'todo'
    const tail: BeadState[] = ['todo', 'todo', 'todo', 'todo']
    let medal: BeadState = 'todo'

    if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') {
      const si = screen.stepIndex
      if (si > 58) {
        loop.fill('done')
      } else if (si >= 4) {
        const cur = si - 4
        for (let k = 0; k < 55; k++) loop[k] = k < cur ? 'done' : k === cur ? 'active' : 'todo'
      }
      if (si >= 1) cross = 'done' // after the Sign of the Cross
      if (si >= 4) {
        tail[0] = tail[1] = tail[2] = tail[3] = 'done'; medal = 'done'
      } else {
        // opening prayers (Creed, Hail Mary, Glory Be) fill the pendant upward
        if (si >= 2) tail[3] = 'done'
        if (si >= 3) tail[2] = 'done'
      }
    }

    return { loop, medal, tail, cross }
  })()

  // Fill model for the Seven Sorrows chaplet.
  // 7 dolores × 8 beads (1 PN + 7 AM) = 56 → capped at 55 (last dolor has 7 AM).
  // Large beads every 8th position (i % 8 === 0) = the Padre Nuestro of each dolor.
  const sdModel = (() => {
    const loop: BeadState[] = Array(55).fill('todo')
    let cross: BeadState = 'todo'
    const tail: BeadState[] = ['todo', 'todo', 'todo', 'todo']
    let medal: BeadState = 'todo'

    if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') {
      const si = screen.stepIndex
      if (si >= 1) cross = 'done'
      if (si >= 3) tail[2] = 'done'
      if (si >= 4) tail[1] = 'done'
      if (si >= 5) tail[0] = 'done'
      if (si >= 6) medal = 'done'

      if (si >= 83) {
        loop.fill('done')
        medal = 'done'
        tail[0] = tail[1] = tail[2] = 'done'
      } else if (si >= 6 && si <= 82) {
        const dolorIdx = Math.floor((si - 6) / 11)
        const prayerInDolor = (si - 6) % 11

        // Mark all completed dolores as done
        for (let k = 0; k < Math.min(dolorIdx * 8, 55); k++) loop[k] = 'done'

        const base = dolorIdx * 8
        if (prayerInDolor <= 2) {
          // scripture, reza, padre nuestro → large bead active
          if (base < 55) loop[base] = 'active'
        } else if (prayerInDolor >= 3 && prayerInDolor <= 9) {
          if (base < 55) loop[base] = 'done'
          const aveBead = base + (prayerInDolor - 2)
          for (let k = base + 1; k < aveBead && k < 55; k++) loop[k] = 'done'
          if (aveBead < 55) loop[aveBead] = 'active'
        } else {
          for (let k = base; k < Math.min(base + 8, 55); k++) loop[k] = 'done'
        }
      }
    }

    return { loop, medal, tail, cross }
  })()

  // Portada vertical (3:4) por grupo de misterios, para la home.
  const portadaV2 = {
    gozosos: portadaGozososJpg,
    dolorosos: portadaDolorososJpg,
    gloriosos: portadaGloriososJpg,
    luminosos: portadaLuminososJpg,
  }[mystery.id]

  const mysteryLabelEn = MYSTERY_LABELS_EN[mystery.id]

  const todayLabel = useMemo(() => {
    const d = new Date()
    const dayNames = idioma === 'en'
      ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      : ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
    const monthNames = idioma === 'en'
      ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
      : ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
    return `${dayNames[d.getDay()].toUpperCase()} · ${d.getDate()} ${monthNames[d.getMonth()].toUpperCase()}`
  }, [idioma])

  // Botón de la barra inferior de las oraciones standalone en mobile.
  const bottomActionLabel = (() => {
    const labelFinish = idioma === 'en' ? 'Finish' : 'Finalizar'
    const labelNext = idioma === 'en' ? 'Next' : 'Siguiente'
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'divina-misericordia' &&
      screen.stepIndex === 63
    ) {
      return labelFinish
    }
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'siete-dolores' &&
      screen.stepIndex === 86
    ) {
      return labelFinish
    }
    return labelNext
  })()

  return (
    <>
    {/* ── Desktop Rosary Layout (3 columns) ───────────────────────── */}
    {screen.kind === 'step' || screen.kind === 'done' ? (() => {
      const dStep = screen.kind === 'step' ? activeSteps[screen.stepIndex] : undefined
      const dSeg = screen.kind === 'done' ? 7 : v2SegmentOf(dStep?.id)
      const dNum = dSeg >= 1 && dSeg <= 5 ? dSeg : 0
      const dBeads = screen.kind === 'step' ? Math.min(screen.sequenceIndex, 10) : 0
      const dElapsed = rosaryStartTimeRef.current ? Math.max(1, Math.round((Date.now() - rosaryStartTimeRef.current) / 60000)) : 20
      return (
        <RosaryV2Desktop
          kind={screen.kind}
          stepIndex={screen.kind === 'step' ? screen.stepIndex : 0}
          sequenceIndex={screen.kind === 'step' ? screen.sequenceIndex : 0}
          activeSteps={activeSteps}
          idioma={idioma}
          mysteryId={shownMystery.id}
          mysteryLabel={idioma === 'en' ? MYSTERY_LABELS_EN[shownMystery.id] : shownMystery.label}
          mysteryImages={mysteryStepImages[shownMystery.id]}
          cita={dNum > 0 ? (CITAS_BIBLICAS[mystery.id]?.[dNum] ?? '') : ''}
          meditation={dNum > 0 && showMeditaciones ? meditacionAt(idioma, mystery.id, dNum, dBeads) : null}
          elapsed={dElapsed}
          showMeditaciones={showMeditaciones}
          fatimaJaculatoria={fatimaJaculatoria}
          ofrecerLetanias={ofrecerLetanias}
          ofrecerPapa={ofrecerPapa}
          singleDecade={singleDecade}
          prayerFold={prayerFold}
          prayerText={prayerText}
          onAdvance={advance}
          onBack={back}
          onGoToStepId={goToStepId}
          onRestart={restart}
          onRose={replayRoses}
          onSubscribe={trackSubscribe}
          onStartLitany={startLitanyFromFinal}
          onOpenPapa={openPapaIntentions}
          papaOpen={v2PapaOpen}
          onClosePapa={() => setV2PapaOpen(false)}
          onMenu={() => openMenu('ajustes')}
        />
      )
    })() : null}

    {/* ── Mobile Rosary — pantalla completa, fuera del contenedor animado ─── */}
    {screen.kind === 'step' || screen.kind === 'done' ? (
      <RosaryV2Mobile
        screen={screen}
        activeSteps={activeSteps}
        mystery={shownMystery}
        idioma={idioma}
        singleDecade={singleDecade}
        ofrecerLetanias={ofrecerLetanias}
        ofrecerPapa={ofrecerPapa}
        fatimaJaculatoria={fatimaJaculatoria}
        showMeditaciones={showMeditaciones}
        v2PapaOpen={v2PapaOpen}
        setV2PapaOpen={setV2PapaOpen}
        rosaryStartTimeRef={rosaryStartTimeRef}
        prayerFold={prayerFold}
        simpleMode={simpleMode}
        onToggleSimpleMode={() => {
          setSimpleMode(!simpleMode)
          trackSimpleModeToggle(!simpleMode)
        }}
        prayerText={prayerText}
        v2DecadeImage={v2DecadeImage}
        isFadingOut={isFadingOut}
        advance={advance}
        back={back}
        restart={restart}
        onRose={replayRoses}
        onSubscribe={trackSubscribe}
        startLitanyFromFinal={startLitanyFromFinal}
        openPapaIntentions={openPapaIntentions}
        onMenu={() => openMenu('ajustes')}
      />
    ) : null}

    {screen.kind === 'done' ? <RoseConfetti burst={roseBurst} /> : null}

    {/* ── Desktop Splash Layout ────────────────────────────── */}
    {screen.kind === 'splash' ? (
      <DesktopSplash
        coverImgSrc={portadaV2}
        idioma={idioma}
        mysteryLabelEn={mysteryLabelEn}
        mystery={mystery}
        todayLabel={todayLabel}
        advance={advance}
        startSingleDecade={startSingleDecade}
        openMenu={openMenu}
        onOpenOraciones={() => navigate({ kind: 'oraciones' })}
        onOpenVideo={openVideos}
      />
    ) : null}

    {screen.kind === 'oraciones' ? (
      <OracionesDesktop idioma={idioma} onSelect={(id) => openPrayer(id, 'oraciones')} onBack={back} />
    ) : null}

    {screen.kind === 'videos' ? (
      <Videos
        mysteryId={mystery.id}
        isToday={!isManuallySelected}
        onBack={back}
        onPlay={trackVideoPlay}
        onEnd={finishVideo}
        onSubscribe={trackSubscribe}
      />
    ) : null}

    {/* ── Desktop Divine Mercy Layout (3 columns) ─────────────── */}
    {screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia' ? (
      <DesktopDivinaMisericordia
        stepIndex={screen.stepIndex}
        idioma={idioma}
        latinPrayers={latinPrayers}
        isFadingOut={isFadingOut}
        dmModel={dmModel}
        advance={advance}
        back={back}
        setGlobalMenuOpen={() => openMenu('ajustes')}
      />
    ) : null}

    {/* ── Desktop Siete Dolores Layout (3 columns) ─────────────── */}
    {screen.kind === 'standalone' && screen.prayerId === 'siete-dolores' ? (
      <DesktopSieteDolores
        stepIndex={screen.stepIndex}
        latinPrayers={latinPrayers}
        isFadingOut={isFadingOut}
        sdModel={sdModel}
        advance={advance}
        back={back}
        setGlobalMenuOpen={() => openMenu('ajustes')}
      />
    ) : null}

    <AppShell>
      {screen.kind === 'standalone' ? (
        <>
          <HeaderBand left={standaloneLabel} idioma={idioma} onMenu={() => openMenu('ajustes')} className="fixed inset-x-0 top-0 z-20" />
          <div className="h-3" aria-hidden="true" />
        </>
      ) : null}
      <motion.div
        key={
          screen.kind === 'step'
            ? `step-${screen.stepIndex}-${screen.sequenceIndex}`
            : screen.kind
        }
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
        transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
        className="flex flex-col gap-6"
      >
          {screen.kind === 'splash' ? (
            <Splash
              mysteryId={mystery.id}
              mysteryLabel={idioma === 'en' ? mysteryLabelEn : mystery.label}
              mysteryDays={idioma === 'en' ? {
                gozosos: 'Mondays and Saturdays',
                dolorosos: 'Tuesdays and Fridays',
                gloriosos: 'Wednesdays and Sundays',
                luminosos: 'Thursdays',
              }[mystery.id] : mystery.days}
              coverImg={portadaV2}
              onStart={advance}
              onStartSingleDecade={startSingleDecade}
              isManuallySelected={isManuallySelected}
              onOpenOraciones={() => navigate({ kind: 'oraciones' })}
              onOpenVideo={openVideos}
              idioma={idioma}
            />
          ) : null}

          {screen.kind === 'oraciones' ? (
            <OracionesMobile idioma={idioma} onSelect={(id) => openPrayer(id, 'oraciones')} onBack={back} />
          ) : null}

          {screen.kind === 'standalone' ? (
            <MobileStandalone
              screen={screen}
              idioma={idioma}
              latinPrayers={latinPrayers}
              showPrayerExpanded={showPrayerExpanded}
              setShowPrayerExpanded={setShowPrayerExpanded}
              advance={advance}
              restart={restart}
            />
          ) : null}
      </motion.div>

      {/* Hamburger on splash screen only — during prayer it lives in the HeaderBand */}
      {screen.kind === 'splash' ? (
        <button
          type="button"
          onClick={() => openMenu('ajustes')}
          className="fixed right-4 top-4 z-40 p-2 text-[var(--rv-ink-muted)] hover:text-[var(--rv-ink)] md:hidden"
          aria-label={idioma === 'en' ? 'Menu' : 'Menú'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      ) : null}

      {/* Global menu — full-viewport drawer on mobile, dropdown popover on desktop */}
      <GlobalMenu
        open={globalMenuOpen}
        idioma={idioma}
        setIdioma={setIdioma}
        latinPrayers={latinPrayers}
        setLatinPrayers={setLatinPrayers}
        textSize={textSize}
        setTextSize={setTextSize}
        showMeditaciones={showMeditaciones}
        setShowMeditaciones={setShowMeditaciones}
        tab={menuTab}
        setTab={setMenuTab}
        setGlobalMenuOpen={setGlobalMenuOpen}
        mystery={mystery}
        setMystery={setMystery}
        setIsManuallySelected={setIsManuallySelected}
        screen={screen}
        navigate={navigate}
        onSelectPrayer={(id) => openPrayer(id, 'menu')}
        inicioTradicional={inicioTradicional}
        setInicioTradicional={changeInicioTradicional}
        fatimaJaculatoria={fatimaJaculatoria}
        setFatimaJaculatoria={setFatimaJaculatoria}
        ofrecerLetanias={ofrecerLetanias}
        setOfrecerLetanias={setOfrecerLetanias}
        ofrecerPapa={ofrecerPapa}
        setOfrecerPapa={setOfrecerPapa}
      />

      {screen.kind === 'standalone' ? (
        <div className={`fixed bottom-0 left-0 right-0${(screen.prayerId === 'divina-misericordia' || screen.prayerId === 'siete-dolores') ? ' md:hidden' : ''}`}>
          <div className="w-full rounded-t-3xl border-t border-[rgba(26,26,26,0.10)] bg-white/90 shadow-2xl backdrop-blur">
            <div
              className="mx-auto w-full max-w-xl px-5 pt-5"
              style={{ paddingBottom: 'calc(14px + env(safe-area-inset-bottom))' }}
            >
              {beadsModel ? (
                <div className="mb-10 pt-1">
                  <div className="px-2">
                    <RosaryRail
                      total={beadsModel.total}
                      completed={beadsModel.completed}
                      currentIndex={beadsModel.currentIndex}
                      beadKinds={beadsModel.beadKinds}
                    />
                  </div>
                </div>
              ) : null}

              <button
                type="button"
                onClick={advance}
                className="w-full rounded-2xl bg-[var(--rv-gold)] px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg"
              >
                {bottomActionLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </AppShell>
    </>
  )
}
