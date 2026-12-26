<script setup lang="ts">
// Big O as "how the work grows": eight curves and the number of steps for n = 10, 100 or 1,000.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const fact = (x: number) => { let p = 1; for (let i = 2; i <= Math.floor(x); i++) p *= i; return p * (Math.floor(x) + 1) ** (x - Math.floor(x)) }
const rows = [
  { o: 'O(1)', ex: 'read one memory cell', v: ['1', '1', '1'], f: () => 1, l: [374, 312] },
  { o: 'O(log n)', ex: 'binary search', v: ['3', '7', '10'], f: Math.log2, l: [374, 284] },
  { o: 'O(n)', ex: 'sequential search', v: ['10', '100', '1,000'], f: (x: number) => x, l: [374, 246] },
  { o: 'O(n log n)', ex: 'merge sort', v: ['33', '664', '9,966'], f: (x: number) => x * Math.log2(x), l: [374, 102] },
  { o: 'O(n²)', ex: 'insertion sort', v: ['100', '10,000', '1,000,000'], f: (x: number) => x * x, l: [236, 20] },
  { o: 'O(n³)', ex: '', v: ['1,000', '1,000,000', '1,000,000,000'], f: (x: number) => x ** 3, l: [106, 46] },
  { o: 'O(2ⁿ)', ex: '', v: ['1,024', '1.3 × 10³⁰', '1.1 × 10³⁰¹'], f: (x: number) => 2 ** x, l: [190, 46] },
  { o: 'O(n!)', ex: '', v: ['3,628,800', '9.3 × 10¹⁵⁷', '4.0 × 10²⁵⁶⁷'], f: fact, l: [149, 20] },
]
const px = (x: number) => 24 + 38 * (x - 1), py = (y: number) => 300 - 6.1 * y
function curve(f: (x: number) => number) {
  const out: string[] = []
  for (let x = 1; x <= 10; x += 0.05) { const y = f(x); if (y > 40) break; out.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`) }
  return out.join(' ')
}
const s = useSyncedState('growth-lab', { n: 0 })
</script>

<template>
  <div class="gl" @keydown.stop>
    <svg viewBox="0 0 482 334" role="img" aria-label="Eight curves that show how the number of steps grows with n. O of 1 is flat. O of log n is almost flat. O of n is a straight line. The others climb faster, up to O of n factorial.">
      <path d="M24 50 V300 H368" fill="none" stroke="#0f172a" stroke-width="3" />
      <path d="M149 26 V54 M234 26 V54" stroke="#c2410c" stroke-width="2" />
      <polyline v-for="(r, i) in rows" :key="r.o" :points="curve(r.f)" fill="none" :stroke="i < 3 ? '#3730a3' : '#c2410c'" stroke-width="4" />
      <text v-for="(r, i) in rows" :key="`t${r.o}`" :x="r.l[0]" :y="r.l[1]" :text-anchor="i < 4 ? 'start' : 'middle'" :fill="i < 3 ? '#3730a3' : '#c2410c'">{{ r.o }}</text>
      <text x="196" y="327" text-anchor="middle" fill="#0f172a">size of the list, n</text>
    </svg>
    <div>
      <div class="gl-ctl"><b>n =</b><button v-for="(x, i) in ['10', '100', '1,000']" :key="x" type="button" :class="{ on: s.n === i }" :aria-pressed="s.n === i" @click="s.n = i">{{ x }}</button></div>
      <div class="gl-t" aria-live="polite"><div v-for="r in rows" :key="r.o"><b>{{ r.o }}</b><span>{{ r.ex }}</span><i>{{ r.v[s.n] }}</i></div></div>
    </div>
  </div>
</template>

<style scoped>
.gl { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: center; }
.gl svg { display: block; width: 100%; }
.gl text { font-size: 21px; font-weight: 700; }
.gl-ctl { display: flex; gap: 10px; align-items: center; margin-bottom: 10px; font-size: 22px; }
.gl-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 18px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.gl-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.gl-t div { display: grid; grid-template-columns: 96px 1fr auto; gap: 6px; padding: 3px 0; font-size: 18px; border-bottom: 1px solid #cbd5e1; }
.gl-t i { font-style: normal; font-weight: 700; }
</style>
