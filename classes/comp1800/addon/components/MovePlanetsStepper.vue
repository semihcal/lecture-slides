<script setup lang="ts">
// Steps SolarSystem.movePlanets() for one planet of the lecture's program
// (sun mass 10 at (0, 0), G = .1, time = .001). Shows the values each line of
// the loop body computes, the orbit so far, and the velocity and acceleration
// arrows (week12-3). Values match Python 3.13 (rounded for display).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const PLANETS = [
  { name: 'Mercury', distance: 0.25, yVelocity: 2, color: 'blue', fill: '#2563eb', view: 0.3 },
  { name: 'Earth', distance: 0.3, yVelocity: 2, color: 'green', fill: '#15803d', view: 0.5 },
  { name: 'Mars', distance: 0.5, yVelocity: 1.63, color: 'red', fill: '#dc2626', view: 1.05 },
  { name: 'Jupiter', distance: 0.7, yVelocity: 1, color: 'black', fill: '#111827', view: 0.75 },
]
const G = 0.1
const TIME = 0.001
const SUN_MASS = 10
const MAX = 2000

const s = useSyncedState('moveplanets', { p: 2, steps: 0 })

interface Rec { x: number; y: number; dx: number; dy: number; dist: number; ax: number; ay: number; xv: number; yv: number }

const run = computed(() => {
  const pl = PLANETS[s.p]
  let x = pl.distance
  let y = 0
  let xv = 0
  let yv = pl.yVelocity
  const trail: [number, number][] = [[x, y]]
  let last: Rec | null = null
  for (let i = 0; i < s.steps; i++) {
    x = x + TIME * xv
    y = y + TIME * yv
    const dx = 0 - x
    const dy = 0 - y
    const dist = Math.sqrt(dx ** 2 + dy ** 2)
    const ax = G * SUN_MASS * dx / dist ** 3
    const ay = G * SUN_MASS * dy / dist ** 3
    xv = xv + TIME * ax
    yv = yv + TIME * ay
    last = { x, y, dx, dy, dist, ax, ay, xv, yv }
    if (i % 5 === 4 || i === s.steps - 1) trail.push([x, y])
  }
  return { pl, x, y, xv, yv, trail, last }
})

function fmt(v: number) {
  if (Math.abs(v) < 5e-5) return '0.0000'
  return v.toFixed(4)
}

const rows = computed(() => {
  const r = run.value.last
  if (!r) return []
  return [
    { line: '5–6', code: 'getX(), getY()', val: `${fmt(r.x)}, ${fmt(r.y)}` },
    { line: '7–8', code: 'deltaX, deltaY', val: `${fmt(r.dx)}, ${fmt(r.dy)}` },
    { line: '9', code: 'distance', val: fmt(r.dist) },
    { line: '10–11', code: 'accelerationX, accelerationY', val: `${fmt(r.ax)}, ${fmt(r.ay)}` },
    { line: '12–13', code: 'new xVelocity, yVelocity', val: `${fmt(r.xv)}, ${fmt(r.yv)}` },
  ]
})

function step(n: number) {
  s.steps = Math.min(MAX, s.steps + n)
}
function pick(i: number) {
  s.p = i
  s.steps = 0
}

const message = computed(() => {
  const { pl, last } = run.value
  if (!last) return `${pl.name} starts at (${pl.distance}, 0) moving straight up with yVelocity ${pl.yVelocity}. Step runs the loop body of movePlanets() once.`
  if (s.steps >= MAX) return `All ${MAX} steps are done. The acceleration always points at the sun, which bends ${pl.name}'s path into an orbit.`
  return `After ${s.steps} step${s.steps === 1 ? '' : 's'}, ${pl.name} is ${fmt(last.dist)} from the sun. The acceleration points at the sun and changes the velocity a little.`
})

// drawing: each planet's view (its farthest distance) fills the SVG, y up
const sc = computed(() => 150 / run.value.pl.view)
const px = (x: number) => x * sc.value
const py = (y: number) => -y * sc.value
const trailPts = computed(() => run.value.trail.map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join(' '))
const velEnd = computed(() => {
  const r = run.value
  return [px(r.x) + r.xv * 28, py(r.y) - r.yv * 28]
})
const accEnd = computed(() => {
  const r = run.value.last
  if (!r) return null
  const mag = Math.hypot(r.ax, r.ay)
  const len = Math.min(55, 3.5 * mag) // arrow length in pixels, capped
  return [px(r.x) + r.ax / mag * len, py(r.y) - r.ay / mag * len]
})
</script>

