import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import AppShell from './components/AppShell'
import BeadTrail from './components/BeadTrail'
import PrayerCard from './components/PrayerCard'
import RosaryRail from './components/RosaryRail'
import { type BeadState } from './components/RosaryProgress'
import Splash from './components/Splash'
import cruzPng from './assets/cruz.png'
import misteriosDolorososJpg from './assets/misterios-dolorosos.jpg'
import misteriosGloriososJpg from './assets/misterios-gloriosos.jpg'
import misteriosGozososJpg from './assets/misterios-gozosos.jpg'
import misteriosLuminososJpg from './assets/misterios-luminosos.jpg'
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
import { getMysteryOfDay, MYSTERIES, type MysteryId } from './data/mystery'
import { steps, buildStepsV2, buildStepsSingleDecade } from './data/prayerSteps'
import { type Screen, v2DeepLinkScreen } from './screen'
import GlobalMenu from './components/GlobalMenu'
import { resolveFlow } from './flow'
import { useRosaryAnalytics } from './hooks/useRosaryAnalytics'
import { V2_WEEKDAYS, v2SegmentOf } from './v2shared'
import RosaryV2Desktop from './components/v2/RosaryV2Desktop'
import RosaryV2Mobile from './components/v2/RosaryV2Mobile'
import DesktopSplash from './components/desktop/DesktopSplash'
import DesktopEnd from './components/desktop/DesktopEnd'
import DesktopStep from './components/desktop/DesktopStep'
import DesktopDivinaMisericordia from './components/desktop/DesktopDivinaMisericordia'
import DesktopSieteDolores from './components/desktop/DesktopSieteDolores'
import MobileStep from './components/mobile/MobileStep'
import MobileStandalone from './components/mobile/MobileStandalone'
import { AVE_MARIA_LATIN_TEXT, PATER_NOSTER_TEXT, GLORIA_LATIN_TEXT, SIGNUM_CRUCIS_PARAGRAPHS, CREDO_LATIN_PARAGRAPHS, OUR_FATHER_EN_TEXT, HAIL_MARY_EN_TEXT, GLORY_BE_EN_TEXT, SIGN_OF_CROSS_EN_PARAGRAPHS, APOSTLES_CREED_EN_PARAGRAPHS, ORATIO_FATIMAE_LATIN_TEXT, FATIMA_PRAYER_EN_TEXT } from './data/intencionesDelPapa'
import { letaniasVirgen } from './data/letaniasVirgen'
import {
  GLORIOUS_1_EN_MEDITACIONES, GLORIOUS_2_EN_MEDITACIONES, GLORIOUS_3_EN_MEDITACIONES, GLORIOUS_4_EN_MEDITACIONES, GLORIOUS_5_EN_MEDITACIONES,
  SORROWFUL_1_EN_MEDITACIONES, SORROWFUL_2_EN_MEDITACIONES, SORROWFUL_3_EN_MEDITACIONES, SORROWFUL_4_EN_MEDITACIONES, SORROWFUL_5_EN_MEDITACIONES,
  JOYFUL_1_EN_MEDITACIONES, JOYFUL_2_EN_MEDITACIONES, JOYFUL_3_EN_MEDITACIONES, JOYFUL_4_EN_MEDITACIONES, JOYFUL_5_EN_MEDITACIONES,
  LUMINOUS_1_EN_MEDITACIONES, LUMINOUS_2_EN_MEDITACIONES, LUMINOUS_3_EN_MEDITACIONES, LUMINOUS_4_EN_MEDITACIONES, LUMINOUS_5_EN_MEDITACIONES,
} from './data/meditacionesEn'

import {
  PRIMER_MISTERIO_MEDITACIONES, SEGUNDO_MISTERIO_MEDITACIONES, TERCER_MISTERIO_MEDITACIONES, CUARTO_MISTERIO_MEDITACIONES, QUINTO_MISTERIO_MEDITACIONES,
  DOLOROSO_1_MEDITACIONES, DOLOROSO_2_MEDITACIONES, DOLOROSO_3_MEDITACIONES, DOLOROSO_4_MEDITACIONES, DOLOROSO_5_MEDITACIONES,
  GOZOSO_1_MEDITACIONES, GOZOSO_2_MEDITACIONES, GOZOSO_3_MEDITACIONES, GOZOSO_4_MEDITACIONES, GOZOSO_5_MEDITACIONES,
  LUMINOSO_1_MEDITACIONES, LUMINOSO_2_MEDITACIONES, LUMINOSO_3_MEDITACIONES, LUMINOSO_4_MEDITACIONES, LUMINOSO_5_MEDITACIONES,
  CITAS_BIBLICAS, meditacionAt,
} from './data/meditaciones'

