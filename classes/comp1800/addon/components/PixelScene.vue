<script setup lang="ts">
// One small picture (sun, sky, green hill) drawn as a grid of square pixels.
// Buttons switch between 8 × 8, 16 × 16 and 32 × 32 pixels in the same space.
// Clicking a pixel shows its column, row and red / green / blue values; the
// sliders change that pixel's color. Changes are kept per grid size until
// "Reset picture" (week07-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type RGB = [number, number, number]
const SIZE = 256
const SIZES = [8, 16, 32]
const s = useSyncedState('pixelscene', {
  n: 16,
  sel: null as null | [number, number],
  edits: {} as Record<string, RGB>,
})

function base(i: number, j: number, n: number): RGB {
  const u = (i + 0.5) / n
  const v = (j + 0.5) / n
  if ((u - 0.32) ** 2 + (v - 0.34) ** 2 < 0.19 ** 2) return [255, 200, 0]
  if (v > 0.70 - 0.10 * Math.sin(u * Math.PI)) return [34, 139, 34]
  return [135, 206, 235]
}
const key = (i: number, j: number) => `${s.n}:${i},${j}`
const colorAt = (i: number, j: number): RGB => s.edits[key(i, j)] ?? base(i, j, s.n)
const cell = computed(() => SIZE / s.n)
const cells = computed(() => {
  const out: { i: number, j: number, fill: string }[] = []
  for (let j = 0; j < s.n; j++)
    for (let i = 0; i < s.n; i++) {
      const [r, g, b] = colorAt(i, j)
      out.push({ i, j, fill: `rgb(${r},${g},${b})` })
    }
  return out
})
const gridPath = computed(() => {
  let d = ''
  for (let k = 1; k < s.n; k++) {
    const p = k * cell.value
    d += `M${p} 0V${SIZE}M0 ${p}H${SIZE}`
  }
  return d
})
const selColor = computed<RGB | null>(() => (s.sel ? colorAt(s.sel[0], s.sel[1]) : null))
const CH = [
  { idx: 0, label: 'Red', color: '#dc2626' },
  { idx: 1, label: 'Green', color: '#16a34a' },
  { idx: 2, label: 'Blue', color: '#2563eb' },
] as const

function setN(n: number) { s.n = n; s.sel = null }
function pick(i: number, j: number) { s.sel = [i, j] }
function setChannel(idx: number, v: number) {
  if (!s.sel) return
  const c = [...colorAt(s.sel[0], s.sel[1])] as RGB
  c[idx] = Math.max(0, Math.min(255, Math.round(v)))
  s.edits = { ...s.edits, [key(s.sel[0], s.sel[1])]: c }
}
function reset() { s.edits = {}; s.sel = null }
const changed = computed(() => Object.keys(s.edits).filter(k => k.startsWith(`${s.n}:`)).length)

const message = computed(() => {
  if (!s.sel || !selColor.value) return `${s.n * s.n} pixels, ${s.n} across and ${s.n} down. Click a pixel to see its color.`
  const [r, g, b] = selColor.value
  return `Pixel at column ${s.sel[0]}, row ${s.sel[1]}: red ${r}, green ${g}, blue ${b}.`
})
</script>

<template>
  <div class="pe" @keydown.stop>
    <div class="pe-left">
      <svg :viewBox="`0 0 ${SIZE} ${SIZE}`" :width="SIZE" :height="SIZE" class="pe-img" role="group" :aria-label="`A sun over a green hill drawn with ${s.n} by ${s.n} pixels`" shape-rendering="crispEdges">
        <rect
          v-for="c in cells" :key="`${c.i},${c.j}`"
          :x="c.i * cell" :y="c.j * cell" :width="cell + 0.5" :height="cell + 0.5" :fill="c.fill"
          class="pe-px" @click="pick(c.i, c.j)"
        />
        <path :d="gridPath" stroke="#ffffff" stroke-opacity="0.75" :stroke-width="s.n === 32 ? 0.7 : 1" fill="none" shape-rendering="geometricPrecision" pointer-events="none" />
        <rect
          v-if="s.sel" :x="s.sel[0] * cell + 1" :y="s.sel[1] * cell + 1" :width="cell - 2" :height="cell - 2"
          fill="none" stroke="#111827" stroke-width="2.5" pointer-events="none"
        />
      </svg>
      <div class="pe-sizes" role="group" aria-label="Pixel grid size">
        <button v-for="n in SIZES" :key="n" type="button" :class="{ on: s.n === n }" :aria-pressed="s.n === n" @click="setN(n)">{{ n }} × {{ n }}</button>
      </div>
    </div>

    <div class="pe-right">
      <template v-if="s.sel && selColor">
        <div class="pe-head">
          <span class="pe-sw" :style="{ background: `rgb(${selColor[0]},${selColor[1]},${selColor[2]})` }" />
          <span>column {{ s.sel[0] }}, row {{ s.sel[1] }}</span>
        </div>
        <div v-for="c in CH" :key="c.idx" class="pe-row">
          <span class="pe-lab" :style="{ color: c.color }">{{ c.label }}</span>
          <button type="button" class="pe-step" :aria-label="`Decrease ${c.label}`" @click="setChannel(c.idx, selColor[c.idx] - 1)">−</button>
          <input type="range" min="0" max="255" :value="selColor[c.idx]" :aria-label="c.label" :style="{ accentColor: c.color }" @input="setChannel(c.idx, +($event.target as HTMLInputElement).value)">
          <button type="button" class="pe-step" :aria-label="`Increase ${c.label}`" @click="setChannel(c.idx, selColor[c.idx] + 1)">+</button>
          <span class="pe-num">{{ selColor[c.idx] }}</span>
        </div>
      </template>
      <p v-else class="pe-hint">Click any pixel of the picture.</p>
      <button type="button" class="pe-reset" :disabled="!changed" @click="reset">Reset picture</button>
    </div>
    <p class="pe-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.pe { display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; align-items: start; font-size: 18px; }
.pe-left { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.pe-img { border: 2px solid #94a3b8; border-radius: 6px; display: block; }
.pe-px { cursor: pointer; }
.pe-sizes { display: flex; gap: 6px; }
.pe-sizes button, .pe-reset { font-size: 18px; padding: 2px 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.pe-sizes button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; }
.pe-reset:disabled { opacity: 0.45; cursor: default; }
.pe-right { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.pe-head { white-space: nowrap; display: flex; align-items: center; gap: 10px; font-family: var(--slidev-font-mono, monospace); }
.pe-sw { width: 56px; height: 40px; border: 2px solid #94a3b8; border-radius: 6px; flex: none; }
.pe-row { display: flex; align-items: center; gap: 6px; }
.pe-row input { flex: 1; min-width: 60px; }
.pe-lab { width: 54px; font-weight: 700; }
.pe-step { width: 30px; height: 30px; border: 2px solid #94a3b8; border-radius: 6px; background: #fff; font-size: 18px; line-height: 1; cursor: pointer; }
.pe-num { width: 40px; text-align: right; font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.pe-hint { margin: 0; color: var(--c-muted, #475569); }
.pe-reset { align-self: flex-start; }
.pe-msg { grid-column: 1 / 3; margin: 0; min-height: 1.4em; }
</style>
