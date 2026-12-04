<script setup lang="ts">
// Sampling one cycle of a wave: a slider sets how many samples are taken
// per cycle. Dots mark the samples; straight lines between them show the
// approximation the samples give. The first few sample values are listed
// as the doubles that would go into the array.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('samplingdemo', { n: 8 })
const W = 600
const H = 200
// One cycle of a slightly richer wave, so coarse sampling visibly misses detail.
const f = (t: number) => 0.75 * Math.sin(2 * Math.PI * t) + 0.2 * Math.sin(6 * Math.PI * t)
const X = (t: number) => t * W
const Y = (v: number) => H / 2 - v * (H / 2 - 10)
const truePath = computed(() => {
  let d = ''
  for (let k = 0; k <= 300; k++) d += `${k ? 'L' : 'M'}${X(k / 300).toFixed(1)} ${Y(f(k / 300)).toFixed(1)} `
  return d
})
const samples = computed(() => Array.from({ length: s.n + 1 }, (_, k) => ({ t: k / s.n, v: f(k / s.n) })))
const approx = computed(() => samples.value.map((p, k) => `${k ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(' '))
const list = computed(() => samples.value.slice(0, s.n).map(p => (Math.round(p.v * 100) / 100).toFixed(2)))
</script>

<template>
  <div class="sp" @keydown.stop>
    <label class="sp-sl">
      <span><b>{{ s.n }}</b> samples per cycle</span>
      <input v-model.number="s.n" type="range" min="3" max="40" step="1" aria-label="Samples per cycle">
    </label>
    <svg :viewBox="`-8 0 ${W + 16} ${H}`" class="sp-svg" role="img" :aria-label="`One cycle of a wave sampled ${s.n} times`">
      <line x1="0" :y1="H / 2" :x2="W" :y2="H / 2" class="sp-axis" />
      <path :d="truePath" class="sp-true" />
      <path :d="approx" class="sp-approx" />
      <g v-for="(p, k) in samples" :key="k">
        <line :x1="X(p.t)" :y1="H / 2" :x2="X(p.t)" :y2="Y(p.v)" class="sp-stem" />
        <circle :cx="X(p.t)" :cy="Y(p.v)" r="5" class="sp-dot" />
      </g>
    </svg>
    <div class="sp-arr" aria-live="polite">
      <span class="sp-h">samples =</span> {{ list.slice(0, 12).join(', ') }}<span v-if="list.length > 12">, …</span>
    </div>
  </div>
</template>

<style scoped>
.sp { display: flex; flex-direction: column; gap: 10px; }
.sp-sl { display: flex; align-items: center; gap: 16px; font-size: 20px; }
.sp-sl input { flex: 1; accent-color: var(--c-accent, #3730a3); }
.sp-svg { width: 100%; height: 220px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); }
.sp-axis { stroke: #cbd5e1; stroke-width: 1.5; }
.sp-true { fill: none; stroke: #94a3b8; stroke-width: 3; stroke-dasharray: 6 5; }
.sp-approx { fill: none; stroke: var(--c-accent, #3730a3); stroke-width: 3; }
.sp-stem { stroke: var(--c-accent-2, #c2410c); stroke-width: 2; }
.sp-dot { fill: var(--c-accent-2, #c2410c); }
.sp-arr { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 6px 12px; border-radius: 10px; background: #0f172a; color: #e2e8f0; }
.sp-h { color: #94a3b8; }
</style>
