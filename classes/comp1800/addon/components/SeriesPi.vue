<script setup lang="ts">
// The accumulator pattern on two series for π, one term per click.
// Leibniz: acc starts at 0 and adds 4/1 - 4/3 + 4/5 - ... ; acc approximates π.
// Wallis: acc starts at 1 and multiplies by 2/1 · 2/3 · 4/3 · 4/5 · ... ;
// acc approximates π/2, so the approximation is 2 · acc.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('seriespi', { mode: 'leibniz' as 'leibniz' | 'wallis', count: 0 })

// The k-th term (k starts at 0), as text and as a number.
function term(k: number): { text: string, value: number } {
  if (s.mode === 'leibniz') {
    const den = 2 * k + 1
    return { text: `${k % 2 === 0 ? '+' : '−'} 4/${den}`, value: (k % 2 === 0 ? 4 : -4) / den }
  }
  // Wallis factors: 2/1, 2/3, 4/3, 4/5, 6/5, 6/7, ...
  const num = 2 * Math.floor(k / 2) + 2
  const den = k % 2 === 0 ? num - 1 : num + 1
  return { text: `× ${num}/${den}`, value: num / den }
}

const history = computed(() => {
  const out: number[] = []
  let acc = s.mode === 'leibniz' ? 0 : 1
  for (let k = 0; k < s.count; k++) {
    const t = term(k).value
    acc = s.mode === 'leibniz' ? acc + t : acc * t
    out.push(s.mode === 'leibniz' ? acc : 2 * acc)
  }
  return out
})
const acc = computed(() => {
  if (!s.count) return s.mode === 'leibniz' ? 0 : 1
  const v = history.value[s.count - 1]
  return s.mode === 'leibniz' ? v : v / 2
})
const approx = computed(() => (s.count ? history.value[s.count - 1] : null))
const lastTerms = computed(() => {
  const from = Math.max(0, s.count - 4)
  return Array.from({ length: s.count - from }, (_, i) => term(from + i).text)
})

function add(k: number) { s.count = Math.min(1000, s.count + k) }
function setMode(m: 'leibniz' | 'wallis') { s.mode = m; s.count = 0 }

// Number line from 2.4 to 4.2.
const LO = 2.4
const HI = 4.2
const W = 520
const x = (v: number) => 20 + ((Math.min(HI, Math.max(LO, v)) - LO) / (HI - LO)) * (W - 40)
const ticks = [2.5, 3, 3.5, 4]
const f = (v: number) => v.toFixed(6)

const status = computed(() => {
  if (!s.count) return `No terms yet. The accumulator starts at ${s.mode === 'leibniz' ? '0, because we are adding' : '1, because we are multiplying'}.`
  return `${s.count} term${s.count === 1 ? '' : 's'}: the approximation is ${f(approx.value!)}, ${approx.value! > Math.PI ? 'above' : 'below'} π by ${f(Math.abs(approx.value! - Math.PI))}.`
})
</script>

<template>
  <div class="sp" @keydown.stop>
    <div class="sp-top">
      <div class="sp-tabs" role="group" aria-label="Series">
        <button type="button" :class="{ on: s.mode === 'leibniz' }" :aria-pressed="s.mode === 'leibniz'" @click="setMode('leibniz')">Leibniz (add)</button>
        <button type="button" :class="{ on: s.mode === 'wallis' }" :aria-pressed="s.mode === 'wallis'" @click="setMode('wallis')">Wallis (multiply)</button>
      </div>
      <div class="sp-btns">
        <button type="button" class="main" @click="add(1)">Add 1 term</button>
        <button type="button" class="main" @click="add(10)">Add 10</button>
        <button type="button" class="main" @click="add(100)">Add 100</button>
        <button type="button" @click="s.count = 0">Reset</button>
      </div>
    </div>

    <div class="sp-mid">
      <div class="sp-formula">
        <span v-if="s.mode === 'leibniz'">π = 4/1 − 4/3 + 4/5 − 4/7 + …</span>
        <span v-else>π/2 = 2/1 · 2/3 · 4/3 · 4/5 · 6/5 · 6/7 · …</span>
      </div>
      <div class="sp-terms">
        <span class="sp-lab">latest terms</span>
        <span v-if="!s.count" class="sp-none">none</span>
        <span v-if="s.count > 4" class="sp-dots">…</span>
        <code v-for="(t, k) in lastTerms" :key="k">{{ t }}</code>
      </div>
      <div class="sp-vals">
        <div class="mem-row"><span class="mem-label">acc</span><span class="mem-value">{{ f(acc) }}</span></div>
        <div class="sp-approx">
          <div>terms: <b>{{ s.count }}</b></div>
          <div>approximation{{ s.mode === 'wallis' ? ' (2 · acc)' : '' }}: <b>{{ approx === null ? '–' : f(approx) }}</b></div>
        </div>
      </div>
    </div>

    <svg :viewBox="`0 0 ${W} 74`" class="sp-line" role="img" :aria-label="status">
      <line x1="20" y1="34" :x2="W - 20" y2="34" stroke="#94a3b8" stroke-width="2" />
      <g v-for="t in ticks" :key="t">
        <line :x1="x(t)" y1="28" :x2="x(t)" y2="40" stroke="#94a3b8" stroke-width="2" />
        <text :x="x(t)" y="64" text-anchor="middle" class="sp-tick">{{ t }}</text>
      </g>
      <line :x1="x(Math.PI)" y1="10" :x2="x(Math.PI)" y2="46" stroke="#0f172a" stroke-width="3" />
      <text :x="x(Math.PI)" y="64" text-anchor="middle" class="sp-tick pi">π</text>
      <circle v-for="(v, k) in history.slice(-12, -1)" :key="k" :cx="x(v)" cy="34" r="5" class="sp-old" />
      <path v-if="approx !== null" :d="`M${x(approx)} 30 l-9 -16 h18 z`" class="sp-now" />
    </svg>

    <p class="sp-status" aria-live="polite">{{ status }}</p>
  </div>
</template>

<style scoped>
.sp { display: flex; flex-direction: column; gap: 8px; }
.sp-top { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
.sp-tabs, .sp-btns { display: flex; gap: 8px; }
.sp button { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.sp button.main, .sp-tabs button.on { background: var(--c-accent, #3730a3); color: #fff; }
.sp-tabs button.on::before { content: '✓ '; }
.sp-mid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 24px; align-items: center; }
.sp-formula { grid-column: 1 / -1; font-size: 22px; font-family: var(--slidev-font-mono, monospace); }
.sp-terms { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 20px; }
.sp-terms code { font-size: 20px; }
.sp-lab, .sp-none, .sp-dots { color: var(--c-muted, #475569); font-size: 18px; }
.sp-vals { display: flex; align-items: center; gap: 18px; }
.sp-approx { font-size: 20px; line-height: 1.4; }
.sp-approx b { font-family: var(--slidev-font-mono, monospace); }
.sp-line { width: 100%; max-width: 760px; height: 92px; }
.sp-tick { font-size: 18px; fill: var(--c-muted, #475569); }
.sp-tick.pi { fill: #0f172a; font-weight: 700; }
.sp-old { fill: var(--c-accent-soft, #eef2ff); stroke: var(--c-accent, #3730a3); stroke-width: 2; }
.sp-now { fill: var(--c-accent-2, #c2410c); stroke: #7c2d12; stroke-width: 1.5; }
.sp-status { margin: 0; font-size: 20px; color: var(--c-ink, #0f172a); min-height: 30px; }
</style>
