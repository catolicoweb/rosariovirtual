import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { RosaryProgress, type BeadState } from '../src/components/RosaryProgress'

const beads = (n: number, state: BeadState): BeadState[] => Array(n).fill(state)
const count = (root: HTMLElement, color: string) => root.querySelectorAll(`[data-rose="${color}"]`).length

describe('rosas en el rosario de la compu', () => {
  it('pinta de blanco los Padrenuestros y de rojo el resto', () => {
    const { container } = render(
      <RosaryProgress loop={beads(55, 'done')} medal="done" tail={beads(4, 'done')} cross="done" roses />,
    )
    expect(count(container, 'white')).toBe(6) // 5 decenas + 1 del colgante
    expect(count(container, 'red')).toBe(54) // 50 Ave Marías + 3 del colgante + medalla
  })

  it('no usa rosas en las otras devociones', () => {
    const { container } = render(
      <RosaryProgress loop={beads(55, 'done')} medal="done" tail={beads(4, 'done')} cross="done" />,
    )
    expect(count(container, 'white') + count(container, 'red')).toBe(0)
  })
})
