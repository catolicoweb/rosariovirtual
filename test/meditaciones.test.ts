import { describe, it, expect } from 'vitest'
import { meditacionAt } from '../src/data/meditaciones'

// Los 4 grupos de misterios, con los mismos ids que usa mystery.id.
const GRUPOS = ['gozosos', 'dolorosos', 'gloriosos', 'luminosos'] as const

// Contrato de la decena v2: en las 10 Ave Marías de cada uno de los 20
// misterios, meditacionAt debe devolver una meditación (nunca null ni vacío),
// en ambos idiomas. Esto cubre el bug de los luminosos que no mostraban
// meditación: si el mapeo de algún grupo se rompe, este test falla.
describe('meditacionAt — los 20 misterios tienen meditación en las 10 Ave Marías', () => {
  for (const idioma of ['es', 'en'] as const) {
    for (const grupo of GRUPOS) {
      for (let misterio = 1; misterio <= 5; misterio++) {
        it(`${grupo} · misterio ${misterio} · ${idioma}`, () => {
          for (let aveIndex = 0; aveIndex < 10; aveIndex++) {
            const med = meditacionAt(idioma, grupo, misterio, aveIndex)
            expect(med, `${grupo}/${misterio}/${idioma}/ave${aveIndex + 1}`).toBeTruthy()
            expect(typeof med).toBe('string')
          }
        })
      }
    }
  }
})
