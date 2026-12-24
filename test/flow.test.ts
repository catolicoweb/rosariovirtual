import { describe, it, expect } from 'vitest'
import { stepsV2 } from '../src/data/prayerSteps'

// Estructura del rosario: apertura de un solo paso.
describe('Paso único de inicio', () => {
  it('incluye señal de la cruz, invocación y Gloria (y no están credo/intenciones)', () => {
    const step = stepsV2.find((s) => s.id === 'inicio')!
    expect(step.kind).toBe('text')
    const text = step.kind === 'text' ? step.paragraphs.join('\n') : ''

    expect(text).toMatch(/señal de la Santa Cruz/i)
    expect(text).toMatch(/En el nombre del Padre, del Hijo y del Espíritu Santo/i)
    expect(text).toMatch(/Dios mío, ven en mi auxilio/i)
    expect(text).toMatch(/date prisa en socorrerme/i)
    expect(text).toMatch(/Gloria al Padre/i)

    // la apertura se colapsa a un solo paso
    expect(stepsV2.some((s) => s.id === 'credo')).toBe(false)
    expect(stepsV2.some((s) => s.id === 'intenciones-del-papa')).toBe(false)
  })
})
