<script setup lang="ts">
// Sequential and binary search on the same 15 sorted numbers, one comparison at a time.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const A = [3, 7, 12, 18, 21, 25, 30, 34, 41, 47, 52, 60, 66, 73, 88]
const targets = [3, 60, 88, 50]
const s = useSyncedState('search-race', { t: 1, k: 0 })
const T = computed(() => targets[s.t])
const seq = computed(() => { const i = A.indexOf(T.value); return A.map((_, k) => k).slice(0, i < 0 ? A.length : i + 1) })
const bin = computed(() => {
  const out: { m: number, lo: number, hi: number }[] = []
  let lo = 0, hi = A.length - 1
  while (lo <= hi) {
    const m = (lo + hi) >> 1
    if (A[m] < T.value) lo = m + 1
    else if (A[m] > T.value) hi = m - 1
    else { lo = hi = m; out.push({ m, lo, hi }); break }
    out.push({ m, lo, hi })
  }
  return out
})
const rows = computed(() => [
  { name: 'Sequential search', n: seq.value.length, at: seq.value[Math.min(s.k, seq.value.length) - 1] ?? -1, out: (i: number) => i < Math.min(s.k, seq.value.length) },
  (() => { const b = bin.value[Math.min(s.k, bin.value.length) - 1]; return { name: 'Binary search', n: bin.value.length, at: b?.m ?? -1, out: (i: number) => !!b && (i < b.lo || i > b.hi) } })(),
])
const max = computed(() => Math.max(seq.value.length, bin.value.length))
const state = (r: { n: number, at: number }) => (!s.k ? 'not started' : s.k < r.n ? `${s.k} checked` : `${A[r.at] === T.value ? 'found' : 'not in the list'} after ${r.n}`)
const say = computed(() => {
  if (!s.k) return `Where is ${T.value}? Each step compares it with one number.`
  if (s.k < max.value) return `Step ${s.k}. Grey numbers are ruled out.`
  return `Sequential: ${seq.value.length} comparison${seq.value.length > 1 ? 's' : ''}. Binary: ${bin.value.length} comparison${bin.value.length > 1 ? 's' : ''}.`
})
</script>

<template>
  <div class="sr" @keydown.stop>
    <div class="sr-ctl"><b>Find:</b><button v-for="(x, i) in targets" :key="x" type="button" :class="{ on: s.t === i }" :aria-pressed="s.t === i" @click="s.t = i; s.k = 0">{{ x }}</button><button type="button" class="go" :disabled="s.k >= max" @click="s.k++">Next step</button><button type="button" :disabled="s.k >= max" @click="s.k = max">Run to the end</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
    <div v-for="r in rows" :key="r.name" class="sr-row">
      <div class="sr-h"><b>{{ r.name }}</b><span>{{ state(r) }}</span></div>
      <div class="sr-cells"><span v-for="(x, i) in A" :key="x" :class="{ hot: i === r.at, gone: i !== r.at && r.out(i), hit: i === r.at && x === T }">{{ x }}</span></div>
    </div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.sr { display: flex; flex-direction: column; gap: 18px; }
.sr-ctl { display: flex; gap: 10px; align-items: center; font-size: 21px; }
.sr-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.sr-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.sr-ctl .go { margin-left: auto; border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.sr-ctl button:disabled { opacity: 0.45; cursor: default; }
.sr-h { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 22px; }
.sr-cells { display: grid; grid-template-columns: repeat(15, 1fr); gap: 5px; }
.sr-cells span { padding: 9px 0; font-size: 22px; font-weight: 600; text-align: center; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; background: #fff; }
.sr-cells .gone { border-color: #cbd5e1; background: #e2e8f0; color: #64748b; text-decoration: line-through; }
.sr-cells .hot { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.sr-cells .hit { outline: 4px solid var(--c-accent-2, #c2410c); }
.sr p { margin: 0 !important; padding: 6px 18px; font-size: 23px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
