<script setup lang="ts">
// Five numbers on a number line (0 to 10), each set with a slider. The
// average is marked; each number's distance from it is drawn, and the
// table shows the deviation and its square. Variance = mean of squares.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('variancedemo', { v: [2, 4, 5, 6, 8] as number[] })
const avg = computed(() => s.v.reduce((a, b) => a + b, 0) / s.v.length)
const dev = computed(() => s.v.map(x => x - avg.value))
const variance = computed(() => dev.value.reduce((a, d) => a + d * d, 0) / s.v.length)
const f = (n: number) => (Math.round(n * 100) / 100).toString()
const X = (n: number) => 20 + n * 56
const COLORS = ['#3730a3', '#c2410c', '#15803d', '#7c3aed', '#0e7490']
function same() { s.v = [5, 5, 5, 5, 5] }
function spread() { s.v = [0, 1, 5, 9, 10] }
</script>

<template>
  <div class="vd" @keydown.stop>
    <svg viewBox="0 0 600 120" class="vd-svg" role="img" :aria-label="`Numbers ${s.v.join(', ')} with average ${f(avg)}`">
      <line x1="20" y1="80" x2="580" y2="80" class="vd-ax" />
      <g v-for="k in 11" :key="k">
        <line :x1="X(k - 1)" y1="74" :x2="X(k - 1)" y2="86" class="vd-ax" />
        <text :x="X(k - 1)" y="108" class="vd-n">{{ k - 1 }}</text>
      </g>
      <line :x1="X(avg)" y1="8" :x2="X(avg)" y2="88" class="vd-avg" />
      <text :x="X(avg)" y="12" class="vd-avt">average {{ f(avg) }}</text>
      <g v-for="(x, k) in s.v" :key="k">
        <line :x1="X(avg)" :y1="26 + k * 10" :x2="X(x)" :y2="26 + k * 10" :stroke="COLORS[k]" stroke-width="4" />
        <circle :cx="X(x)" cy="80" r="8" :fill="COLORS[k]" />
      </g>
    </svg>
    <div class="vd-rows">
      <div class="vd-row h">
        <span>number</span><span>set it</span><span>− average</span><span>squared</span>
      </div>
      <div v-for="(x, k) in s.v" :key="k" class="vd-row">
        <b :style="{ color: COLORS[k] }">{{ x }}</b>
        <input v-model.number="s.v[k]" type="range" min="0" max="10" step="1" :aria-label="`Number ${k + 1}`">
        <span>{{ f(dev[k]) }}</span>
        <span>{{ f(dev[k] * dev[k]) }}</span>
      </div>
    </div>
    <div class="vd-foot">
      <span aria-live="polite">variance = average of the squares = <b>{{ f(variance) }}</b></span>
      <button type="button" @click="same">all equal</button>
      <button type="button" @click="spread">spread out</button>
    </div>
  </div>
</template>

<style scoped>
.vd { display: flex; flex-direction: column; gap: 6px; }
.vd-svg { width: 100%; height: 120px; }
.vd-ax { stroke: var(--c-ink, #0f172a); stroke-width: 2; }
.vd-n { text-anchor: middle; font-size: 18px; fill: var(--c-muted, #475569); }
.vd-avg { stroke: var(--c-ink, #0f172a); stroke-width: 2; stroke-dasharray: 5 4; }
.vd-avt { text-anchor: middle; font-size: 18px; font-weight: 700; fill: var(--c-ink, #0f172a); }
.vd-rows { display: flex; flex-direction: column; gap: 1px; }
.vd-row { display: grid; grid-template-columns: 70px 1fr 120px 110px; align-items: center; gap: 10px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; }
.vd-row.h { font-family: var(--slidev-font-sans); font-size: 18px; color: var(--c-muted, #475569); }
.vd-row input { accent-color: var(--c-accent, #3730a3); }
.vd-foot { display: flex; align-items: center; gap: 10px; font-size: 21px; }
.vd-foot b { font-family: var(--slidev-font-mono, monospace); font-size: 26px; color: var(--c-accent-2, #c2410c); }
.vd-foot span { margin-right: auto; }
.vd-foot button { font: inherit; font-size: 18px; padding: 2px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
</style>
