import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, fireEvent, act, screen } from '@testing-library/react'
import App from '../src/App'

// ---------------------------------------------------------------------------
// These tests pin the GA4 analytics contract for the prayer flow WITHOUT GA:
// window.gtag is replaced by a spy and we assert the event sequence + params.
// Fake timers drive the 60 s abandon debounce without real waiting.
//
// The flow is flagged: default v1 (flag off) must behave exactly as before; v2
// (localStorage 'rv_flow'='v2') is the redesigned flow. The two blocks below
// assert each flow independently against the same gtag spy.
// ---------------------------------------------------------------------------

type GtagCall = { name: string; params: Record<string, unknown> }

const FLOW_VERSION = 'v1'

let calls: GtagCall[]

function installGtag() {
  calls = []
  ;(globalThis as unknown as { gtag: unknown }).gtag = (
    type: string,
    name: string,
    params: Record<string, unknown>,
  ) => {
    if (type === 'event') calls.push({ name, params: params ?? {} })
  }
}

function named(name: string) {
  return calls.filter((c) => c.name === name)
}

function renderApp(path = '/') {
  window.history.pushState({}, '', path)
  installGtag()
  return render(<App />)
}

// Forces the v2 flow via the URL override (the flag is resolved once at mount).
function renderAppV2(path = '/') {
  const sep = path.includes('?') ? '&' : '?'
  return renderApp(`${path}${sep}flow=v2`)
}

// One tap on the current prayer card, then let the 300 ms fade transition commit.
function clickAdvance(): boolean {
  const cards = screen.queryAllByTestId('prayer-advance')
  if (cards.length === 0) return false
  act(() => { fireEvent.click(cards[0]) })
  act(() => { vi.advanceTimersByTime(350) })
  return true
}

// Tap until the event stream satisfies `pred` (or we run out of advanceable cards).
// Driving by event-condition rather than a fixed tap count keeps the tests robust
// to changes in how many beads/prayers each section has.
function advanceUntil(pred: () => boolean, max = 250) {
  for (let i = 0; i < max; i++) {
    if (pred()) return
    if (!clickAdvance()) break
  }
}

function clickButton(re: RegExp) {
  const btn = screen.getAllByRole('button', { name: re })[0]
  act(() => { fireEvent.click(btn) })
  act(() => { vi.advanceTimersByTime(350) })
}

function setTabHidden(hidden: boolean) {
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    get: () => (hidden ? 'hidden' : 'visible'),
  })
  act(() => { document.dispatchEvent(new Event('visibilitychange')) })
}

const hasProgress = (step: number) =>
  named('rosary_progress').some((c) => c.params.step_number === step)

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  localStorage.setItem('rv_idioma', 'es') // deterministic button labels
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
})

afterEach(() => {
  vi.runOnlyPendingTimers()
  vi.useRealTimers()
})

describe('Santo Rosario — flujo de inicio y progreso', () => {
  it('1. rosary_start → progress step_number 0 → progress step_number 1, todos v1/santo_rosario', () => {
    renderApp()
    clickAdvance() // splash → inicio (dispara rosary_start)
    advanceUntil(() => hasProgress(1))

    const names = calls.map((c) => c.name)
    expect(names[0]).toBe('rosary_start')

    const progress = named('rosary_progress')
    expect(progress[0].params.step_number).toBe(0) // fin de oraciones iniciales
    expect(progress[1].params.step_number).toBe(1) // fin de la primera década

    // start ocurre antes del primer progress
    expect(names.indexOf('rosary_start')).toBeLessThan(names.indexOf('rosary_progress'))

    for (const c of [calls[0], progress[0], progress[1]]) {
      expect(c.params.flow_version).toBe(FLOW_VERSION)
      expect(c.params.rosary_type).toBe('santo_rosario')
    }
  })

  it('2. step_number 0 se dispara una sola vez aunque se vaya atrás y adelante', () => {
    renderApp()
    clickAdvance()
    advanceUntil(() => hasProgress(0))
    expect(named('rosary_progress').filter((c) => c.params.step_number === 0)).toHaveLength(1)

    // Retroceder al paso anterior (oraciones iniciales) y volver a avanzar.
    clickButton(/Anterior/)
    advanceUntil(() => hasProgress(1))

    const zeros = named('rosary_progress').filter((c) => c.params.step_number === 0)
    expect(zeros).toHaveLength(1)
  })
})

