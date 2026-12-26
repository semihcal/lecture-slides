<script setup lang="ts">
// The one-bit adder as a circuit. "sop": built with sum of products (25
// gates). "xor": the usual short version with two XOR gates (5 gates).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ mode?: 'sop' | 'xor' }>(), { mode: 'sop' })
const s = useSyncedState(`adder-circuit-${props.mode}`, { b: [0, 0, 0] })
const total = computed(() => s.b[0] + s.b[1] + s.b[2])
const col = (v: number | boolean) => (v ? '#c2410c' : '#64748b')
const wid = (v: number | boolean) => (v ? 4 : 2.5)
function flip(i: number) {
  s.b = s.b.map((v, j) => (j === i ? 1 - v : v))
}
// sum of products: rows of the truth table that need a term
const rails = [50, 80, 135, 165, 220, 250] // a, ~a, b, ~b, c, ~c
const K = 0.62
const rail = (r: number) => (r % 2 ? 1 - s.b[r >> 1] : s.b[r >> 1])
const terms = computed(() => [1, 2, 4, 7, 3, 5, 6, 7].map((m, i) => {
  const r = [0, 1, 2].map(j => j * 2 + ((m >> (2 - j)) & 1 ? 0 : 1)), y = 98 + 36 * i
  const p = rail(r[0]) & rail(r[1])
  return { r, y, p, v: p & rail(r[2]), o: y + 5 + 22 * K }
}))
const ors = computed(() => [0, 1, 2, 3].map((j) => {
  const a = terms.value[2 * j], b = terms.value[2 * j + 1]
  return { a, b, c: (a.o + b.o) / 2, v: a.v | b.v }
}))
const ends = computed(() => [0, 1].map((j) => {
  const a = ors.value[2 * j], b = ors.value[2 * j + 1]
  return { a, b, c: (a.c + b.c) / 2, v: a.v | b.v }
}))
// short version
const x = computed(() => {
  const [a, b, c] = s.b, p = a ^ b
  return { a, b, c, p, s: p ^ c, m: p & c, n: a & b, o: (p & c) | (a & b) } as Record<string, number>
})
const wires: [string, string][] = [
  ['a', 'M80 40 H120 V69 H206 M150 69 V251 H430'], ['b', 'M80 120 H120 V91 H206 M180 91 V273 H430'], ['c', 'M80 183 H430 M380 183 V102 H436'],
  ['p', 'M256 80 H436 M320 80 V161 H430'], ['s', 'M486 91 H764'], ['m', 'M480 172 H540 V206 H608'], ['n', 'M480 262 H540 V228 H608'], ['o', 'M656 217 H764'],
]
</script>