export default function App() {
  const [mystery, setMystery] = useState(() => getMysteryOfDay())
  const [isManuallySelected, setIsManuallySelected] = useState(false)

  // Resolved once per session; drives both the step list and the flow_version param.
  const flowResolution = useMemo(() => resolveFlow(), [])
  const flowVersion = flowResolution.version

  // ── v2 flow settings (only read when flowVersion === 'v2') ────────────────
  const readBool = (key: string, dflt: boolean) => {
    if (typeof window === 'undefined') return dflt
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === '1') return true
      if (raw === '0') return false
      return dflt
    } catch { return dflt }
  }
  // "Rezar solo una decena": a one-decade flow that always uses the v2 UI and is
  // tagged rosary_type 'decena' so it stays out of the full-rosary funnel.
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

  const activeSteps = useMemo(() => {
    if (singleDecade) return buildStepsSingleDecade()
    // v2 trims the opening to a single step; the rest of the flow is shared.
    return flowVersion === 'v2' ? buildStepsV2({ inicioTradicional }) : steps
  }, [flowVersion, inicioTradicional, singleDecade])

  // Whether to render the redesigned v2 UI: the resolved flow, or the single-decade
  // sub-flow (which is a v2 experience regardless of the A/B bucket).
  const useV2Ui = flowVersion === 'v2' || singleDecade

  const [screen, setScreen] = useState<Screen>(() => {
    if (typeof window !== 'undefined' && window.location.pathname.endsWith('/divinamisericordia')) {
      return { kind: 'standalone', prayerId: 'divina-misericordia', stepIndex: 0 }
    }
    if (typeof window !== 'undefined' && window.location.pathname.endsWith('/sietedolores')) {
      return { kind: 'standalone', prayerId: 'siete-dolores', stepIndex: 0 }
    }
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

  // Analytics (GA4): refs de estado del intento, trackEvent, startAttempt y los
  // efectos de abandono/reanudación. navigate() dispara los milestones usando
  // estos refs y trackEvent.
  const {
    trackEvent,
    startAttempt,
    firedMilestonesRef,
    includedLitanyRef,
    rosaryTypeRef,
    rosaryStartTimeRef,
  } = useRosaryAnalytics({ flowVersion, flowResolution, mystery, idioma, activeSteps, screen })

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
  const [menuMysteriesOpen, setMenuMysteriesOpen] = useState(false)
  const [menuPrayersOpen, setMenuPrayersOpen] = useState(false)
  const [menuSettingsOpen, setMenuSettingsOpen] = useState(true)

  useEffect(() => {
    if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') {
      document.title = 'Coronilla de la Divina Misericordia - Rosario Virtual'
    } else if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') {
      document.title = 'Rosario de los Siete Dolores - Rosario Virtual'
    } else {
      document.title = 'Rosario Virtual - Reza el Rosario y la Coronilla de la Divina Misericordia'
    }
  }, [screen])

  useEffect(() => {
    const isDivinaMisericordia = screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia'
    const isSieteDolores = screen.kind === 'standalone' && screen.prayerId === 'siete-dolores'
    const currentPath = window.location.pathname
    const onDivinaPath = currentPath.endsWith('/divinamisericordia')
    const onSieteDoloresPath = currentPath.endsWith('/sietedolores')

    if (isDivinaMisericordia && !onDivinaPath) {
      const base = currentPath.replace(/\/$/, '').replace(/\/sietedolores$/, '')
      window.history.pushState(null, '', `${base}/divinamisericordia`)
    } else if (isSieteDolores && !onSieteDoloresPath) {
      const base = currentPath.replace(/\/$/, '').replace(/\/divinamisericordia$/, '')
      window.history.pushState(null, '', `${base}/sietedolores`)
    } else if (!isDivinaMisericordia && !isSieteDolores && (onDivinaPath || onSieteDoloresPath)) {
      const base = currentPath.replace(/\/divinamisericordia$/, '').replace(/\/sietedolores$/, '') || '/'
      window.history.pushState(null, '', base)
    }
  }, [screen])

  useEffect(() => {
    const handler = () => {
      if (window.location.pathname.endsWith('/divinamisericordia')) {
        setScreen({ kind: 'standalone', prayerId: 'divina-misericordia', stepIndex: 0 })
      } else if (window.location.pathname.endsWith('/sietedolores')) {
        setScreen({ kind: 'standalone', prayerId: 'siete-dolores', stepIndex: 0 })
      } else {
        setScreen({ kind: 'splash' })
      }
    }
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])

  // v2 desktop: spacebar sums an Ave María / advances a step.
  useEffect(() => {
    if (!useV2Ui) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.key !== ' ') return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (screen.kind === 'step') { e.preventDefault(); advance() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useV2Ui, screen])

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

    if (screen.kind !== 'step') return null
    const step = activeSteps[screen.stepIndex]
    if (!step) return null

    if (step.kind === 'sequence') {
      // The Fatima prayer is said on the chain, not on a bead — keep it out of the trail
      const beadItems = step.sequence.items.filter((i) => i.id !== 'fatima')
      return {
        total: beadItems.length,
        completed: Math.min(screen.sequenceIndex, beadItems.length),
        currentIndex: Math.min(screen.sequenceIndex, beadItems.length - 1),
        beadKinds: beadItems.map((i) => i.bead ?? 'normal'),
      }
    }

    return null
  })()


  function computeNext(prev: Screen): Screen {
    if (prev.kind === 'splash') return { kind: 'step', stepIndex: 0, sequenceIndex: 0 }
    if (prev.kind === 'done') return prev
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

  function navigate(next: Screen) {
    if (pendingRef.current || isFadingOut) return

    if (screen.kind === 'splash') {
      firedMilestonesRef.current.clear()
      includedLitanyRef.current = false
      if (next.kind === 'step') {
        startAttempt(singleDecadeRef.current ? 'decena' : 'santo_rosario')
      } else if (next.kind === 'standalone' && next.prayerId === 'divina-misericordia') {
        startAttempt('coronilla')
      } else if (next.kind === 'standalone' && next.prayerId === 'siete-dolores') {
        startAttempt('siete_dolores')
      } else if (next.kind === 'standalone' && next.prayerId === 'letanias') {
        rosaryTypeRef.current = 'letanias'
        trackEvent('litany_start', { litany_source: 'menu' })
      }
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
        // Opening just finished, before the 1st mystery (v1: inicio + Credo +
        // intenciones; v2: the single inicio step). step_number:0 separates
        // "lost in the opening" from "lost in the first decade" in the funnel.
        // The single-decade flow has no opening, so it never fires this.
        fireOnce('initial-prayers', 'rosary_progress', { step_number: 0, mystery_name: mystery.label })
      } else if (nextId === 'la-salve') {
        // The 5th mystery just finished — the meaningful "prayed the rosary" milestone
        fireOnce('mysteries', 'rosary_mysteries_complete', { mystery_name: mystery.label })
        // v2: la Salve ES la pantalla de cierre (no hay 'antes-de-finalizar'), así que
        // rosary_reached_closing se dispara acá, una sola vez por intento, con los
        // mismos parámetros que en v1. El 'closing' key comparte el guard once-per-attempt.
        if (flowVersion === 'v2') {
          fireOnce('closing', 'rosary_reached_closing', { mystery_name: mystery.label })
        }
      } else if (nextId === 'antes-de-finalizar') {
        // v1 only (v2 has no separate closing-choice step; see the 'done' branch).
        fireOnce('closing', 'rosary_reached_closing', { mystery_name: mystery.label })
      } else if (nextId === 'letanias') {
        includedLitanyRef.current = true
        fireOnce('litany', 'rosary_closing_choice', { choice: 'litania', mystery_name: mystery.label })
        fireOnce('litany-start', 'litany_start', { litany_source: 'rosario', mystery_name: mystery.label })
      } else if (nextId === 'cierre-final') {
        // v1: the rosary completes at the very end, after the litany choice.
        if (flowVersion === 'v1') {
          fireOnce('complete', 'rosary_complete', {
            type: 'santo_rosario',
            mystery_name: mystery.label,
            included_litany: includedLitanyRef.current ? 'yes' : 'no',
          })
        }
      }
    }

    // v2: the rosary completes when the Cierre (Salve) is done, before the Final
    // screen. The litany/Pope extras are offered after this, so they can't change
    // whether the rosary counted as complete.
    if (next.kind === 'done' && (flowVersion === 'v2' || singleDecadeRef.current)) {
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
      setScreen(target ?? next)
      setIsFadingOut(false)
    }, 300)
  }

  function advance() {
    navigate(computeNext(screen))
  }

  function restart() {
    pendingRef.current = null
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    setIsFadingOut(false)
    firedMilestonesRef.current.clear()
    includedLitanyRef.current = false
    singleDecadeRef.current = false
    setSingleDecade(false)
    setScreen({ kind: 'splash' })
  }

  // Home → "Rezar solo una decena": first mystery of the day, then the Final.
  function startSingleDecade() {
    singleDecadeRef.current = true
    setSingleDecade(true)
    firedMilestonesRef.current.clear()
    navigate({ kind: 'step', stepIndex: 0, sequenceIndex: 0 })
  }

  // v2: optional prayers offered on the Final screen (the rosary already counted
  // as complete). Litany reuses the existing standalone; the Pope intention is a
  // small inline panel (Our Father + Hail Mary + Gloria) so it needs no new route.
  function startLitanyFromFinal() {
    trackEvent('litany_start', { litany_source: 'rosario' })
    navigate({ kind: 'standalone', prayerId: 'letanias', stepIndex: 0 })
  }
  function openPapaIntentions() {
    trackEvent('papa_intentions_start', { source: 'rosario' })
    setV2PapaOpen(true)
  }

  function stepIndexById(id: string) {
    return activeSteps.findIndex((s) => s.id === id)
  }

  function goToStepId(id: string) {
    const idx = stepIndexById(id)
    if (idx < 0) return
    navigate({ kind: 'step', stepIndex: idx, sequenceIndex: 0 })
  }

  function back() {
    navigate(computePrev(screen))
  }

  const inCardHamburger = (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); setGlobalMenuOpen(true) }}
      className="absolute right-3 top-3 z-10 p-2 text-[var(--rv-ink-muted)] hover:text-[var(--rv-ink)]"
      aria-label={idioma === 'en' ? 'Menu' : 'Menú'}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    </button>
  )

  // ── Desktop step view helpers ──────────────────────────────────
  const mysteryStepImages: Record<MysteryId, string[]> = {
    gozosos:   [anunciacionJpg, visitaJpg, nacimientoJpg, presentacionTemploJpg, perdidoHalladoTemploJpg],
    dolorosos: [oracionHuertoJpg, flagelacionJpg, coronacionJpg, cruzACuestasJpg, crucifixionJpg],
    gloriosos: [resurreccionJpg, ascencionJpg, pentecostesJpg, asuncionVirgenJpg, coronacionVirgenJpg],
    luminosos: [bautismoJpg, bodasDeCanaJpg, reinoDiosJpg, transfiguracionJpg, eucaristiaJpg],
  }
  // Optional panoramic crop per mystery for the v2 mobile decade (imagen_mobile).
  // When absent we fall back to the normal scene image with object-fit: cover.
  const mysteryStepImagesMobile: Partial<Record<MysteryId, (string | undefined)[]>> = {
    gozosos: [gozoso1MobileJpg, gozoso2MobileJpg, gozoso3MobileJpg, gozoso4MobileJpg, gozoso5MobileJpg],
    dolorosos: [doloroso1MobileJpg, doloroso2MobileJpg, doloroso3MobileJpg, doloroso4MobileJpg, doloroso5MobileJpg],
    gloriosos: [glorioso1MobileJpg, glorioso2MobileJpg, glorioso3MobileJpg, glorioso4MobileJpg, glorioso5MobileJpg],
    luminosos: [luminoso1MobileJpg, luminoso2MobileJpg, luminoso3MobileJpg, luminoso4MobileJpg, luminoso5MobileJpg],
  }
  const v2DecadeImage = (num: number): string =>
    mysteryStepImagesMobile[mystery.id]?.[num - 1] ?? mysteryStepImages[mystery.id][num - 1]

  const desktopContextImage = (() => {
    if (screen.kind !== 'step') return cruzPng
    const si = screen.stepIndex
    if (si >= 3 && si <= 7) return mysteryStepImages[mystery.id][si - 3]
    return cruzPng
  })()

  const desktopSectionLabel = (() => {
    if (screen.kind !== 'step') return ''
    const si = screen.stepIndex
    if (si <= 2) return idioma === 'en' ? 'Before the Mysteries' : 'Antes de los Misterios'
    if (si >= 3 && si <= 7) {
      const nums = ['I', 'II', 'III', 'IV', 'V']
      return `${idioma === 'en' ? 'Mystery' : 'Misterio'} ${nums[si - 3]}`
    }
    return idioma === 'en' ? 'Closing' : 'Final'
  })()

  // What to show in the desktop center column
  const desktopCenterContent = (() => {
    if (screen.kind !== 'step') return null
    const step = activeSteps[screen.stepIndex]
    if (!step) return null

    if (step.kind === 'text') {
      const title =
        step.id === 'credo' && latinPrayers ? 'Credo' :
        step.id === 'credo' && idioma === 'en' ? "Apostles' Creed" :
        step.id === 'la-salve' && idioma === 'en' ? 'Hail Holy Queen' :
        step.title ?? ''
      const paras =
        latinPrayers && step.id === 'inicio' ? SIGNUM_CRUCIS_PARAGRAPHS :
        idioma === 'en' && step.id === 'inicio' ? SIGN_OF_CROSS_EN_PARAGRAPHS :
        latinPrayers && step.id === 'credo' ? CREDO_LATIN_PARAGRAPHS :
        idioma === 'en' && step.id === 'credo' ? APOSTLES_CREED_EN_PARAGRAPHS :
        step.paragraphs
      return { kind: 'text' as const, title, paras, stepId: step.id }
    }

    const item = step.sequence.items[screen.sequenceIndex]
    const rawText = prayerText(item?.id, item?.text)
    const prayerName =
      item?.id === 'padre-nuestro' ? (idioma === 'en' ? 'Our Father' : 'Padre Nuestro') :
      item?.id?.startsWith('avemaria-') ? (idioma === 'en' ? 'Hail Mary' : 'Ave María') :
      item?.id === 'gloria' ? (idioma === 'en' ? 'Glory Be' : 'Gloria al Padre') :
      item?.id === 'fatima' ? (idioma === 'en' ? 'Fatima Prayer' : 'Oración de Fátima') :
      item?.id?.startsWith('letania') ? (idioma === 'en' ? 'Litany of the Virgin Mary' : 'Letanías a la Virgen María') :
      (item?.id ?? '')

    // Meditation text (avemaria beads inside mystery decades only)
    const isMisterioSeq = step.id.includes('misterio')
    const isAveMariaMisterioSeq = isMisterioSeq && !!item?.id?.startsWith('avemaria-')
    const misterioNum = step.id === 'primer-misterio' ? 1
      : step.id === 'segundo-misterio' ? 2
      : step.id === 'tercer-misterio' ? 3
      : step.id === 'cuarto-misterio' ? 4
      : step.id === 'quinto-misterio' ? 5 : 0
    // The Fátima prayer closes the decade; it isn't tied to the mystery scene, so no citation there.
    const cita = isMisterioSeq && misterioNum > 0 && item?.id !== 'fatima' ? (CITAS_BIBLICAS[mystery.id]?.[misterioNum] ?? '') : ''
    const meditationText = (() => {
      if (!isAveMariaMisterioSeq) return null
      const match = item?.id?.match(/avemaria-(\d+)/)
      const idx = match?.[1] ? Number(match[1]) : NaN
      if (!Number.isFinite(idx) || idx < 1) return null
      const mysteryNum = step.id === 'primer-misterio' ? 1
        : step.id === 'segundo-misterio' ? 2
        : step.id === 'tercer-misterio' ? 3
        : step.id === 'cuarto-misterio' ? 4
        : step.id === 'quinto-misterio' ? 5 : 0
      if (mysteryNum === 0) return null
      const meditacionesEs: Record<string, Record<number, string[]>> = {
        gloriosos: { 1: PRIMER_MISTERIO_MEDITACIONES, 2: SEGUNDO_MISTERIO_MEDITACIONES, 3: TERCER_MISTERIO_MEDITACIONES, 4: CUARTO_MISTERIO_MEDITACIONES, 5: QUINTO_MISTERIO_MEDITACIONES },
        dolorosos: { 1: DOLOROSO_1_MEDITACIONES, 2: DOLOROSO_2_MEDITACIONES, 3: DOLOROSO_3_MEDITACIONES, 4: DOLOROSO_4_MEDITACIONES, 5: DOLOROSO_5_MEDITACIONES },
        gozosos:   { 1: GOZOSO_1_MEDITACIONES, 2: GOZOSO_2_MEDITACIONES, 3: GOZOSO_3_MEDITACIONES, 4: GOZOSO_4_MEDITACIONES, 5: GOZOSO_5_MEDITACIONES },
        luminosos: { 1: LUMINOSO_1_MEDITACIONES, 2: LUMINOSO_2_MEDITACIONES, 3: LUMINOSO_3_MEDITACIONES, 4: LUMINOSO_4_MEDITACIONES, 5: LUMINOSO_5_MEDITACIONES },
      }
      const meditacionesEn: Record<string, Record<number, string[]>> = {
        gloriosos: { 1: GLORIOUS_1_EN_MEDITACIONES, 2: GLORIOUS_2_EN_MEDITACIONES, 3: GLORIOUS_3_EN_MEDITACIONES, 4: GLORIOUS_4_EN_MEDITACIONES, 5: GLORIOUS_5_EN_MEDITACIONES },
        dolorosos: { 1: SORROWFUL_1_EN_MEDITACIONES, 2: SORROWFUL_2_EN_MEDITACIONES, 3: SORROWFUL_3_EN_MEDITACIONES, 4: SORROWFUL_4_EN_MEDITACIONES, 5: SORROWFUL_5_EN_MEDITACIONES },
        gozosos:   { 1: JOYFUL_1_EN_MEDITACIONES, 2: JOYFUL_2_EN_MEDITACIONES, 3: JOYFUL_3_EN_MEDITACIONES, 4: JOYFUL_4_EN_MEDITACIONES, 5: JOYFUL_5_EN_MEDITACIONES },
        luminosos: { 1: LUMINOUS_1_EN_MEDITACIONES, 2: LUMINOUS_2_EN_MEDITACIONES, 3: LUMINOUS_3_EN_MEDITACIONES, 4: LUMINOUS_4_EN_MEDITACIONES, 5: LUMINOUS_5_EN_MEDITACIONES },
      }
      const arr = (idioma === 'en' ? meditacionesEn : meditacionesEs)[mystery.id]?.[mysteryNum]
      if (!arr || idx > arr.length) return null
      return arr[idx - 1]
    })()

    return {
      kind: 'sequence' as const,
      prayerName,
      sequenceTitle: step.sequence.title ?? '',
      text: rawText,
      total: step.sequence.items.length,
      current: screen.sequenceIndex,
      meditationText: showMeditaciones ? meditationText : null,
      cita,
    }
  })()

  // Mystery progress for the right column dots
  // Fill model for the desktop rosary graphic (Col 3).
  // Loop = 5 decades × [1 Our Father (index %11===0) + 10 Hail Mary]. A decade maps
  // to step 3..7 with sequenceIndex 0..11 (0 = Our Father, 1..10 = Hail Mary, 11 = Glory).
  const rosaryModel = (() => {
    const loop: BeadState[] = Array(55).fill('todo')

    if (screen.kind === 'done') {
      loop.fill('done')
    } else if (screen.kind === 'step') {
      for (let di = 0; di < 5; di++) {
        const stepIdx = di + 3
        const base = di * 11
        if (screen.stepIndex > stepIdx) {
          for (let k = 0; k < 11; k++) loop[base + k] = 'done'
        } else if (screen.stepIndex === stepIdx) {
          const s = screen.sequenceIndex
          loop[base] = s >= 1 ? 'done' : 'active' // Our Father
          for (let j = 1; j <= 10; j++) {
            loop[base + j] = s > j ? 'done' : s === j ? 'active' : 'todo'
          }
        }
      }
    }

    // Pendant fills upward from the cross, matching the opening prayers:
    //   Cross      = Credo            → step 1
    //   Our Father = intenciones seq 0 (large bead next to the cross)
    //   3 Ave María= intenciones seq 1,2,3
    //   Medal      = Gloria, seq 4
    // Everything (including the cross) starts as outline during the Sign of the Cross (step 0).
    // tail is ordered top→bottom: [small, small, small, largeOurFather(nearest cross)]
    let cross: BeadState = 'todo'
    const tail: BeadState[] = ['todo', 'todo', 'todo', 'todo']
    let medal: BeadState = 'todo'

    if (screen.kind === 'done') {
      cross = 'done'; tail[0] = tail[1] = tail[2] = tail[3] = 'done'; medal = 'done'
    } else if (screen.kind === 'step') {
      const si = screen.stepIndex
      if (si >= 1) cross = 'done' // Credo onward
      if (si > 2) {
        tail[0] = tail[1] = tail[2] = tail[3] = 'done'; medal = 'done'
      } else if (si === 2) {
        const s = screen.sequenceIndex // 0=Our Father, 1..3=Ave María, 4=Gloria
        tail[3] = 'done'                          // Our Father (nearest cross)
        tail[2] = s >= 1 ? 'done' : 'todo'
        tail[1] = s >= 2 ? 'done' : 'todo'
        tail[0] = s >= 3 ? 'done' : 'todo'
        medal = s >= 4 ? 'done' : 'todo'
      }
    }

    return { loop, medal, tail, cross }
  })()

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

  const coverImgSrc = {
    gloriosos: misteriosGloriososJpg,
    dolorosos: misteriosDolorososJpg,
    gozosos: misteriosGozososJpg,
    luminosos: misteriosLuminososJpg,
  }[mystery.id]

  // Portada vertical (3:4) por grupo de misterios, solo para la home v2.
  const portadaV2 = {
    gozosos: portadaGozososJpg,
    dolorosos: portadaDolorososJpg,
    gloriosos: portadaGloriososJpg,
    luminosos: portadaLuminososJpg,
  }[mystery.id]

  const mysteryLabelEn = {
    gozosos: 'Joyful Mysteries',
    dolorosos: 'Sorrowful Mysteries',
    gloriosos: 'Glorious Mysteries',
    luminosos: 'Luminous Mysteries',
  }[mystery.id]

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

  const bottomAction = (() => {
    const labelStart = idioma === 'en' ? 'Begin' : 'Iniciar'
    const labelBack = idioma === 'en' ? 'Back to start' : 'Volver al inicio'
    const labelFinish = idioma === 'en' ? 'Finish' : 'Finalizar'
    const labelNext = idioma === 'en' ? 'Next' : 'Siguiente'
    if (screen.kind === 'splash') return { label: labelStart, onClick: advance }
    if (screen.kind === 'done') return { label: labelBack, onClick: restart }
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'divina-misericordia' &&
      screen.stepIndex === 63
    ) {
      return { label: labelFinish, onClick: advance }
    }
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'siete-dolores' &&
      screen.stepIndex === 86
    ) {
      return { label: labelFinish, onClick: advance }
    }
    return { label: labelNext, onClick: advance }
  })()

  return (
    <>
    {/* ── Desktop v2 Layout (3 columns) ───────────────────────── */}
    {useV2Ui && (screen.kind === 'step' || screen.kind === 'done') ? (() => {
      const dStep = screen.kind === 'step' ? activeSteps[screen.stepIndex] : undefined
      const dSeg = screen.kind === 'done' ? 7 : v2SegmentOf(dStep?.id)
      const dNum = dSeg >= 1 && dSeg <= 5 ? dSeg : 0
      const dBeads = screen.kind === 'step' ? Math.min(screen.sequenceIndex, 10) : 0
      const dElapsed = rosaryStartTimeRef.current ? Math.max(1, Math.round((Date.now() - rosaryStartTimeRef.current) / 60000)) : 20
      const dTomorrow = getMysteryOfDay(new Date(Date.now() + 86_400_000))
      return (
        <RosaryV2Desktop
          kind={screen.kind}
          stepIndex={screen.kind === 'step' ? screen.stepIndex : 0}
          sequenceIndex={screen.kind === 'step' ? screen.sequenceIndex : 0}
          activeSteps={activeSteps}
          mysteryId={mystery.id}
          mysteryLabel={mystery.label}
          coverImg={coverImgSrc}
          cita={dNum > 0 ? (CITAS_BIBLICAS[mystery.id]?.[dNum] ?? '') : ''}
          meditation={dNum > 0 && showMeditaciones ? meditacionAt(idioma, mystery.id, dNum, dBeads) : null}
          elapsed={dElapsed}
          showMeditaciones={showMeditaciones}
          fatimaJaculatoria={fatimaJaculatoria}
          ofrecerLetanias={ofrecerLetanias}
          ofrecerPapa={ofrecerPapa}
          singleDecade={singleDecade}
          prayerText={prayerText}
          onAdvance={advance}
          onBack={back}
          onGoToStepId={goToStepId}
          onRestart={restart}
          onStartLitany={startLitanyFromFinal}
          onOpenPapa={openPapaIntentions}
          papaOpen={v2PapaOpen}
          onClosePapa={() => setV2PapaOpen(false)}
          tomorrowLabel={dTomorrow.label}
          tomorrowDay={V2_WEEKDAYS[new Date(Date.now() + 86_400_000).getDay()]}
        />
      )
    })() : null}

    {/* ── v2 mobile flow — pantalla completa, fuera del contenedor animado ─── */}
    {useV2Ui && (screen.kind === 'step' || screen.kind === 'done') ? (
      <RosaryV2Mobile
        screen={screen}
        activeSteps={activeSteps}
        mystery={mystery}
        idioma={idioma}
        singleDecade={singleDecade}
        ofrecerLetanias={ofrecerLetanias}
        ofrecerPapa={ofrecerPapa}
        fatimaJaculatoria={fatimaJaculatoria}
        showMeditaciones={showMeditaciones}
        v2PapaOpen={v2PapaOpen}
        setV2PapaOpen={setV2PapaOpen}
        rosaryStartTimeRef={rosaryStartTimeRef}
        prayerText={prayerText}
        v2DecadeImage={v2DecadeImage}
        isFadingOut={isFadingOut}
        advance={advance}
        back={back}
        restart={restart}
        startLitanyFromFinal={startLitanyFromFinal}
        openPapaIntentions={openPapaIntentions}
      />
    ) : null}

    {/* ── Desktop Splash Layout ────────────────────────────── */}
    {screen.kind === 'splash' ? (
      <DesktopSplash
        coverImgSrc={useV2Ui ? portadaV2 : coverImgSrc}
        idioma={idioma}
        mysteryLabelEn={mysteryLabelEn}
        mystery={mystery}
        todayLabel={todayLabel}
        advance={advance}
        startSingleDecade={startSingleDecade}
        setGlobalMenuOpen={setGlobalMenuOpen}
        setMenuMysteriesOpen={setMenuMysteriesOpen}
        setMenuPrayersOpen={setMenuPrayersOpen}
        setMenuSettingsOpen={setMenuSettingsOpen}
        v2={useV2Ui}
      />
    ) : null}

    {/* ── Desktop End Layout ──────────────────────────────────── */}
    {screen.kind === 'done' && !useV2Ui ? (
      <DesktopEnd
        idioma={idioma}
        mysteryLabelEn={mysteryLabelEn}
        mystery={mystery}
        restart={restart}
        setGlobalMenuOpen={setGlobalMenuOpen}
      />
    ) : null}

    {/* ── Desktop Step Layout (3 columns) ─────────────────────── */}
    {screen.kind === 'step' && !useV2Ui ? (
      <DesktopStep
        idioma={idioma}
        mysteryLabelEn={mysteryLabelEn}
        mystery={mystery}
        screen={screen}
        isFadingOut={isFadingOut}
        desktopCenterContent={desktopCenterContent}
        desktopContextImage={desktopContextImage}
        desktopSectionLabel={desktopSectionLabel}
        rosaryModel={rosaryModel}
        advance={advance}
        back={back}
        goToStepId={goToStepId}
        setGlobalMenuOpen={setGlobalMenuOpen}
      />
    ) : null}

    {/* ── Desktop Divine Mercy Layout (3 columns) ─────────────── */}
    {screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia' ? (
      <DesktopDivinaMisericordia
        stepIndex={screen.stepIndex}
        idioma={idioma}
        latinPrayers={latinPrayers}
        activeSteps={activeSteps}
        isFadingOut={isFadingOut}
        dmModel={dmModel}
        advance={advance}
        back={back}
        setGlobalMenuOpen={setGlobalMenuOpen}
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
        setGlobalMenuOpen={setGlobalMenuOpen}
      />
    ) : null}

    <AppShell>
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
              mysteryLabel={idioma === 'en' ? {
                gozosos: 'Joyful Mysteries',
                dolorosos: 'Sorrowful Mysteries',
                gloriosos: 'Glorious Mysteries',
                luminosos: 'Luminous Mysteries',
              }[mystery.id] : mystery.label}
              mysteryDays={idioma === 'en' ? {
                gozosos: 'Mondays and Saturdays',
                dolorosos: 'Tuesdays and Fridays',
                gloriosos: 'Wednesdays and Sundays',
                luminosos: 'Thursdays',
              }[mystery.id] : mystery.days}
              coverImg={useV2Ui ? portadaV2 : {
                gloriosos: misteriosGloriososJpg,
                dolorosos: misteriosDolorososJpg,
                gozosos: misteriosGozososJpg,
                luminosos: misteriosLuminososJpg,
              }[mystery.id]}
              onStart={advance}
              onStartSingleDecade={startSingleDecade}
              onSelectMystery={(id: MysteryId) => {
                setMystery(MYSTERIES[id])
                setIsManuallySelected(true)
              }}
              isManuallySelected={isManuallySelected}
              onStandalonePrayer={(prayerId) => {
                navigate({ kind: 'standalone', prayerId, stepIndex: 0 })
              }}
              showMeditaciones={showMeditaciones}
              onToggleMeditaciones={() => setShowMeditaciones(v => !v)}
              idioma={idioma}
              onSetIdioma={setIdioma}
              latinPrayers={latinPrayers}
              onToggleLatinPrayers={() => setLatinPrayers(v => !v)}
              v2={useV2Ui}
            />
          ) : null}

          {screen.kind === 'step' && !useV2Ui ? (
            <MobileStep
              screen={screen}
              activeSteps={activeSteps}
              idioma={idioma}
              latinPrayers={latinPrayers}
              mystery={mystery}
              showMeditaciones={showMeditaciones}
              showPrayerExpanded={showPrayerExpanded}
              setShowPrayerExpanded={setShowPrayerExpanded}
              advance={advance}
              goToStepId={goToStepId}
              prayerText={prayerText}
              inCardHamburger={inCardHamburger}
            />
          ) : null}

          {screen.kind === 'done' && !useV2Ui ? (
            <>
              <PrayerCard title={idioma === 'en' ? 'The End' : 'Fin'} menuSlot={inCardHamburger}>
                <p className="text-center">
                  {idioma === 'en'
                    ? 'May the Lord grant you perseverance and peace.'
                    : 'Que el Señor te conceda perseverancia y paz.'}
                </p>
              </PrayerCard>
            </>
          ) : null}

          {screen.kind === 'standalone' ? (
            <MobileStandalone
              screen={screen}
              activeSteps={activeSteps}
              idioma={idioma}
              latinPrayers={latinPrayers}
              showPrayerExpanded={showPrayerExpanded}
              setShowPrayerExpanded={setShowPrayerExpanded}
              advance={advance}
              restart={restart}
              inCardHamburger={inCardHamburger}
            />
          ) : null}
      </motion.div>

      {/* Hamburger on splash screen only — during prayer it lives inside the PrayerCard */}
      {screen.kind === 'splash' ? (
        <button
          type="button"
          onClick={() => setGlobalMenuOpen(true)}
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
        menuMysteriesOpen={menuMysteriesOpen}
        setMenuMysteriesOpen={setMenuMysteriesOpen}
        menuPrayersOpen={menuPrayersOpen}
        setMenuPrayersOpen={setMenuPrayersOpen}
        menuSettingsOpen={menuSettingsOpen}
        setMenuSettingsOpen={setMenuSettingsOpen}
        setGlobalMenuOpen={setGlobalMenuOpen}
        setMystery={setMystery}
        setIsManuallySelected={setIsManuallySelected}
        screen={screen}
        navigate={navigate}
        flowVersion={flowVersion}
        inicioTradicional={inicioTradicional}
        setInicioTradicional={setInicioTradicional}
        fatimaJaculatoria={fatimaJaculatoria}
        setFatimaJaculatoria={setFatimaJaculatoria}
        ofrecerLetanias={ofrecerLetanias}
        setOfrecerLetanias={setOfrecerLetanias}
        ofrecerPapa={ofrecerPapa}
        setOfrecerPapa={setOfrecerPapa}
      />

      <div className={`fixed bottom-0 left-0 right-0${(screen.kind === 'splash' || screen.kind === 'step' || screen.kind === 'done' || (screen.kind === 'standalone' && (screen.prayerId === 'divina-misericordia' || screen.prayerId === 'siete-dolores'))) ? ' md:hidden' : ''}${(useV2Ui && (screen.kind === 'step' || screen.kind === 'done' || screen.kind === 'splash')) ? ' hidden' : ''}`}>
        <div className="w-full rounded-t-3xl border-t border-[rgba(26,26,26,0.10)] bg-white/90 shadow-2xl backdrop-blur">
          <div
            className="mx-auto w-full max-w-xl px-5 pt-5"
            style={{ paddingBottom: 'calc(14px + env(safe-area-inset-bottom))' }}
          >
            {beadsModel ? (
              <div className="mb-10 pt-1">
                {beadsModel.total === 12 ? (
                  <BeadTrail
                    totalBeads={beadsModel.total}
                    activeIndex={beadsModel.currentIndex}
                    segmentSize={4}
                    beadSpacing={44}
                    beadKinds={beadsModel.beadKinds}
                  />
                ) : (
                  <div className="px-2">
                    <RosaryRail
                      total={beadsModel.total}
                      completed={beadsModel.completed}
                      currentIndex={beadsModel.currentIndex}
                      beadKinds={beadsModel.beadKinds}
                    />
                  </div>
                )}
              </div>
            ) : null}

            {screen.kind === 'step' ? (
              (() => {
                const step = activeSteps[screen.stepIndex]

                const isCierreFinal = step?.kind === 'text' && step.id === 'cierre-final'
                if (isCierreFinal) {
                  return (
                    <button
                      type="button"
                      onClick={restart}
                      className="w-full rounded-2xl bg-[var(--rv-gold)] px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg"
                    >
                      {idioma === 'en' ? 'Finish' : 'Finalizar'}
                    </button>
                  )
                }

                const isAntesDeFinalizar = step?.kind === 'text' && step.id === 'antes-de-finalizar'
                const isLetanias = step?.kind === 'text' && step.id === 'letanias'
                if (isAntesDeFinalizar || isLetanias) {
                  return (
                    <button
                      type="button"
                      onClick={back}
                      className="w-full rounded-2xl border border-[var(--rv-gold)] bg-transparent px-6 py-4 text-xl font-bold tracking-wide text-[var(--rv-gold)]"
                    >
                      {idioma === 'en' ? 'Back' : 'Atrás'}
                    </button>
                  )
                }

                return (
                  <div className="flex w-full gap-3 pb-1">
                    <button
                      type="button"
                      onClick={back}
                      className="w-1/2 rounded-2xl border border-[var(--rv-gold)] bg-transparent px-6 py-4 text-xl font-bold tracking-wide text-[var(--rv-gold)]"
                    >
                      {idioma === 'en' ? 'Back' : 'Atrás'}
                    </button>
                    <button
                      type="button"
                      onClick={advance}
                      className="w-1/2 rounded-2xl bg-[var(--rv-gold)] px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg"
                    >
                      {idioma === 'en' ? 'Next' : 'Siguiente'}
                    </button>
                  </div>
                )
              })()
            ) : (
              <button
                type="button"
                onClick={bottomAction.onClick}
                className="w-full rounded-2xl bg-[var(--rv-gold)] px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg"
              >
                {bottomAction.label}
              </button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
    </>
  )
}