describe('rosary_abandon / rosary_resume', () => {
  it('3. ocultar la pestaña > 60 s → un solo rosary_abandon; volver → rosary_resume con el mismo step', () => {
    renderApp()
    clickAdvance()
    advanceUntil(() => hasProgress(0)) // ya estamos a mitad del rezo

    setTabHidden(true)
    act(() => { vi.advanceTimersByTime(60_000) })

    const abandons = named('rosary_abandon')
    expect(abandons).toHaveLength(1)
    const abandonStep = abandons[0].params.rosary_abandon_step

    setTabHidden(false)
    const resumes = named('rosary_resume')
    expect(resumes).toHaveLength(1)
    expect(resumes[0].params.rosary_abandon_step).toBe(abandonStep)

    // sigue siendo máximo un abandono por intento
    expect(named('rosary_abandon')).toHaveLength(1)
    expect(abandons[0].params.flow_version).toBe(FLOW_VERSION)
  })

  it('4. ocultar y volver antes de 60 s → ningún rosary_abandon', () => {
    renderApp()
    clickAdvance()
    advanceUntil(() => hasProgress(0))

    setTabHidden(true)
    act(() => { vi.advanceTimersByTime(30_000) })
    setTabHidden(false)
    act(() => { vi.advanceTimersByTime(60_000) }) // el timer ya fue cancelado

    expect(named('rosary_abandon')).toHaveLength(0)
    expect(named('rosary_resume')).toHaveLength(0)
  })

  it('5. completar el rosario y cerrar la pestaña → ningún rosary_abandon', () => {
    renderApp()
    clickAdvance()
    advanceUntil(() => named('rosary_reached_closing').length > 0)
    clickButton(/Saltear y Finalizar/) // → cierre-final, dispara rosary_complete

    expect(named('rosary_complete')).toHaveLength(1)

    act(() => { window.dispatchEvent(new Event('pagehide')) })
    expect(named('rosary_abandon')).toHaveLength(0)
  })
})

describe('Landings por URL', () => {
  it('6a. /divinamisericordia → rosary_start con rosary_type coronilla', () => {
    renderApp('/divinamisericordia')
    const starts = named('rosary_start')
    expect(starts).toHaveLength(1)
    expect(starts[0].params.rosary_type).toBe('coronilla')
    expect(starts[0].params.flow_version).toBe(FLOW_VERSION)
  })

  it('6b. /sietedolores → rosary_start con rosary_type siete_dolores', () => {
    renderApp('/sietedolores')
    const starts = named('rosary_start')
    expect(starts).toHaveLength(1)
    expect(starts[0].params.rosary_type).toBe('siete_dolores')
  })
})

describe('litany_start', () => {
  it('7a. letanías dentro del rosario → litany_start source "rosario"', () => {
    renderApp()
    clickAdvance()
    advanceUntil(() => named('rosary_reached_closing').length > 0)
    clickButton(/Letan/i) // elegir "Letanías a la Virgen María" en antes-de-finalizar

    const litany = named('litany_start')
    expect(litany).toHaveLength(1)
    expect(litany[0].params.litany_source).toBe('rosario')
    expect(litany[0].params.flow_version).toBe(FLOW_VERSION)
  })

  it('7b. letanías desde el menú → litany_start litany_source "menu"', () => {
    renderApp()
    clickButton(/^Menú$/)            // abrir menú desde el splash
    clickButton(/^Oraciones$/)       // abrir acordeón de oraciones
    clickButton(/^Letanías a la Virgen$/)

    const litany = named('litany_start')
    expect(litany).toHaveLength(1)
    expect(litany[0].params.litany_source).toBe('menu')
  })
})

describe('Flujo v2 (flag encendido)', () => {
  it('8. step_number 0 al terminar el paso único de inicio, con flow_version "v2"', () => {
    renderAppV2()
    clickAdvance() // splash → inicio (dispara rosary_start)
    expect(hasProgress(0)).toBe(false) // seguimos en el paso único de inicio

    clickAdvance() // inicio → primer misterio (un solo avance)
    expect(hasProgress(0)).toBe(true)

    const p0 = named('rosary_progress').find((c) => c.params.step_number === 0)!
    expect(p0.params.flow_version).toBe('v2')
    expect(p0.params.rosary_type).toBe('santo_rosario')

    // y todos los eventos de v2 llevan flow_version "v2"
    expect(named('rosary_start')[0].params.flow_version).toBe('v2')
  })

  it('9. rosary_complete al terminar la Salve (antes de la pantalla final) y litany_start "rosario" desde esa pantalla', () => {
    renderAppV2()
    clickAdvance()
    advanceUntil(() => named('rosary_complete').length > 0)

    const complete = named('rosary_complete')
    expect(complete).toHaveLength(1)
    expect(complete[0].params.flow_version).toBe('v2')
    // completó sin haber elegido letanías todavía
    expect(named('litany_start')).toHaveLength(0)

    // desde la pantalla final, elegir letanías
    clickButton(/Letan/i)
    const litany = named('litany_start')
    expect(litany).toHaveLength(1)
    expect(litany[0].params.litany_source).toBe('rosario')

    // elegir letanías no agrega otro complete
    expect(named('rosary_complete')).toHaveLength(1)
  })

  it('10. elegir NO rezar las letanías tampoco cambia que el rosario cuente como completo', () => {
    renderAppV2()
    clickAdvance()
    advanceUntil(() => named('rosary_complete').length > 0)
    expect(named('rosary_complete')).toHaveLength(1)

    clickButton(/Saltear y Finalizar/) // termina sin letanías

    expect(named('rosary_complete')).toHaveLength(1)
    expect(named('litany_start')).toHaveLength(0)
  })

  it('11. con el flag en v2 no se completa al final (cierre-final no re-dispara complete)', () => {
    renderAppV2()
    clickAdvance()
    advanceUntil(() => named('rosary_complete').length > 0)
    clickButton(/Saltear y Finalizar/) // → cierre-final
    advanceUntil(() => false, 5)        // intentar avanzar más por las dudas

    expect(named('rosary_complete')).toHaveLength(1)
  })
})
