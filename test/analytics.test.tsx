import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, fireEvent, act, screen, cleanup } from '@testing-library/react'
import App from '../src/App'

// ---------------------------------------------------------------------------
// These tests pin the GA4 analytics contract for the prayer flow WITHOUT GA:
// window.gtag is replaced by a spy and we assert the event sequence + params.
// Fake timers drive the 60 s abandon debounce without real waiting.
// ---------------------------------------------------------------------------

type GtagCall = { name: string; params: Record<string, unknown> }

const FLOW_VERSION = 'v2'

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
  it('1. rosary_start → progress step_number 0 → progress step_number 1, todos v2/santo_rosario', () => {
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
    clickButton(/Atrás/)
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
    advanceUntil(() => named('rosary_complete').length > 0)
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

describe('Coronilla de la Divina Misericordia', () => {
  it('muestra el Credo completo aunque la apertura del rosario no lo incluya', () => {
    renderApp('/divinamisericordia')
    clickAdvance() // señal de la cruz → Credo
    // Una vez en la vista de celular y otra en la de escritorio.
    expect(screen.getAllByText(/Creo en Dios, Padre Todopoderoso/)).toHaveLength(2)
  })
})

describe('litany_start', () => {
  it('7. letanías desde el menú → litany_start litany_source "menu"', () => {
    renderApp()
    clickButton(/^Menú$/)            // abrir menú desde el splash
    clickButton(/^Otras Oraciones$/)
    clickButton(/^Letanías a la Virgen$/)

    const litany = named('litany_start')
    expect(litany).toHaveLength(1)
    expect(litany[0].params.litany_source).toBe('menu')
  })
})

describe('Página de oraciones', () => {
  it('home → Otras oraciones → Coronilla: un solo rosary_start, recién al elegir el rezo', () => {
    renderApp()
    clickButton(/Otras oraciones/)
    expect(window.location.pathname).toBe('/oraciones')
    expect(calls).toHaveLength(0)

    clickButton(/Coronilla/)
    expect(window.location.pathname).toBe('/divinamisericordia')
    expect(named('rosary_start').map((c) => c.params.rosary_type)).toEqual(['coronilla'])
  })

  it('las letanías desde la lista mandan litany_source "oraciones"', () => {
    renderApp('/oraciones')
    clickButton(/Letanías/)
    expect(named('litany_start').map((c) => c.params.litany_source)).toEqual(['oraciones'])
  })

  it('se puede entrar directo, volver al inicio y volver con el botón del navegador', () => {
    renderApp('/oraciones')
    clickButton(/Volver al inicio/)
    expect(window.location.pathname).toBe('/')
    expect(screen.getAllByText('Iniciar Rosario').length).toBeGreaterThan(0)

    window.history.replaceState(null, '', '/oraciones')
    act(() => { window.dispatchEvent(new PopStateEvent('popstate')) })
    expect(screen.getAllByRole('heading', { name: 'Otras oraciones' }).length).toBeGreaterThan(0)
  })
})

describe('Menú con pestañas', () => {
  const sw = (name: string) => screen.getByRole('switch', { name })

  it('abre en Ajustes, con Otras Oraciones como segunda pestaña', () => {
    renderApp()
    clickButton(/^Menú$/)
    const tabs = screen.getAllByRole('button', { name: /^(Ajustes|Otras Oraciones)$/ })
    expect(tabs.map((b) => b.textContent)).toEqual(['Ajustes', 'Otras Oraciones'])
    act(() => { fireEvent.click(sw('Meditaciones')) })
    expect(localStorage.getItem('rv_show_meditaciones')).toBe('0')
  })

  it('elegir un misterio lo pone en la home', () => {
    renderApp()
    clickButton(/^Menú$/)
    clickButton(/^Otras Oraciones$/)
    clickButton(/^Dolorosos/)
    expect(screen.getAllByText('Martes y Viernes').length).toBeGreaterThan(0)
  })

  it('en medio del Rosario, cambiar "Inicio tradicional" no mueve de misterio', () => {
    renderApp('/?flow=v2&screen=decena')
    clickButton(/^Menú$/)
    act(() => { fireEvent.click(sw('Inicio tradicional')) })
    expect(screen.getAllByText(/Misterio 1 de 5/).length).toBeGreaterThan(0)
    act(() => { fireEvent.click(sw('Inicio tradicional')) })
    expect(screen.getAllByText(/Misterio 1 de 5/).length).toBeGreaterThan(0)
  })

  it('con el menú abierto, la barra espaciadora no avanza el Rosario', () => {
    renderApp('/?flow=v2&screen=decena')
    clickButton(/^Menú$/)
    act(() => { fireEvent.keyDown(sw('Meditaciones'), { key: ' ', code: 'Space' }) })
    act(() => { vi.advanceTimersByTime(350) })
    expect(document.querySelectorAll('[data-testid="v2-bead-filled"]')).toHaveLength(0)
    expect(screen.getAllByText('Padre nuestro').length).toBeGreaterThan(0)
  })

  it('pasar del Rosario a la Coronilla cuenta un intento de coronilla', () => {
    renderApp()
    clickAdvance()
    clickButton(/^Menú$/)
    clickButton(/^Otras Oraciones$/)
    clickButton(/^Coronilla/)
    expect(named('rosary_start').map((c) => c.params.rosary_type)).toEqual(['santo_rosario', 'coronilla'])
  })
})

describe('Aviso al cambiar de oración', () => {
  const elegir = (re: RegExp) => { clickButton(/^Menú$/); clickButton(/^Otras Oraciones$/); clickButton(re) }

  it('con el Rosario empezado pregunta, y "Seguir rezando" no cambia nada', () => {
    renderApp()
    clickAdvance(); clickAdvance()
    elegir(/^Coronilla/)
    expect(screen.getByRole('alertdialog').textContent).toMatch(/¿Cambiar de oración\?/)
    clickButton(/^Seguir rezando$/)
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(named('rosary_start')).toHaveLength(1)
    elegir(/^Coronilla/)
    clickButton(/^Cambiar$/)
    expect(window.location.pathname).toBe('/divinamisericordia')
    expect(named('rosary_start')).toHaveLength(2)
  })

  it('también pregunta al elegir otros misterios, pero no los que ya se rezan', () => {
    renderApp('/?flow=v2&screen=decena')
    clickButton(/^Menú$/); clickButton(/^Otras Oraciones$/)
    const actual = screen.getAllByRole('button', { pressed: true }).find((b) => /·|Jue/.test(b.textContent ?? ''))!
    act(() => { fireEvent.click(actual) })
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(screen.queryByRole('button', { name: /^Otras Oraciones$/ })).toBeNull()
    elegir(/^Coronilla/)
    clickButton(/^Seguir rezando$/)
    clickButton(/^Menú$/); clickButton(/^Otras Oraciones$/)
    const otro = screen.getAllByRole('button', { pressed: false }).find((b) => /^(Gozosos|Dolorosos|Gloriosos|Luminosos)/.test(b.textContent ?? ''))!
    act(() => { fireEvent.click(otro) })
    expect(screen.getByRole('alertdialog')).toBeTruthy()
  })

  it('no pregunta si todavía no se avanzó', () => {
    renderApp()
    clickAdvance()
    elegir(/^Coronilla/)
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(window.location.pathname).toBe('/divinamisericordia')
  })
})

describe('Rosario en compu', () => {
  it('muestra la imagen del misterio y los nombres de los cinco misterios', () => {
    renderApp('/?flow=v2&screen=decena')
    const nav = screen.getAllByRole('navigation').find((n) => /Oraciones iniciales/.test(n.textContent ?? ''))!
    expect(nav.querySelectorAll('button')).toHaveLength(7)
    expect(nav.querySelector('[aria-current="step"]')?.textContent).toMatch(/^I\D{5,}/)
    expect(screen.getAllByText('Rosario Virtual').length).toBeGreaterThan(0)
  })
})

describe('Flujo del rosario', () => {
  it('8. step_number 0 al terminar el paso único de inicio, con flow_version "v2"', () => {
    renderApp()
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
    renderApp()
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

  it('10. terminar sin letanías en la pantalla final → un solo rosary_complete, ningún litany_start', () => {
    renderApp()
    clickAdvance()
    advanceUntil(() => named('rosary_complete').length > 0)
    expect(named('rosary_complete')).toHaveLength(1)

    clickButton(/^Terminar$/) // pantalla final, termina sin sumar nada

    expect(named('rosary_complete')).toHaveLength(1)
    expect(named('litany_start')).toHaveLength(0)
  })

  it('11. tras la Salve hay exactamente un rosary_complete, se toque Terminar o se elijan las letanías', () => {
    // (a) termina con "Terminar"
    renderApp()
    clickAdvance()
    advanceUntil(() => named('rosary_complete').length > 0)
    clickButton(/^Terminar$/)
    expect(named('rosary_complete')).toHaveLength(1)

    // (b) elige las letanías desde la pantalla final
    cleanup()
    renderApp()
    clickAdvance()
    advanceUntil(() => named('rosary_complete').length > 0)
    clickButton(/Letanías de la Virgen/)
    expect(named('rosary_complete')).toHaveLength(1)
    expect(named('litany_start')).toHaveLength(1)
  })

  it('12. rosary_reached_closing se dispara una sola vez al llegar a la Salve', () => {
    renderApp()
    clickAdvance()
    advanceUntil(() => named('rosary_reached_closing').length > 0)

    const rc = named('rosary_reached_closing')
    expect(rc).toHaveLength(1)
    expect(rc[0].params.flow_version).toBe('v2')
    expect(rc[0].params.rosary_type).toBe('santo_rosario')
    expect(rc[0].params.mystery_name).toBeTruthy()

    // una sola vez por intento aunque se complete el rezo
    advanceUntil(() => named('rosary_complete').length > 0)
    expect(named('rosary_reached_closing')).toHaveLength(1)
  })
})

describe('Contador de decena (v2)', () => {
  it('Padre nuestro → 10 Ave Marías → Gloria con botón "Siguiente", y dispara rosary_progress', () => {
    renderApp()
    clickAdvance() // splash → inicio (rosary_start)
    advanceUntil(() => hasProgress(0)) // fin del inicio → primer misterio (estado Padre nuestro)

    const btn = () => screen.getByTestId('prayer-advance')
    const filledBeads = () => document.querySelectorAll('[data-testid="v2-bead-filled"]').length

    // Estado Padre nuestro: cuentas vacías, botón "Siguiente".
    expect(btn().textContent?.trim()).toBe('Siguiente')
    expect(filledBeads()).toBe(0)
    expect(screen.getAllByText(/Padre nuestro/i).length).toBeGreaterThan(0)

    // 11 toques (Padre nuestro + 10 Ave Marías); el botón sigue diciendo "Siguiente".
    for (let i = 0; i < 11; i++) {
      expect(btn().textContent?.trim()).toBe('Siguiente')
      act(() => { fireEvent.click(btn()) })
      act(() => { vi.advanceTimersByTime(350) })
    }

    // Tras la 10ª Ave María: 10 cuentas llenas, Gloria, botón "Siguiente misterio".
    expect(filledBeads()).toBe(10)
    expect(btn().textContent).toMatch(/Siguiente misterio/)
    expect(hasProgress(1)).toBe(false) // todavía no dejó la decena

    act(() => { fireEvent.click(btn()) })
    act(() => { vi.advanceTimersByTime(350) })
    expect(hasProgress(1)).toBe(true) // al cerrar la decena se dispara el progreso del misterio 1
  })

  it('con la jaculatoria de Fátima encendida, el cierre de la decena la muestra', () => {
    localStorage.setItem('rv_v2_fatima', '1')
    renderApp()
    clickAdvance()
    advanceUntil(() => hasProgress(0))
    // 11 toques (Padre nuestro + 10 Ave Marías) para llegar al Gloria/Fátima.
    for (let n = 0; n < 11; n++) {
      const b = screen.getByTestId('prayer-advance')
      act(() => { fireEvent.click(b) })
      act(() => { vi.advanceTimersByTime(350) })
    }
    expect(screen.getAllByText(/Oración de Fátima/i).length).toBeGreaterThan(0)
  })
})

describe('Barra inferior fija (v2 mobile)', () => {
  it('tras 12 toques de "Siguiente" el botón sigue montado y fuera del área que scrollea/anima', () => {
    renderApp()
    clickAdvance() // splash → inicio
    advanceUntil(() => hasProgress(0)) // ya estamos en la decena (Padre nuestro)

    // jsdom no calcula layout, así que no se puede medir el viewport real. En su
    // lugar verificamos el invariante estructural que mantiene el botón a la vista:
    // vive FUERA del contenedor que scrollea y se anima en la transición, por lo
    // que la transición entre pasos nunca lo mueve ni lo saca de pantalla.
    for (let n = 0; n < 12; n++) {
      const btn = screen.getByTestId('prayer-advance')
      const scroll = screen.getByTestId('v2-mobile-scroll')
      expect(scroll.contains(btn)).toBe(false)
      act(() => { fireEvent.click(btn) })
      act(() => { vi.advanceTimersByTime(350) })
    }

    // Sigue presente después de los 12 toques.
    expect(screen.queryByTestId('prayer-advance')).not.toBeNull()
    const btn = screen.getByTestId('prayer-advance')
    expect(screen.getByTestId('v2-mobile-scroll').contains(btn)).toBe(false)
  })
})

describe('Volver atrás en la decena (v2)', () => {
  it('"Atrás" retrocede un paso y vacía la última cuenta; vuelve al Padre nuestro sin eventos duplicados', () => {
    renderApp()
    clickAdvance() // splash → inicio
    advanceUntil(() => hasProgress(0)) // decena, Padre nuestro (0 cuentas)

    const filledBeads = () => document.querySelectorAll('[data-testid="v2-bead-filled"]').length
    const btn = () => screen.getByTestId('prayer-advance')
    const clickBack = () => {
      const b = screen.getAllByRole('button', { name: /Atrás/i })[0]
      act(() => { fireEvent.click(b) })
      act(() => { vi.advanceTimersByTime(350) })
    }

    // Avanzar hasta tener 3 Ave Marías rezadas (3 cuentas llenas).
    while (filledBeads() < 3) {
      act(() => { fireEvent.click(btn()) })
      act(() => { vi.advanceTimersByTime(350) })
    }
    expect(filledBeads()).toBe(3)

    const startsBefore = named('rosary_start').length
    const progressBefore = named('rosary_progress').length

    // Volver 4 veces: cada paso vacía la última cuenta hasta llegar al Padre nuestro.
    clickBack(); expect(filledBeads()).toBe(2)
    clickBack(); expect(filledBeads()).toBe(1)
    clickBack(); expect(filledBeads()).toBe(0)
    clickBack() // ya en el Padre nuestro

    expect(filledBeads()).toBe(0)
    expect(screen.getAllByText(/Padre nuestro/i).length).toBeGreaterThan(0)
    expect(btn().textContent?.trim()).toBe('Siguiente')

    // Volver atrás no dispara eventos nuevos.
    expect(named('rosary_start').length).toBe(startsBefore)
    expect(named('rosary_progress').length).toBe(progressBefore)
  })
})

describe('Deep-links de revisión (v2)', () => {
  it('?screen=decena abre la decena en el Padre nuestro', () => {
    renderApp('/?flow=v2&screen=decena')
    expect(screen.getAllByText(/Misterio 1 de 5/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Padre nuestro/i).length).toBeGreaterThan(0)
  })
  it('?screen=cierre abre la Salve', () => {
    renderApp('/?flow=v2&screen=cierre')
    expect(screen.getAllByText(/La Salve/i).length).toBeGreaterThan(0)
  })
  it('?screen=final abre la pantalla final', () => {
    renderApp('/?flow=v2&screen=final')
    expect(screen.getAllByText(/Rezaste el Santo Rosario/i).length).toBeGreaterThan(0)
  })
})

describe('Visitantes que venían de la prueba A/B', () => {
  it('quien tenía v1 asignada pasa a v2, incluso con ?flow=v1, y conserva sus preferencias', () => {
    const prefs = {
      rv_flow_assignment: 'v1',
      rv_rosary_in_progress: '1',
      rv_show_meditaciones: '0',
      rv_latin_prayers: '1',
      rv_prayer_expanded: '1',
      'rv-text-size': '4',
    }
    for (const [k, v] of Object.entries(prefs)) localStorage.setItem(k, v)
    renderApp('/?flow=v1')
    clickAdvance()
    clickAdvance()

    expect(screen.getAllByText(/Misterio 1 de 5/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Pater noster/i).length).toBeGreaterThan(0) // latín
    const start = named('rosary_start')[0]
    expect(start.params.flow_version).toBe('v2')
    expect(start.params.is_reconnected).toBe(1) // había dejado un rezo a medias
    for (const [k, v] of Object.entries(prefs)) expect(localStorage.getItem(k)).toBe(v)
  })
})

describe('Rezar solo una decena', () => {
  it('usa rosary_type "decena" en start y complete, sin oraciones iniciales', () => {
    renderApp()
    clickButton(/Rezar 1 decena/)

    const starts = named('rosary_start')
    expect(starts).toHaveLength(1)
    expect(starts[0].params.rosary_type).toBe('decena')

    advanceUntil(() => named('rosary_complete').length > 0)
    const complete = named('rosary_complete')
    expect(complete).toHaveLength(1)
    expect(complete[0].params.rosary_type).toBe('decena')
    expect(complete[0].params.type).toBe('decena')
    // no hay tramo de oraciones iniciales en una sola decena
    expect(hasProgress(0)).toBe(false)
    // la pantalla final dice "Rezaste una decena"
    expect(screen.getAllByText(/Rezaste una decena/i).length).toBeGreaterThan(0)
  })
  it('volver al inicio y tocar "Iniciar Rosario" reza el rosario completo', () => {
    renderApp()
    clickButton(/Rezar 1 decena/)
    clickButton(/Atrás/) // → inicio
    clickButton(/Iniciar Rosario/)

    expect(named('rosary_start').map((c) => c.params.rosary_type)).toEqual(['decena', 'santo_rosario'])
    expect(screen.getAllByText('Oraciones iniciales').length).toBeGreaterThan(0)
    expect(named('rosary_progress')).toHaveLength(0)
    clickAdvance()
    expect(hasProgress(0)).toBe(true)
  })
})

describe('Rosario en inglés', () => {
  it('de punta a punta no deja textos en español y manda los mismos eventos', () => {
    const spanish = /[¿¡ñáíóú]|\b(Atrás|Siguiente|Misterios?|Padre|Santo|Rosario|Oraciones|Gloria al|Faltan?|Mañana|Terminar|Listo|Señal|Jaculatoria|Ofrecer|Inicio|minutos?|Letan|Si quieres|barra)\b/i
    const run = (idioma: 'es' | 'en') => {
      cleanup()
      localStorage.clear()
      localStorage.setItem('rv_idioma', idioma)
      localStorage.setItem('rv_v2_inicio_tradicional', '1')
      localStorage.setItem('rv_v2_fatima', '1')
      renderApp('/?flow=v2&screen=ajustes') // con el menú de ajustes abierto
      const check = () => {
        const labels = [...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label'))
        const seen = [...labels.filter((l) => l !== 'Rosario'), ...document.querySelectorAll('body *')]
          .map((x) => (typeof x === 'string' ? x : [...((x as Element)?.childNodes ?? [])].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('')))
          .filter((x) => x && x !== 'Español' && x !== 'Rosario Virtual' && spanish.test(x.replace(/F[áa]tima/g, '')))
        if (idioma === 'en') expect(seen).toEqual([])
        else expect(seen.length).toBeGreaterThan(0)
      }
      check()
      for (let i = 0; i < 90 && named('rosary_complete').length === 0; i++) { clickAdvance(); check() }
      clickButton(idioma === 'en' ? /For the Pope's intentions/ : /intenciones del Papa/)
      check()
      return calls.map((c) => ({ ...c, params: { ...c.params, language: undefined } }))
    }
    const es = run('es')
    expect(es.at(-1)?.name).toBe('papa_intentions_start')
    expect(run('en')).toEqual(es)
  })
})

describe('modo simple', () => {
  const start = () => clickButton(/Rezar 1 decena/)
  const toggle = (name: RegExp) => act(() => { fireEvent.click(screen.getByRole('button', { name })) })

  it('cuenta un uso por rezo, y también cuando el modo quedó recordado', () => {
    renderApp()
    start()
    expect(named('rosary_start')).toHaveLength(1)
    expect(named('simple_mode_use')).toHaveLength(0)
    toggle(/modo simple/)
    toggle(/modo completo/)
    toggle(/modo simple/)
    expect(named('simple_mode_use').map((c) => c.params.simple_mode_source)).toEqual(['button'])
    expect(named('simple_mode_exit')).toHaveLength(1)

    cleanup() // nueva visita
    renderApp()
    start()
    expect(named('simple_mode_use').map((c) => c.params.simple_mode_source)).toEqual(['remembered'])
  })
})
