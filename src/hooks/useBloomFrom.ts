import { useState } from 'react'

// Desde qué cuenta rezada brotan las rosas. Brota solo la que se acaba de rezar:
// las que ya estaban al abrir la pantalla, al volver atrás o al saltar a otro
// misterio aparecen quietas.
export function useBloomFrom(prayed: number): number {
  const [seen, setSeen] = useState({ prayed, from: prayed })
  if (seen.prayed === prayed) return seen.from
  const from = prayed === seen.prayed + 1 ? seen.from : prayed
  setSeen({ prayed, from })
  return from
}
