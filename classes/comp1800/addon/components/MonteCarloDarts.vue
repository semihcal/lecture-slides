<script setup lang="ts">
// Monte Carlo estimate of π. Darts land at random points (x, y) in the
// 1 × 1 square; a dart is a hit when x*x + y*y <= 1 (inside the quarter
// circle). The estimate is 4 · hits / darts. The darts come from a seeded
// random generator, so every open window draws exactly the same darts.
import { computed, onMounted, ref, watch } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const MAX = 10000
const s = useSyncedState('montecarlodarts', {
  seed: Math.floor(Math.random() * 2 ** 31),
  count: 0,
}, { shareInitial: true })

// mulberry32: a small seeded random number generator returning [0, 1).
function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const points = computed(() => {
  const r = rng(s.seed)
  const xs = new Float64Array(MAX)
  const ys = new Float64Array(MAX)
  for (let i = 0; i < MAX; i++) { xs[i] = r(); ys[i] = r() }
  return { xs, ys }
})
const hits = computed(() => {
  const { xs, ys } = points.value
  let h = 0
  for (let i = 0; i < s.count; i++) if (xs[i] * xs[i] + ys[i] * ys[i] <= 1) h++
  return h
})
const estimate = computed(() => (s.count ? (4 * hits.value) / s.count : null))

function throwDarts(k: number) { s.count = Math.min(MAX, s.count + k) }
function reset() { s.seed = Math.floor(Math.random() * 2 ** 31); s.count = 0 }

// Drawing on a canvas (thousands of dots).
const SIZE = 280
const canvas = ref<HTMLCanvasElement | null>(null)
function draw() {
  const c = canvas.value
  if (!c) return
  const dpr = Math.max(1, window.devicePixelRatio || 1)
  c.width = SIZE * dpr
  c.height = SIZE * dpr
  const g = c.getContext('2d')!
  g.setTransform(dpr, 0, 0, dpr, 0, 0)
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, SIZE, SIZE)
  // quarter circle, centered at the bottom-left corner
  g.beginPath()
  g.moveTo(0, SIZE)
  g.arc(0, SIZE, SIZE, -Math.PI / 2, 0)
  g.closePath()
  g.fillStyle = '#eef2ff'
  g.fill()
  g.strokeStyle = '#3730a3'
  g.lineWidth = 2.5
  g.beginPath()
  g.arc(0, SIZE, SIZE, -Math.PI / 2, 0)
  g.stroke()
  const { xs, ys } = points.value
  const big = s.count <= 200
  const r = big ? 4 : s.count <= 2000 ? 2.2 : 1.4
  for (let i = 0; i < s.count; i++) {
    const px = xs[i] * SIZE
    const py = SIZE - ys[i] * SIZE
    if (xs[i] * xs[i] + ys[i] * ys[i] <= 1) {
      g.fillStyle = '#3730a3'
      g.beginPath()
      g.arc(px, py, r, 0, Math.PI * 2)
      g.fill()
    }
    else {
      g.strokeStyle = '#c2410c'
      g.lineWidth = big ? 2.5 : 1.5
      g.beginPath()
      g.moveTo(px - r, py - r); g.lineTo(px + r, py + r)
      g.moveTo(px + r, py - r); g.lineTo(px - r, py + r)
      g.stroke()
    }
  }
  g.strokeStyle = '#94a3b8'
  g.lineWidth = 2
  g.strokeRect(1, 1, SIZE - 2, SIZE - 2)
}
onMounted(draw)
watch(() => [s.seed, s.count], draw)

const f = (v: number) => v.toFixed(4)
const status = computed(() => {
  if (!s.count) return 'No darts yet. Throw some to estimate π.'
  return `${s.count} darts: ${hits.value} inside, ${s.count - hits.value} outside. 4 × ${hits.value} / ${s.count} = ${f(estimate.value!)}, which is ${f(Math.abs(estimate.value! - Math.PI))} ${estimate.value! >= Math.PI ? 'above' : 'below'} π.`
})
</script>

<template>
  <div class="mcd" @keydown.stop>
    <div class="mcd-plot">
      <span class="ax y">y</span>
      <span class="tk t1">1</span>
      <canvas ref="canvas" :style="{ width: SIZE + 'px', height: SIZE + 'px' }" role="img" :aria-label="`Unit square with a quarter circle. ${status}`" />
      <span class="tk t0">0</span>
      <span class="tk tx">1</span>
      <span class="ax x">x</span>
    </div>
    <div class="mcd-side">
      <div class="mcd-btns">
        <button type="button" :disabled="s.count >= MAX" @click="throwDarts(1)">Throw 1</button>
        <button type="button" :disabled="s.count >= MAX" @click="throwDarts(10)">10</button>
        <button type="button" :disabled="s.count >= MAX" @click="throwDarts(100)">100</button>
        <button type="button" :disabled="s.count >= MAX" @click="throwDarts(1000)">1000</button>
        <button type="button" class="r" @click="reset">Reset</button>
      </div>
      <table class="mcd-tab">
        <tbody>
          <tr><th>darts</th><td>{{ s.count }}</td></tr>
          <tr><th><span class="k in">●</span> inside</th><td>{{ hits }}</td></tr>
          <tr><th><span class="k out">✕</span> outside</th><td>{{ s.count - hits }}</td></tr>
          <tr class="est"><th>estimate</th><td>{{ estimate === null ? '–' : f(estimate) }}</td></tr>
          <tr><th>π</th><td>{{ f(Math.PI) }}</td></tr>
        </tbody>
      </table>
      <p class="mcd-formula">estimate = 4 · inside / darts</p>
    </div>
    <p class="mcd-msg" aria-live="polite">{{ status }}</p>
  </div>
</template>

<style scoped>
.mcd { display: grid; grid-template-columns: 312px 1fr; gap: 4px 16px; align-items: start; }
.mcd-plot { position: relative; padding: 14px 0 26px 22px; }
.mcd-plot canvas { display: block; }
.ax { position: absolute; font-size: 20px; font-style: italic; color: #0f172a; }
.ax.y { left: 30px; top: -8px; }
.ax.x { left: 310px; bottom: 0; }
.tk { position: absolute; font-size: 18px; color: #475569; }
.tk.t1 { left: 4px; top: 6px; }
.tk.t0 { left: 16px; bottom: 0; }
.tk.tx { left: 290px; bottom: 0; }
.mcd-side { display: flex; flex-direction: column; gap: 8px; }
.mcd-btns { display: flex; flex-wrap: wrap; gap: 6px; }
.mcd-btns button { font: inherit; font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.mcd-btns button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.mcd-btns button:disabled { opacity: 0.4; cursor: default; }
.mcd-tab { font-size: 19px; margin: 0; }
.mcd-tab th { text-align: left; font-weight: 400; padding: 1px 14px 1px 0 !important; }
.mcd-tab td { font-family: var(--slidev-font-mono, monospace); padding: 1px 0 !important; text-align: right; }
.mcd-tab tr.est th, .mcd-tab tr.est td { font-weight: 700; }
.k.in { color: #3730a3; }
.k.out { color: #c2410c; font-weight: 700; }
.mcd-msg { grid-column: 1 / -1; margin: 0; font-size: 18px; line-height: 1.3; color: var(--c-ink, #0f172a); min-height: 48px; }
.mcd-formula { margin: 0; font-size: 18px; color: var(--c-muted, #475569); }
.mcd-tab th { white-space: nowrap; }
</style>
