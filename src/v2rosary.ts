import type { BeadState, RosaryModel } from './components/RosaryProgress'

// Maps the v2 progress onto the ornate 55-bead rosary graphic (5 decades ×
// [1 Our Father + 10 Hail Marys]). The Our Father is content in v2, so its bead
// is simply marked done while that decade is active.
export function buildV2Rosary(kind: 'step' | 'done', segment: number, sequenceIndex: number) {
  const loop: BeadState[] = Array(55).fill('todo')
  if (kind === 'done' || segment >= 6) {
    // Final screen or the closing (Salve): the five decades are all prayed.
    loop.fill('done')
    return { loop, cross: 'done' as BeadState, tail: ['done', 'done', 'done', 'done'] as BeadState[], medal: 'done' as BeadState }
  }
  const curMys = segment >= 1 && segment <= 5 ? segment : 0
  for (let d = 0; d < 5; d++) {
    const base = d * 11
    const decadeNum = d + 1
    if (curMys > decadeNum) {
      for (let k = 0; k < 11; k++) loop[base + k] = 'done'
    } else if (curMys === decadeNum) {
      // seq 0 = Our Father, 1..10 = Hail Marys, 11 = Gloria.
      loop[base] = sequenceIndex === 0 ? 'active' : 'done'
      for (let j = 1; j <= 10; j++) {
        loop[base + j] = sequenceIndex > j ? 'done' : sequenceIndex === j ? 'active' : 'todo'
      }
    }
  }
  const opened = segment >= 1
  return {
    loop,
    cross: (opened ? 'done' : 'active') as BeadState,
    tail: (opened ? ['done', 'done', 'done', 'done'] : ['todo', 'todo', 'todo', 'todo']) as BeadState[],
    medal: (opened ? 'done' : 'todo') as BeadState,
  }
}

// Inicio tradicional: el Padre nuestro, las tres Ave Marías y el Gloria van
// subiendo por el colgante, desde la cruz hasta la medalla.
export function buildThreeHailMarysRosary(sequenceIndex: number): RosaryModel {
  const at = (order: number): BeadState => (order < sequenceIndex ? 'done' : order === sequenceIndex ? 'active' : 'todo')
  return { loop: Array(55).fill('todo'), cross: 'done', tail: [at(3), at(2), at(1), at(0)], medal: at(4) }
}
