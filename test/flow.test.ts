import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { steps, stepsV2 } from '../src/data/prayerSteps'
import { resolveFlow, persistFlowAssignment } from '../src/flow'

// ---------------------------------------------------------------------------
// Flow structure (v2 opening) + the v1/v2 A/B assignment logic.
// resolveFlow() is pure given URL + localStorage + Math.random, so we drive it
// directly without rendering the app.
// ---------------------------------------------------------------------------

const inicio = (list: typeof steps) => list.find((s) => s.id === 'inicio')!

describe('Paso único de inicio en v2', () => {
  it('incluye señal de la cruz, invocación y Gloria (y no están credo/intenciones)', () => {
    const step = inicio(stepsV2)
    expect(step.kind).toBe('text')
    const text = step.kind === 'text' ? step.paragraphs.join('\n') : ''

    expect(text).toMatch(/señal de la Santa Cruz/i)
    expect(text).toMatch(/En el nombre del Padre, del Hijo y del Espíritu Santo/i)
    expect(text).toMatch(/Dios mío, ven en mi auxilio/i)
    expect(text).toMatch(/date prisa en socorrerme/i)
    expect(text).toMatch(/Gloria al Padre/i)

    // v2 colapsa la apertura a un solo paso
    expect(stepsV2.some((s) => s.id === 'credo')).toBe(false)
    expect(stepsV2.some((s) => s.id === 'intenciones-del-papa')).toBe(false)
  })

  it('el cambio es solo de v2: el inicio de v1 no trae la invocación ni el Gloria', () => {
    const step = inicio(steps)
    const text = step.kind === 'text' ? step.paragraphs.join('\n') : ''
    expect(text).toMatch(/señal de la Santa Cruz/i)
    expect(text).not.toMatch(/Dios mío, ven en mi auxilio/i)
    expect(text).not.toMatch(/Gloria al Padre/i)
  })
})

describe('Asignación A/B de flujo', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.pushState({}, '', '/') // sin override por URL
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const OFF = { abEnabled: false, forceV2: false }
  const ON = { abEnabled: true, forceV2: false }

  it('default de deploy = v2 para todos, aunque haya quedado v1 guardada del A/B', () => {
    // Visita nueva: v2 sin importar el azar, y sin guardar nada.
    vi.spyOn(Math, 'random').mockReturnValue(0.2)
    expect(resolveFlow()).toEqual({ version: 'v2', persistOnStart: false })
    // Visitante que durante la prueba quedó asignado a v1.
    persistFlowAssignment('v1')
    expect(resolveFlow()).toEqual({ version: 'v2', persistOnStart: false })
    // v1 sigue disponible como respaldo por URL.
    window.history.pushState({}, '', '/?flow=v1')
    expect(resolveFlow().version).toBe('v1')
  })

  it('ambos switches apagados → todos en v1, sin persistir', () => {
    expect(resolveFlow(OFF)).toEqual({ version: 'v1', persistOnStart: false })
  })

  it('FORCE_FLOW_V2 → todos en v2', () => {
    expect(resolveFlow({ abEnabled: false, forceV2: true })).toEqual({ version: 'v2', persistOnStart: false })
  })

  it('?flow= en la URL fuerza la versión por encima de los switches', () => {
    window.history.pushState({}, '', '/?flow=v2')
    expect(resolveFlow(OFF).version).toBe('v2')
    window.history.pushState({}, '', '/?flow=v1')
    expect(resolveFlow({ abEnabled: false, forceV2: true }).version).toBe('v1')
  })

  it('A/B encendido sin asignación previa: 50/50 según Math.random, para persistir al iniciar', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.2)
    expect(resolveFlow(ON)).toEqual({ version: 'v1', persistOnStart: true })

    vi.spyOn(Math, 'random').mockReturnValue(0.8)
    expect(resolveFlow(ON)).toEqual({ version: 'v2', persistOnStart: true })
  })

  it('A/B encendido con asignación guardada → sticky, sin volver a persistir', () => {
    localStorage.setItem('rv_flow_assignment', 'v2')
    vi.spyOn(Math, 'random').mockReturnValue(0.1) // no debería importar
    expect(resolveFlow(ON)).toEqual({ version: 'v2', persistOnStart: false })

    localStorage.setItem('rv_flow_assignment', 'v1')
    expect(resolveFlow(ON)).toEqual({ version: 'v1', persistOnStart: false })
  })

  it('persistFlowAssignment guarda el bucket y luego resolveFlow lo respeta', () => {
    expect(resolveFlow(ON).persistOnStart).toBe(true) // primera vez: aún no guardado
    persistFlowAssignment('v2')
    expect(localStorage.getItem('rv_flow_assignment')).toBe('v2')
    expect(resolveFlow(ON)).toEqual({ version: 'v2', persistOnStart: false })
  })

  it('sin localStorage (WebView / modo privado) → al azar por sesión, sin persistir', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    vi.spyOn(Math, 'random').mockReturnValue(0.9)
    const res = resolveFlow(ON)
    expect(res).toEqual({ version: 'v2', persistOnStart: false })

    // persistir tampoco debe tirar aunque el storage falle
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(() => persistFlowAssignment('v2')).not.toThrow()
    getItem.mockRestore()
    setItem.mockRestore()
  })

  it('reparto 50/50: buckets siguen el umbral 0.5 de Math.random', () => {
    const seq = [0.0, 0.49, 0.5, 0.99]
    const expected = ['v1', 'v1', 'v2', 'v2']
    let i = 0
    vi.spyOn(Math, 'random').mockImplementation(() => seq[i++])
    for (const want of expected) {
      localStorage.clear() // fuerza nueva asignación cada vez
      expect(resolveFlow(ON).version).toBe(want)
    }
  })
})
