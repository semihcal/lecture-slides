<script setup lang="ts">
// How long six function families take on a computer with 10^11 steps per second.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const huge = 'more than 10¹⁰⁰ years'
const ns = ['10', '100', '1,000', '10,000', '100,000', '1,000,000']
// ok: finished within a second or so; the rest is marked in words as well as in color
const rows = [
  { f: 'log n', v: ['0.03 ns', '0.07 ns', '0.10 ns', '0.13 ns', '0.17 ns', '0.20 ns'], bad: 9 },
  { f: 'n', v: ['0.1 ns', '1 ns', '10 ns', '0.1 µs', '1 µs', '10 µs'], bad: 9 },
  { f: 'n log n', v: ['0.3 ns', '7 ns', '0.1 µs', '1.3 µs', '17 µs', '0.2 ms'], bad: 9 },
  { f: 'n²', v: ['1 ns', '0.1 µs', '10 µs', '1 ms', '0.1 s', '10 s'], bad: 9 },
  { f: '2ⁿ', v: ['10 ns', '400 billion years', huge, huge, huge, huge], bad: 1 },
  { f: 'n!', v: ['36 µs', huge, huge, huge, huge, huge], bad: 1 },
]
const s = useSyncedState('run-times', { n: 0 })
const say = computed(() => ['For 10 items, everything is fast.', 'Only 100 items, and two of them never finish.', 'The first four still finish at once.', 'n² needs a thousandth of a second.', 'n² is getting slower: a tenth of a second.', 'n log n: less than a blink. n²: 10 seconds.'][s.n])
</script>

<template>
  <div class="rt" @keydown.stop>
    <div class="rt-ctl"><b>n =</b><button v-for="(x, i) in ns" :key="x" type="button" :class="{ on: s.n === i }" :aria-pressed="s.n === i" @click="s.n = i">{{ x }}</button></div>
    <div class="rt-g" aria-live="polite"><div v-for="r in rows" :key="r.f" :class="{ bad: s.n >= r.bad }"><b>{{ r.f }}</b><span>{{ r.v[s.n] }}</span></div></div>
    <p aria-live="polite">{{ say }}</p>
    <small>ns = billionth, µs = millionth, ms = thousandth of a second</small>
  </div>
</template>

<style scoped>
.rt { display: flex; flex-direction: column; gap: 14px; }
.rt-ctl { display: flex; gap: 10px; align-items: center; font-size: 22px; }
.rt button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 15px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.rt .on { background: var(--c-accent, #3730a3); color: #fff; }
.rt-g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.rt-g div { display: flex; flex-direction: column; min-height: 88px; padding: 9px 16px; font-size: 22px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.rt-g span { font-size: 23px; font-weight: 700; }
.rt-g .bad { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.rt p { margin: 0 !important; padding: 6px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.rt small { font-size: 18px; }
</style>
