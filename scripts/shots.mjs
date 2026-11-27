import { chromium } from 'playwright'

const base = process.env.BASE || 'http://localhost:4173'
const screens = ['inicio', 'decena', 'cierre', 'final']
const widths = [390, 1440]

const b = await chromium.launch()
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, locale: 'es-AR' })
  await ctx.addInitScript(() => { try { localStorage.setItem('rv_idioma', 'es') } catch { /* noop */ } })
  const p = await ctx.newPage()
  for (const s of screens) {
    await p.goto(`${base}/?flow=v2&screen=${s}`, { waitUntil: 'load' })
    await p.waitForTimeout(700)
    await p.screenshot({ path: `/tmp/v2-${s}-${w}.png` })
    console.log(`shot v2-${s}-${w}`)
  }
  await ctx.close()
}
await b.close()