<template>
  <div class="mp" @keydown.stop>
    <div class="mp-left">
      <div class="mp-btns" role="group" aria-label="Planet">
        <button v-for="(pl, i) in PLANETS" :key="pl.name" type="button" :class="{ on: s.p === i }" :aria-pressed="s.p === i" @click="pick(i)">{{ pl.name }}</button>
      </div>
      <div class="mp-btns" role="group" aria-label="Steps">
        <button type="button" :disabled="s.steps >= MAX" @click="step(1)">Step</button>
        <button type="button" :disabled="s.steps >= MAX" @click="step(100)">+100 steps</button>
        <button type="button" :disabled="s.steps === 0" @click="s.steps = 0">Start over</button>
        <span class="mp-count">step {{ s.steps }} / {{ MAX }}</span>
      </div>
      <table class="mp-table">
        <thead><tr><th>line</th><th>variable</th><th>value</th></tr></thead>
        <tbody>
          <template v-if="!rows.length">
            <tr><td>start</td><td><code>x, y</code></td><td class="mp-val">{{ run.pl.distance }}, 0</td></tr>
            <tr><td>start</td><td><code>xVelocity, yVelocity</code></td><td class="mp-val">0, {{ run.pl.yVelocity }}</td></tr>
            <tr><td colspan="3" class="mp-empty">No step yet.</td></tr>
          </template>
          <tr v-for="r in rows" :key="r.line"><td>{{ r.line }}</td><td><code>{{ r.code }}</code></td><td class="mp-val">{{ r.val }}</td></tr>
        </tbody>
      </table>
    </div>
    <div class="mp-right">
    <svg viewBox="-165 -165 330 330" class="mp-svg" role="img" :aria-label="`${run.pl.name} orbiting the sun after ${s.steps} steps`">
      <defs>
        <marker id="mp-head-v" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#3730a3" /></marker>
        <marker id="mp-head-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#c2410c" /></marker>
      </defs>
      <line x1="-160" y1="0" x2="160" y2="0" stroke="#e2e8f0" stroke-width="1.5" />
      <line x1="0" y1="-160" x2="0" y2="160" stroke="#e2e8f0" stroke-width="1.5" />
      <circle cx="0" cy="0" r="11" fill="#facc15" stroke="#a16207" stroke-width="2" />
      <text x="0" y="30" text-anchor="middle" class="mp-lbl" fill="#a16207">sun</text>
      <polyline :points="trailPts" fill="none" :stroke="run.pl.fill" stroke-width="2" stroke-opacity="0.6" />
      <line :x1="px(run.x)" :y1="py(run.y)" :x2="velEnd[0]" :y2="velEnd[1]" stroke="#3730a3" stroke-width="3" marker-end="url(#mp-head-v)" />
      <line v-if="accEnd" :x1="px(run.x)" :y1="py(run.y)" :x2="accEnd[0]" :y2="accEnd[1]" stroke="#c2410c" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#mp-head-a)" />
      <circle :cx="px(run.x)" :cy="py(run.y)" r="7" :fill="run.pl.fill" />
    </svg>
    <p class="mp-note">Rounded to 4 decimal places. <span class="k-v">Solid arrow: velocity</span>. <span class="k-a">Dashed: acceleration</span>.</p>
    </div>
    <p class="mp-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.mp { display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 4px 28px; font-size: 19px; }
.mp-btns { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-bottom: 6px; }
.mp-btns button { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.mp-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.mp-btns button:disabled { opacity: 0.45; cursor: default; }
.mp-count { font-size: 18px; color: #475569; }
.mp-table { border-collapse: collapse; width: 100%; font-size: 18px; margin: 0; }
.mp-table th, .mp-table td { border-bottom: 1px solid #e2e8f0; padding: 2px 6px; text-align: left; line-height: 1.2; }
.mp-table td:first-child { white-space: nowrap; }
.mp-table th { color: #475569; font-weight: 600; }
.mp-table code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.mp-val { font-family: var(--slidev-font-mono, monospace); color: #9a3412; white-space: nowrap; }
.mp-empty { color: #475569; }
.mp-note { font-size: 18px; color: #64748b; margin: 4px 0 0; line-height: 1.25; }
.mp-svg { display: block; width: 100%; max-height: 230px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; grid-row: span 1; }
.mp-lbl { font-size: 18px; }
.k-v { color: #3730a3; }
.k-a { color: #c2410c; }
.mp-msg { grid-column: 1 / -1; margin: 0; font-size: 18px; line-height: 1.3; }
</style>
