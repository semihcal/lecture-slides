<script setup lang="ts">
// pixelMapper(image, transform) on a small 12 × 12 picture: buttons apply
// negative, brighten, grayscale or wacky to the current picture (they chain,
// like image = pixelMapper(image, ...) several times); the code lines applied
// so far are listed. Clicking a pixel shows its RGB values in the original and
// after each step. Same formulas as the lecture's Python functions (week08-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type RGB = [number, number, number]
const ROWS = [
  '..HHHHHHH...',
  '.HHHHHHHHH..',
  'HHHHHHHHHHH.',
  'HHHHHHSSSSH.',
  'HHHSSSSSSSS.',
  'HHSEPSSSEPS.',
  'HSSSSSSSSSS.',
  '.SSSSSSMMSS.',
  '..SSSSSSSS..',
  '..RRRRRRR...',
  'RRRRRRRRRRR.',
  'RRYRRRRRRRR.',
]
const COLORS: Record<string, RGB> = {
  '.': [219, 234, 254], H: [224, 123, 31], S: [242, 194, 155], E: [255, 255, 255],
  P: [47, 122, 70], M: [180, 70, 75], R: [198, 40, 40], Y: [255, 212, 0],
}
const T: Record<string, (p: RGB) => RGB> = {
  negative: ([r, g, b]) => [255 - r, 255 - g, 255 - b],
  brighten: ([r, g, b]) => [Math.min(r * 2, 255), Math.min(g * 2, 255), Math.min(b * 2, 255)],
  // Same order of floating-point operations as the Python, so int() truncates the same way.
  grayscale: ([r, g, b]) => { const v = Math.trunc(0.3 * r + 0.59 * g + 0.11 * b); return [v, v, v] },
  wacky: ([r, g, b]) => [g, b, r],
}
const NAMES = Object.keys(T)
const N = 12
const C = 17

const s = useSyncedState('pixelmapper', { chain: [] as string[], sel: null as null | [number, number] })

const original = ROWS.map(r => r.split('').map(ch => COLORS[ch]))
const stages = computed(() => {
  const out: RGB[][][] = [original]
  for (const name of s.chain) out.push(out[out.length - 1].map(row => row.map(T[name])))
  return out
})
const current = computed(() => stages.value[stages.value.length - 1])
const rgb = (p: RGB) => `rgb(${p[0]},${p[1]},${p[2]})`
let grid = ''
for (let k = 1; k < N; k++) grid += `M${k * C} 0V${N * C}M0 ${k * C}H${N * C}`

function apply(name: string) { if (s.chain.length < 4) s.chain = [...s.chain, name] }
function reset() { s.chain = []; s.sel = null }
const trace = computed(() => {
  if (!s.sel) return []
  const [x, y] = s.sel
  return stages.value.map((st, i) => ({ label: i === 0 ? 'original' : s.chain[i - 1], p: st[y][x] }))
})
const message = computed(() => {
  if (s.chain.length >= 4) return 'Four transforms applied: Reset to start again.'
  if (!s.sel) return s.chain.length ? `Applied ${s.chain.join(', then ')}. Click a pixel to follow its values.` : 'Pick a transform to apply to every pixel, or click a pixel.'
  const last = trace.value[trace.value.length - 1]
  return `Pixel at column ${s.sel[0]}, row ${s.sel[1]} is now Pixel(${last.p.join(', ')}).`
})
const pics = computed(() => [
  { title: 'image (original)', data: original },
  { title: s.chain.length ? 'newImage' : 'newImage (nothing applied)', data: current.value },
])
</script>

<template>
  <div class="pm" @keydown.stop>
    <div class="pm-btns" role="group" aria-label="Transform to apply">
      <button v-for="n in NAMES" :key="n" type="button" :disabled="s.chain.length >= 4" @click="apply(n)"><code>{{ n }}</code></button>
      <button type="button" class="pm-reset" :disabled="!s.chain.length && !s.sel" @click="reset">Reset</button>
    </div>
    <div class="pm-main">
      <figure v-for="pic in pics" :key="pic.title" class="pm-fig">
        <figcaption>{{ pic.title }}</figcaption>
        <svg :viewBox="`0 0 ${N * C} ${N * C}`" :width="N * C" :height="N * C" role="group" :aria-label="pic.title" shape-rendering="crispEdges">
          <template v-for="(row, y) in pic.data" :key="y">
            <rect v-for="(p, x) in row" :key="x" :x="x * C" :y="y * C" :width="C + 0.5" :height="C + 0.5" :fill="rgb(p)" class="pm-px" @click="s.sel = [x, y]" />
          </template>
          <path :d="grid" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1" fill="none" shape-rendering="geometricPrecision" pointer-events="none" />
          <rect v-if="s.sel" :x="s.sel[0] * C + 1" :y="s.sel[1] * C + 1" :width="C - 2" :height="C - 2" fill="none" stroke="#111827" stroke-width="2.5" pointer-events="none" />
        </svg>
      </figure>
      <div class="pm-side">
        <div class="pm-cap">Code</div>
        <pre class="pm-code"><code><span v-if="!s.chain.length" class="pm-dim"># nothing applied yet</span><span v-for="(n, i) in s.chain" :key="i" class="pm-line">image = pixelMapper(image, {{ n }})</span></code></pre>
        <template v-if="s.sel">
          <div class="pm-cap">Pixel at column {{ s.sel[0] }}, row {{ s.sel[1] }}</div>
          <div v-for="(t, i) in trace" :key="i" class="pm-tr">
            <span class="pm-sw" :style="{ background: rgb(t.p) }" />
            <code>{{ t.label }}</code>
            <code class="pm-v">({{ t.p.join(', ') }})</code>
          </div>
        </template>
      </div>
    </div>
    <p class="pm-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.pm { display: flex; flex-direction: column; gap: 8px; font-size: 18px; }
.pm-btns { display: flex; gap: 6px; flex-wrap: wrap; }
.pm-btns button { font-size: 18px; padding: 2px 12px; border: 2px solid var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); border-radius: 999px; background: #fff; cursor: pointer; }
.pm-btns button code { background: none; padding: 0; font-size: 18px; color: inherit; }
.pm-btns button:disabled { opacity: 0.45; cursor: default; }
.pm-btns .pm-reset { border-color: #cbd5e1; color: #1e293b; margin-left: auto; }
.pm-main { display: flex; gap: 12px; align-items: flex-start; }
.pm-fig { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 2px; }
.pm-fig figcaption { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.pm-fig svg { border: 2px solid #94a3b8; border-radius: 6px; display: block; }
.pm-px { cursor: pointer; }
.pm-side { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.pm-cap { color: var(--c-muted, #475569); font-weight: 700; }
.pm-code { margin: 0 0 4px; font-size: 18px; line-height: 1.4; background: none; white-space: pre; }
.pm-line { display: block; }
.pm-dim { color: #64748b; }
.pm-tr { display: flex; align-items: center; gap: 8px; }
.pm-tr code { background: none; padding: 0; font-size: 18px; }
.pm-v { margin-left: auto; }
.pm-sw { width: 26px; height: 20px; border: 1px solid #94a3b8; border-radius: 4px; flex: none; }
.pm-msg { margin: 0; min-height: 1.4em; }
</style>
