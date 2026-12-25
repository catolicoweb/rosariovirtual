export type Pt = { x: number; y: number }

export type RosaryShape = { wobble?: number; ry?: number; pendant?: number; compact?: boolean }

// ── Parametric geometry, computed in JS and cached per wobble ────────────────
// `pendant` es el largo del colgante. `compact` junta sus cuentas y achica los
// márgenes, para el rosario que se ve en el celular.
export function buildGeometry({ wobble = 1.15, ry = 202, pendant = 292, compact = false }: RosaryShape = {}) {
  const k = wobble
  const rx = 148
  const hang = pendant / 292
  const N = 1400

  // Closed, gently rippling loop sampled from the bottom point (θ = π/2)
  const raw: Pt[] = []
  for (let i = 0; i < N; i++) {
    const theta = Math.PI / 2 + (i / N) * Math.PI * 2
    const w =
      1 +
      k * (0.055 * Math.sin(3 * theta + 0.7) + 0.03 * Math.sin(5 * theta + 2.1) + 0.022 * Math.cos(2 * theta - 0.4))
    let x = rx * w * Math.cos(theta) + k * 11 * Math.sin(2 * theta)
    const y = ry * w * Math.sin(theta)
    x += 0.07 * y // shear so it hangs naturally
    raw.push({ x, y })
  }

  // Loop path: join every 12th point, then close
  let d = ''
  for (let i = 0; i < N; i += 12) {
    d += `${i === 0 ? 'M' : 'L'} ${raw[i].x.toFixed(2)} ${raw[i].y.toFixed(2)} `
  }
  d += 'Z'

  // Cumulative arc length over the full-resolution closed curve
  const cum: number[] = new Array(N + 1)
  cum[0] = 0
  for (let i = 1; i <= N; i++) {
    const a = raw[i % N]
    const b = raw[i - 1]
    cum[i] = cum[i - 1] + Math.hypot(a.x - b.x, a.y - b.y)
  }
  const L = cum[N]
  const at = (s: number): Pt => {
    s = ((s % L) + L) % L
    let lo = 0
    let hi = N
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cum[mid] < s) lo = mid + 1
      else hi = mid
    }
    const i1 = Math.max(1, lo)
    const i0 = i1 - 1
    const seg = cum[i1] - cum[i0] || 1
    const t = (s - cum[i0]) / seg
    const a = raw[i0 % N]
    const b = raw[i1 % N]
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
  }

  // 55 loop beads; every 11th (index % 11 === 0) is an Our Father (larger)
  const loopBeads: Pt[] = []
  for (let bi = 0; bi < 55; bi++) loopBeads.push(at(((bi + 0.62) * L) / 55))

  // Pendant: cubic Bézier from the loop's bottom point
  const P0 = raw[0]
  const C1 = { x: P0.x + 30 * k * hang, y: P0.y + 86 * hang }
  const C2 = { x: P0.x - 22 * k * hang, y: P0.y + 182 * hang }
  const P3 = { x: P0.x + 9 * k * hang, y: P0.y + pendant }
  const cubic = (t: number): Pt => {
    const mt = 1 - t
    return {
      x: mt * mt * mt * P0.x + 3 * mt * mt * t * C1.x + 3 * mt * t * t * C2.x + t * t * t * P3.x,
      y: mt * mt * mt * P0.y + 3 * mt * mt * t * C1.y + 3 * mt * t * t * C2.y + t * t * t * P3.y,
    }
  }
  const pend: Pt[] = []
  for (let i = 0; i <= 400; i++) pend.push(cubic(i / 400))
  const pcum: number[] = [0]
  for (let i = 1; i < pend.length; i++) pcum[i] = pcum[i - 1] + Math.hypot(pend[i].x - pend[i - 1].x, pend[i].y - pend[i - 1].y)
  const PL = pcum[pcum.length - 1]
  const atFrac = (f: number): Pt => {
    const target = f * PL
    let i = 1
    while (i < pcum.length && pcum[i] < target) i++
    const i0 = i - 1
    const i1 = Math.min(i, pcum.length - 1)
    const seg = pcum[i1] - pcum[i0] || 1
    const t = (target - pcum[i0]) / seg
    return { x: pend[i0].x + (pend[i1].x - pend[i0].x) * t, y: pend[i0].y + (pend[i1].y - pend[i0].y) * t }
  }

  const medal = atFrac(0.06)
  const ave = (compact ? [0.28, 0.41, 0.54] : [0.3, 0.41, 0.52]).map(atFrac)
  const pnPend = atFrac(compact ? 0.74 : 0.72)
  const crossCenter = atFrac(0.955)
  const cA = atFrac(0.945)
  const cB = atFrac(0.965)
  const crossAngle = (Math.atan2(cB.y - cA.y, cB.x - cA.x) * 180) / Math.PI - 90

  const pendD = `M ${P0.x.toFixed(2)} ${P0.y.toFixed(2)} C ${C1.x.toFixed(2)} ${C1.y.toFixed(2)}, ${C2.x.toFixed(2)} ${C2.y.toFixed(2)}, ${P3.x.toFixed(2)} ${P3.y.toFixed(2)}`

  // Highest point of the loop — the sway pivot
  let top = raw[0]
  for (const p of raw) if (p.y < top.y) top = p

  // Bounding box (+ cross extent) for the viewBox
  const all: Pt[] = [...loopBeads, ...pend, medal, ...ave, pnPend, crossCenter]
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const p of all) {
    minX = Math.min(minX, p.x)
    minY = Math.min(minY, p.y)
    maxX = Math.max(maxX, p.x)
    maxY = Math.max(maxY, p.y)
  }
  maxY += 46 // room for the cross below its centre
  const pad = compact ? 22 : 34
  const width = maxX - minX + 2 * pad
  const height = maxY - minY + 2 * pad
  const viewBox = `${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} ${width.toFixed(1)} ${height.toFixed(1)}`

  // Alto del círculo de cuentas en fracciones del viewBox: ahí adentro va el texto.
  const loopYs = raw.map((p) => p.y)
  const loop = {
    top: (Math.min(...loopYs) - (minY - pad)) / height,
    bottom: (Math.max(...loopYs) - (minY - pad)) / height,
  }

  return { d, pendD, loopBeads, medal, ave, pnPend, crossCenter, crossAngle, top, viewBox, width, height, loop }
}
