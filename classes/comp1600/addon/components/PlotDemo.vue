<script setup lang="ts">
// Plot a cubic a x^3 + b x^2 + c x + d over [xmin, xmax]: sample N points,
// find the smallest and largest y, rescale so everything fits, and draw the
// samples as dots or joined by lines.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('plotdemo', { a: 1, b: 0, c: -4, d: 0, lo: -3, hi: 3, n: 30, lines: true })
const fx = (x: number) => s.a * x ** 3 + s.b * x ** 2 + s.c * x + s.d
const pts = computed(() => Array.from({ length: s.n + 1 }, (_, k) => {
  const x = s.lo + (s.hi - s.lo) * k / s.n
  return [x, fx(x)] as [number, number]
}))
const ymin = computed(() => Math.min(...pts.value.map(p => p[1])))
const ymax = computed(() => Math.max(...pts.value.map(p => p[1])))
const W = 300
const X = (x: number) => ((x - s.lo) / (s.hi - s.lo || 1)) * W
const Y = (y: number) => W - ((y - ymin.value) / ((ymax.value - ymin.value) || 1)) * (W - 20) - 10
const path = computed(() => pts.value.map((p, k) => `${k ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' '))
const g = (n: number) => String(Math.round(n * 100) / 100)
function bump(k: 'a' | 'b' | 'c' | 'd', by: number) { s[k] = Math.max(-9, Math.min(9, s[k] + by)) }
</script>

<template>
  <div class="pl" @keydown.stop>
    <svg :viewBox="`0 0 ${W} ${W}`" class="pl-svg" role="img" :aria-label="`Plot of ${s.a}x cubed plus ${s.b}x squared plus ${s.c}x plus ${s.d}`">
      <rect :width="W" :height="W" fill="#fff" />
      <line v-if="ymin < 0 && ymax > 0" x1="0" :y1="Y(0)" :x2="W" :y2="Y(0)" stroke="#cbd5e1" stroke-width="1.5" />
      <line v-if="s.lo < 0 && s.hi > 0" :x1="X(0)" y1="0" :x2="X(0)" :y2="W" stroke="#cbd5e1" stroke-width="1.5" />
      <path v-if="s.lines" :d="path" fill="none" stroke="#3730a3" stroke-width="2.5" />
      <circle v-for="(p, k) in pts" :key="k" :cx="X(p[0])" :cy="Y(p[1])" r="3" fill="#c2410c" />
    </svg>
    <div class="pl-side">
      <div class="pl-eq">
        <span v-for="(k, i) in (['a', 'b', 'c', 'd'] as const)" :key="k" class="pl-co">
          <button type="button" :aria-label="`Decrease ${k}`" @click="bump(k, -1)">−</button><b>{{ s[k] }}</b><button type="button" :aria-label="`Increase ${k}`" @click="bump(k, 1)">+</button>{{ ['x³', 'x²', 'x', ''][i] }}<span v-if="i < 3"> +</span>
        </span>
      </div>
      <label class="pl-sl"><span>x from {{ s.lo }}</span><input v-model.number="s.lo" type="range" min="-10" :max="s.hi - 1" step="1" aria-label="x minimum"></label>
      <label class="pl-sl"><span>to {{ s.hi }}</span><input v-model.number="s.hi" type="range" :min="s.lo + 1" max="10" step="1" aria-label="x maximum"></label>
      <label class="pl-sl"><span>{{ s.n + 1 }} points</span><input v-model.number="s.n" type="range" min="4" max="100" step="1" aria-label="Number of points"></label>
      <label class="pl-tog"><input v-model="s.lines" type="checkbox"> connect with lines</label>
      <p class="pl-out" aria-live="polite">
        y ranges from {{ g(ymin) }} to {{ g(ymax) }}: <code>setYscale({{ g(ymin) }}, {{ g(ymax) }})</code>
      </p>
    </div>
  </div>
</template>

<style scoped>
.pl { display: grid; grid-template-columns: 300px 1fr; gap: 20px; align-items: start; }
.pl-svg { width: 300px; height: 300px; border: 2px solid #94a3b8; }
.pl-side { display: flex; flex-direction: column; gap: 8px; }
.pl-eq { display: flex; flex-wrap: wrap; gap: 4px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; align-items: center; }
.pl-co { display: flex; align-items: center; gap: 2px; }
.pl-co button { width: 26px; font-size: 18px; border-radius: 6px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; padding: 0; }
.pl-co b { min-width: 26px; text-align: center; }
.pl-sl { display: grid; grid-template-columns: 120px 1fr; align-items: center; font-size: 19px; }
.pl-sl input { accent-color: var(--c-accent, #3730a3); }
.pl-tog { display: flex; align-items: center; gap: 8px; font-size: 19px; }
.pl-tog input { width: 18px; height: 18px; accent-color: var(--c-accent, #3730a3); }
.pl-out { margin: 0; font-size: 19px; }
.pl-out code { font-size: 18px !important; }
</style>
