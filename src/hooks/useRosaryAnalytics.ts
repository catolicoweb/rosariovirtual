import { useEffect, useRef } from 'react'
import { FLOW_VERSION } from '../flow'
import type { Screen } from '../screen'
import type { Mystery } from '../data/mystery'
import type { Step } from '../data/prayerSteps'

type RosaryType = 'santo_rosario' | 'coronilla' | 'siete_dolores' | 'decena'

type UseRosaryAnalyticsDeps = {
  mystery: Mystery
  idioma: 'es' | 'en'
  activeSteps: Step[]
  screen: Screen
  simpleMode: boolean
}

// Toda la medición GA4 del rezo: refs de estado del intento, trackEvent,
// startAttempt y los efectos de abandono/reanudación. Extraído de App.tsx sin
// cambiar comportamiento; App sigue disparando los milestones desde navigate()
// usando los refs y trackEvent que devuelve este hook.
export function useRosaryAnalytics({
  mystery,
  idioma,
  activeSteps,
  screen,
  simpleMode,
}: UseRosaryAnalyticsDeps) {
  // Analytics: milestones already fired for the current rosary run (avoid duplicates on back/forward)
  const firedMilestonesRef = useRef<Set<string>>(new Set())
  // Analytics: latest in-progress location, read by the abandon handler on tab hide
  const abandonInfoRef = useRef<{ step: string; mystery: string } | null>(null)
  // Analytics: prevents rosary_abandon from firing more than once per attempt
  const abandonFiredRef = useRef<boolean>(false)
  // Analytics: true between rosary_start and rosary_complete — abandon only fires
  // for a genuine in-progress attempt (never for standalone reading or post-complete)
  const attemptActiveRef = useRef<boolean>(false)
  // Analytics: step reported by the last rosary_abandon, reused by rosary_resume
  const abandonedStepRef = useRef<string | null>(null)
  // Analytics: one-shot guard so rosary_resume fires at most once per abandon
  const resumeFiredRef = useRef<boolean>(false)
  // Analytics: timestamp (ms) when the current rosary attempt started
  const rosaryStartTimeRef = useRef<number | null>(null)
  // Analytics: type of the active rosary ('santo_rosario' | 'coronilla' | 'siete_dolores' | 'letanias')
  const rosaryTypeRef = useRef<string | null>(null)

  // Analytics: simple_mode_use fires at most once per attempt
  const simpleModeSentRef = useRef<boolean>(false)

  // Analytics: mirrors idioma state so the abandon closure always reads the latest value
  const idiomaRef = useRef(idioma)
  useEffect(() => {
    idiomaRef.current = idioma
    try {
      window.localStorage.setItem('rv_idioma', idioma)
    } catch {
      return
    }
  }, [idioma])

  function trackEvent(name: string, params: Record<string, string | number>) {
    if (name === 'rosary_complete') {
      attemptActiveRef.current = false
      try { localStorage.removeItem('rv_rosary_in_progress') } catch { /* noop */ }
    }
    // Centralized params on every rezo event. Spreading params last lets a caller
    // override the defaults (e.g. rosary_start passes its own rosary_type).
    const enriched = {
      flow_version: FLOW_VERSION,
      rosary_type: rosaryTypeRef.current ?? 'unknown',
      ...params,
    }
    if (typeof gtag === 'function') {
      gtag('event', name, enriched)
    }
  }

  // Analytics: simple mode (mobile). Separate events, so the existing ones stay
  // comparable. simple_mode_use counts each rosary prayed in simple mode, whether
  // turned on with the button or remembered from an earlier visit.
  function trackSimpleModeUse(source: 'button' | 'remembered') {
    if (simpleModeSentRef.current) return
    simpleModeSentRef.current = true
    trackEvent('simple_mode_use', { simple_mode_source: source, language: idiomaRef.current })
  }

  function trackSimpleModeToggle(on: boolean) {
    if (on) trackSimpleModeUse('button')
    else trackEvent('simple_mode_exit', { language: idiomaRef.current })
  }

  // Analytics: begin a tracked rosary attempt and emit rosary_start. Used from
  // navigate() (splash → prayer) and from the URL-landing effect below, so a
  // deep link to /divinamisericordia or /sietedolores is counted like any start.
  function startAttempt(type: RosaryType) {
    abandonFiredRef.current = false
    resumeFiredRef.current = false
    simpleModeSentRef.current = false
    abandonedStepRef.current = null
    attemptActiveRef.current = true
    rosaryStartTimeRef.current = Date.now()
    rosaryTypeRef.current = type

    const isReconnected = (() => {
      try { return localStorage.getItem('rv_rosary_in_progress') === '1' } catch { return false }
    })()
    try { localStorage.setItem('rv_rosary_in_progress', '1') } catch { /* noop */ }

    const mysteryName =
      type === 'coronilla' ? 'Coronilla de la Divina Misericordia'
        : type === 'siete_dolores' ? 'Rosario de los Siete Dolores'
          : mystery.label

    trackEvent('rosary_start', {
      type,
      rosary_type: type,
      mystery_name: mysteryName,
      is_reconnected: isReconnected ? 1 : 0,
      language: idiomaRef.current,
    })
    if (simpleMode && (type === 'santo_rosario' || type === 'decena')) trackSimpleModeUse('remembered')
  }

  // Analytics: a direct deep link to /divinamisericordia or /sietedolores sets the
  // screen via useState (not navigate), so it never fired rosary_start. Emit it once
  // on mount so these landings are counted like any other attempt and their abandons
  // line up with a start.
  useEffect(() => {
    if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') {
      startAttempt('coronilla')
    } else if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') {
      startAttempt('siete_dolores')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Analytics: keep the latest in-progress location so the abandon handler can report it
  useEffect(() => {
    if (screen.kind === 'step') {
      abandonInfoRef.current = {
        step: activeSteps[screen.stepIndex]?.id ?? String(screen.stepIndex),
        mystery: mystery.label,
      }
    } else if (screen.kind === 'standalone') {
      abandonInfoRef.current = {
        step: `${screen.prayerId}:${screen.stepIndex}`,
        mystery: screen.prayerId,
      }
    } else {
      abandonInfoRef.current = null
    }
  }, [screen, activeSteps, mystery.label])

  // Analytics: report where the user left when they actually close/leave mid-prayer.
  //
  // Why not plain visibilitychange:
  //   On Android WebView and iOS in-app browsers (Facebook/Instagram) the page loses
  //   visibility on every notification, screen lock, or brief app-switch — triggering
  //   the old handler 3-4 times per session even when the user returns immediately.
  //
  // Strategy:
  //   • pagehide  — fires on real navigation/tab close; send immediately.
  //   • visibilitychange (debounced 60 s) — catches WebView suspensions where pagehide
  //     never fires; the 60-second delay filters out brief switches and reflective
  //     pauses. If the user returns before 60 s, the timer is cancelled (no abandon).
  //   • attemptActiveRef — abandon only fires for a genuine in-progress attempt
  //     (set by rosary_start, cleared by rosary_complete); never post-complete or
  //     while just reading a standalone prayer.
  //   • abandonFiredRef — one-shot guard, reset only when a new rosary_start fires.
  //   • rosary_resume — if the user comes back after an abandon was already sent,
  //     emit a resume with the same step so false abandons can be netted out.
  useEffect(() => {
    let debounceTimer: number | null = null

    function fireAbandon() {
      if (!attemptActiveRef.current) return
      if (abandonFiredRef.current) return
      const info = abandonInfoRef.current
      if (!info) return
      abandonFiredRef.current = true
      abandonedStepRef.current = info.step
      resumeFiredRef.current = false
      const startTime = rosaryStartTimeRef.current
      const sessionDuration = startTime !== null
        ? Math.floor((Date.now() - startTime) / 1000)
        : -1
      trackEvent('rosary_abandon', {
        rosary_abandon_step: info.step,
        mystery_name: info.mystery,
        session_duration_at_abandon: sessionDuration,
        language: idiomaRef.current,
      })
    }

    function fireResumeIfNeeded() {
      if (!abandonFiredRef.current || resumeFiredRef.current) return
      resumeFiredRef.current = true
      trackEvent('rosary_resume', {
        rosary_abandon_step: abandonedStepRef.current ?? abandonInfoRef.current?.step ?? 'unknown',
        mystery_name: abandonInfoRef.current?.mystery ?? 'unknown',
        language: idiomaRef.current,
      })
    }

    const onPageHide = () => {
      if (debounceTimer !== null) { window.clearTimeout(debounceTimer); debounceTimer = null }
      fireAbandon()
    }

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        debounceTimer = window.setTimeout(fireAbandon, 60_000)
      } else {
        if (debounceTimer !== null) { window.clearTimeout(debounceTimer); debounceTimer = null }
        fireResumeIfNeeded()
      }
    }

    window.addEventListener('pagehide', onPageHide)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pagehide', onPageHide)
      document.removeEventListener('visibilitychange', onVisibility)
      if (debounceTimer !== null) window.clearTimeout(debounceTimer)
    }
    // Mount-once listener setup; trackEvent is a stable closure over refs.
  }, [])

  return {
    trackEvent,
    startAttempt,
    trackSimpleModeToggle,
    firedMilestonesRef,
    rosaryTypeRef,
    rosaryStartTimeRef,
  }
}