<template>
  <div class="ac" @keydown.stop>
    <svg v-if="mode === 'sop'" viewBox="0 0 780 392" class="tall" role="img" aria-label="One-bit adder built with sum of products: three NOT gates, sixteen AND gates and six OR gates">
      <g v-for="i in 3" :key="`r${i}`" fill="none">
        <path :d="`M${rails[2 * i - 2]} 40 V388`" :stroke="col(s.b[i - 1])" :stroke-width="wid(s.b[i - 1])" />
        <path :d="`M${rails[2 * i - 2]} 50 H${rails[2 * i - 1]} V58`" :stroke="col(s.b[i - 1])" :stroke-width="wid(s.b[i - 1])" />
        <path :d="`M${rails[2 * i - 1]} 80 V388`" :stroke="col(!s.b[i - 1])" :stroke-width="wid(!s.b[i - 1])" />
        <path :d="`M${rails[2 * i - 1] - 9} 58 h18 l-9 14 z`" fill="#eef2ff" stroke="#0f172a" stroke-width="2" /><circle :cx="rails[2 * i - 1]" cy="76" r="4" fill="#eef2ff" stroke="#0f172a" stroke-width="2" />
      </g>
      <g v-for="(t, i) in terms" :key="`t${i}`" fill="none">
        <path :d="`M${rails[t.r[0]]} ${t.y + 11 * K} H290`" :stroke="col(rail(t.r[0]))" :stroke-width="wid(rail(t.r[0]))" />
        <path :d="`M${rails[t.r[1]]} ${t.y + 33 * K} H290`" :stroke="col(rail(t.r[1]))" :stroke-width="wid(rail(t.r[1]))" />
        <path :d="`M${rails[t.r[2]]} ${t.y + 31} H346 V${t.y + 5 + 33 * K} H370`" :stroke="col(rail(t.r[2]))" :stroke-width="wid(rail(t.r[2]))" />
        <path :d="`M320 ${t.y + 22 * K} H346 V${t.y + 5 + 11 * K} H370`" :stroke="col(t.p)" :stroke-width="wid(t.p)" />
        <circle v-for="(r, j) in t.r" :key="j" :cx="rails[r]" :cy="[t.y + 11 * K, t.y + 33 * K, t.y + 31][j]" r="3.5" :fill="col(rail(r))" />
        <LogicGate type="AND" :x="290" :y="t.y" :k="K" :on="!!t.p" /><LogicGate type="AND" :x="370" :y="t.y + 5" :k="K" :on="!!t.v" />
      </g>
      <g v-for="(o, j) in ors" :key="`o${j}`" fill="none">
        <path :d="`M401 ${o.a.o} H436 V${o.c - 11 * K} H474`" :stroke="col(o.a.v)" :stroke-width="wid(o.a.v)" /><path :d="`M401 ${o.b.o} H436 V${o.c + 11 * K} H474`" :stroke="col(o.b.v)" :stroke-width="wid(o.b.v)" />
        <LogicGate type="OR" :x="470" :y="o.c - 22 * K" :k="K" :on="!!o.v" />
      </g>
      <g v-for="(e, j) in ends" :key="`e${j}`" fill="none">
        <path :d="`M505 ${e.a.c} H536 V${e.c - 11 * K} H574`" :stroke="col(e.a.v)" :stroke-width="wid(e.a.v)" /><path :d="`M505 ${e.b.c} H536 V${e.c + 11 * K} H574`" :stroke="col(e.b.v)" :stroke-width="wid(e.b.v)" />
        <path :d="`M605 ${e.c} H644`" :stroke="col(e.v)" :stroke-width="wid(e.v)" />
        <LogicGate type="OR" :x="570" :y="e.c - 22 * K" :k="K" :on="!!e.v" /><BitTap out :x="664" :y="e.c" :v="e.v" />
        <text x="694" :y="e.c + 8" style="font-size: 22px; font-weight: 700; fill: #0f172a" stroke="none">{{ j ? 'Carry' : 'Sum' }}</text>
      </g>
      <BitTap v-for="(n, i) in ['a', 'b', 'c']" :key="n" :x="[52, 137, 222][i]" :y="21" :w="74" :label="n" :v="s.b[i]" @flip="flip(i)" />
    </svg>
    <svg v-else viewBox="-4 0 884 300" role="img" aria-label="One-bit adder with two XOR gates, two AND gates and one OR gate">
      <path v-for="[k, d] in wires" :key="k" :d="d" fill="none" :stroke="col(x[k])" :stroke-width="x[k] ? 5 : 3" />
      <circle v-for="[k, cx, cy] in ([['a', 150, 69], ['b', 180, 91], ['p', 320, 80], ['c', 380, 183]] as const)" :key="k" :cx="cx" :cy="cy" r="6" :fill="col(x[k])" />
      <LogicGate type="XOR" :x="200" :y="58" :on="!!x.p" /><LogicGate type="XOR" :x="430" :y="69" :on="!!x.s" /><LogicGate type="AND" :x="430" :y="150" :on="!!x.m" /><LogicGate type="AND" :x="430" :y="240" :on="!!x.n" /><LogicGate type="OR" :x="600" :y="195" :on="!!x.o" />
      <BitTap v-for="(n, i) in ['a', 'b', 'c']" :key="n" :x="40" :y="[40, 120, 183][i]" :label="n" :v="s.b[i]" @flip="flip(i)" />
      <BitTap out :x="784" :y="91" :v="x.s" /><BitTap out :x="784" :y="217" :v="x.o" />
      <g style="font-size: 22px; font-weight: 700; fill: #0f172a"><text x="814" y="99">Sum</text><text x="814" y="225">Carry</text></g>
    </svg>
    <p aria-live="polite">{{ s.b.join(' + ') }} = {{ total }}, so <b>sum {{ total & 1 }}</b> and <b>carry {{ total >> 1 }}</b></p>
  </div>
</template>

<style scoped>
.ac { display: flex; flex-direction: column; gap: 8px; }
.ac svg { display: block; height: 280px; margin: 0 auto; }
.ac svg.tall { height: 368px; }
.ac p { margin: 0 !important; font-size: 23px; text-align: center; }
</style>
