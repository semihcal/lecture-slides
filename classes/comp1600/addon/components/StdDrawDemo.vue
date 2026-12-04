<script setup lang="ts">
// A StdDraw-style unit canvas: (0,0) at the bottom left, (1,1) at the top
// right. Choose a shape, a color, x, y and r (or a second point for a
// line), and add it; the Java calls are listed next to the drawing.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const COLORS: Record<string, string> = {
  BLACK: '#000000', BLUE: '#0000ff', CYAN: '#00ffff', DARK_GRAY: '#404040', GRAY: '#808080', GREEN: '#00ff00',
  LIGHT_GRAY: '#c0c0c0', MAGENTA: '#ff00ff', ORANGE: '#ffc800', PINK: '#ffafaf', RED: '#ff0000', WHITE: '#ffffff', YELLOW: '#ffff00',
}
const SHAPES = ['line', 'point', 'circle', 'filledCircle', 'square', 'filledSquare']
interface Item { shape: string, color: string, a: number, b: number, c: number, d: number }

const s = useSyncedState('stddrawdemo', {
  shape: 'filledCircle', color: 'BLUE', a: 0.5, b: 0.5, c: 0.2, d: 0.8,
  items: [] as Item[],
})
const W = 300
const px = (v: number) => v * W
const py = (v: number) => W - v * W
const isLine = computed(() => s.shape === 'line')
const usesR = computed(() => !['line', 'point'].includes(s.shape))
const f = (n: number) => String(Math.round(n * 100) / 100)

function add() {
  s.items = [...s.items, { shape: s.shape, color: s.color, a: s.a, b: s.b, c: s.c, d: s.d }]
}
function boxExample() {
  s.items = [
    { shape: 'line', color: 'BLACK', a: 0.2, b: 0.2, c: 0.8, d: 0.2 },
    { shape: 'line', color: 'BLACK', a: 0.8, b: 0.2, c: 0.8, d: 0.8 },
    { shape: 'line', color: 'BLACK', a: 0.8, b: 0.8, c: 0.2, d: 0.8 },
    { shape: 'line', color: 'BLACK', a: 0.2, b: 0.8, c: 0.2, d: 0.2 },
    { shape: 'line', color: 'BLACK', a: 0.5, b: 0.2, c: 0.5, d: 0.8 },
  ]
}
function code(it: Item) {
  if (it.shape === 'line')
    return `StdDraw.line(${f(it.a)}, ${f(it.b)}, ${f(it.c)}, ${f(it.d)});`
  if (it.shape === 'point')
    return `StdDraw.point(${f(it.a)}, ${f(it.b)});`
  return `StdDraw.${it.shape}(${f(it.a)}, ${f(it.b)}, ${f(it.c)});`
}
const lines = computed(() => {
  const out: string[] = []
  let pen = 'BLACK'
  for (const it of s.items) {
    if (it.color !== pen) {
      out.push(`StdDraw.setPenColor(StdDraw.${it.color});`)
      pen = it.color
    }
    out.push(code(it))
  }
  return out
})
</script>

<template>
  <div class="sd" @keydown.stop>
    <svg :viewBox="`-4 -26 ${W + 8} ${W + 52}`" class="sd-svg" role="img" :aria-label="`Canvas with ${s.items.length} shapes`">
      <rect x="0" y="0" :width="W" :height="W" fill="#fff" stroke="#94a3b8" stroke-width="2" />
      <g v-for="(it, k) in s.items" :key="k">
        <line v-if="it.shape === 'line'" :x1="px(it.a)" :y1="py(it.b)" :x2="px(it.c)" :y2="py(it.d)" :stroke="COLORS[it.color]" stroke-width="2" />
        <circle v-else-if="it.shape === 'point'" :cx="px(it.a)" :cy="py(it.b)" r="2.5" :fill="COLORS[it.color]" />
        <circle v-else-if="it.shape.endsWith('ircle')" :cx="px(it.a)" :cy="py(it.b)" :r="it.c * W" :fill="it.shape === 'filledCircle' ? COLORS[it.color] : 'none'" :stroke="COLORS[it.color]" stroke-width="2" />
        <rect v-else :x="px(it.a - it.c)" :y="py(it.b + it.c)" :width="2 * it.c * W" :height="2 * it.c * W" :fill="it.shape === 'filledSquare' ? COLORS[it.color] : 'none'" :stroke="COLORS[it.color]" stroke-width="2" />
      </g>
      <text x="0" :y="W + 20" class="sd-c">(0,0)</text>
      <text :x="W" :y="W + 20" class="sd-c" text-anchor="end">(1,0)</text>
      <text x="0" y="-8" class="sd-c">(0,1)</text>
      <text :x="W" y="-8" class="sd-c" text-anchor="end">(1,1)</text>
    </svg>
    <div class="sd-side">
      <div class="sd-pick">
        <select v-model="s.shape" aria-label="Shape">
          <option v-for="sh in SHAPES" :key="sh" :value="sh">{{ sh }}</option>
        </select>
        <select v-model="s.color" aria-label="Color">
          <option v-for="(hex, name) in COLORS" :key="name" :value="name">{{ name }}</option>
        </select>
      </div>
      <label class="sd-sl"><span>{{ isLine ? 'x0' : 'x' }} = {{ f(s.a) }}</span><input v-model.number="s.a" type="range" min="0" max="1" step="0.05" aria-label="x"></label>
      <label class="sd-sl"><span>{{ isLine ? 'y0' : 'y' }} = {{ f(s.b) }}</span><input v-model.number="s.b" type="range" min="0" max="1" step="0.05" aria-label="y"></label>
      <label v-if="isLine || usesR" class="sd-sl"><span>{{ isLine ? 'x1' : 'r' }} = {{ f(s.c) }}</span><input v-model.number="s.c" type="range" min="0" :max="isLine ? 1 : 0.5" step="0.05" :aria-label="isLine ? 'x1' : 'r'"></label>
      <label v-if="isLine" class="sd-sl"><span>y1 = {{ f(s.d) }}</span><input v-model.number="s.d" type="range" min="0" max="1" step="0.05" aria-label="y1"></label>
      <div class="sd-btns">
        <button type="button" @click="add">Add</button>
        <button type="button" class="r" @click="boxExample">Box example</button>
        <button type="button" class="r" @click="s.items = []">Clear</button>
      </div>
      <div class="sd-code" aria-live="polite">
        <div v-if="!lines.length" class="sd-none">
          No drawing calls yet.
        </div>
        <div v-for="(l, k) in lines.slice(-7)" :key="k">
          {{ l }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sd { display: grid; grid-template-columns: 320px 1fr; gap: 20px; align-items: start; }
.sd-svg { width: 320px; height: 350px; }
.sd-c { font-family: var(--slidev-font-mono, monospace); font-size: 18px; fill: var(--c-muted, #475569); }
.sd-side { display: flex; flex-direction: column; gap: 6px; }
.sd-pick { display: flex; gap: 8px; }
.sd-pick select { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 2px 6px; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; }
.sd-sl { display: grid; grid-template-columns: 100px 1fr; align-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 18px; }
.sd-sl input { accent-color: var(--c-accent, #3730a3); }
.sd-btns { display: flex; gap: 8px; }
.sd-btns button { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.sd-btns button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.sd-code { font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.35; padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); min-height: 120px; }
.sd-none { font-family: var(--slidev-font-sans); color: var(--c-muted, #475569); }
</style>
