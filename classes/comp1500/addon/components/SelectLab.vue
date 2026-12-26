<script setup lang="ts">
// A multiplexor (kind "mux") or a decoder (kind "decoder") with n selector or
// input lines. Each AND gate watches for one pattern on those lines.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ kind: 'mux' | 'decoder', n: 1 | 2 | 3 }>()
const N = 2 ** props.n
const mux = props.kind === 'mux'
const sel = mux ? (props.n === 1 ? ['SEL'] : ['S1', 'S0']) : (props.n === 2 ? ['i1', 'i0'] : ['x', 'y', 'z'])
const data = props.n === 1 ? ['IN1', 'IN2'] : Array.from({ length: N }, (_, i) => `D${i}`)
const s = useSyncedState(`select-${props.kind}-${props.n}`, { v: 0, d: data.map((_, i) => (props.n === 1 ? i : Number(i === 1 || i === 2))) })
const K = props.n === 3 ? 0.62 : 1
const step = props.n === 3 ? 36 : props.n === 2 ? 60 : 96
const left = mux ? 150 : 60
const rails = sel.flatMap((_, i) => [left + i * 100, left + i * 100 + 36])
const gx = rails[rails.length - 1] + 70
const bit = (v: number, j: number) => (v >> (props.n - 1 - j)) & 1
const val = (r: number) => (r % 2 ? 1 - bit(s.v, r >> 1) : bit(s.v, r >> 1))
const rows = computed(() => data.map((name, i) => {
  const y = 96 + step * i, m = props.n + (mux ? 1 : 0)
  const inY = (j: number) => y + K * 44 * ((j + 0.5) / m)
  const lines = sel.map((_, j) => ({ r: 2 * j + (bit(i, j) ? 0 : 1), y: inY(j + (mux ? 1 : 0)) }))
  const hit = Number(s.v === i)
  return { name, i, y, lines, hit, v: mux ? hit & s.d[i] : hit, dy: inY(0), o: y + 22 * K, e: sel.map((x, j) => (bit(i, j) ? x : `~${x}`)).join(' · ') }
}))
const oy = 96 + (step * (N - 1)) / 2 + 22
const orX = gx + 190
const orIn = (i: number) => oy - 22 + 44 * ((i + 0.5) / N)
const bend = (i: number) => gx + 150 - 26 * Math.min(i, N - 1 - i)
const out = computed(() => (mux ? s.d[s.v] : 1))
const col = (v: number) => (v ? '#c2410c' : '#64748b')
const wid = (v: number) => (v ? 4.5 : 2.5)
const code = computed(() => s.v.toString(2).padStart(props.n, '0'))
const W = mux ? orX + 190 : gx + (props.n === 3 ? 300 : 260)
const H = 96 + step * (N - 1) + 44 * K + 6
function flipData(i: number) {
  s.d = s.d.map((v, j) => (j === i ? 1 - v : v))
}
</script>

<template>
  <div class="sl" @keydown.stop>
    <svg :viewBox="`-2 0 ${W} ${H}`" :style="{ height: `${n === 1 ? 300 : 346}px` }" role="img" :aria-label="mux ? `Multiplexor with ${N} data inputs and ${n} selector lines` : `Decoder with ${n} inputs and ${N} outputs`">
      <g v-for="(name, j) in sel" :key="name" fill="none">
        <path :d="`M${rails[2 * j]} 40 V${H - 4} M${rails[2 * j]} 50 H${rails[2 * j + 1]} V58`" :stroke="col(val(2 * j))" :stroke-width="wid(val(2 * j))" />
        <path :d="`M${rails[2 * j + 1]} 80 V${H - 4}`" :stroke="col(val(2 * j + 1))" :stroke-width="wid(val(2 * j + 1))" />
        <path :d="`M${rails[2 * j + 1] - 9} 58 h18 l-9 14 z`" fill="#eef2ff" stroke="#0f172a" stroke-width="2" /><circle :cx="rails[2 * j + 1]" cy="76" r="4" fill="#eef2ff" stroke="#0f172a" stroke-width="2" />
      </g>
      <g v-for="r in rows" :key="r.i" fill="none">
        <g v-for="l in r.lines" :key="l.r"><path :d="`M${rails[l.r]} ${l.y} H${gx}`" :stroke="col(val(l.r))" :stroke-width="wid(val(l.r))" /><circle :cx="rails[l.r]" :cy="l.y" r="4.5" :fill="col(val(l.r))" /></g>
        <template v-if="mux">
          <path :d="`M92 ${r.dy} H${gx}`" :stroke="col(s.d[r.i])" :stroke-width="wid(s.d[r.i])" />
          <path :d="`M${gx + 50} ${r.o} H${bend(r.i)} V${orIn(r.i)} H${orX + 9}`" :stroke="col(r.v)" :stroke-width="wid(r.v)" />
          <BitTap :x="48" :y="r.dy" :w="88" :label="r.name" :v="s.d[r.i]" @flip="flipData(r.i)" />
        </template>
        <template v-else>
          <path :d="`M${gx + 50 * K} ${r.o} H${gx + 86}`" :stroke="col(r.v)" :stroke-width="wid(r.v)" />
          <g :transform="`translate(${gx + 86 + 20 * (n === 3 ? 0.8 : 1)} ${r.o}) scale(${n === 3 ? 0.8 : 1})`"><BitTap out :x="0" :y="0" :v="r.v" /></g>
          <text :x="gx + 136" :y="r.o + 7" stroke="none" fill="#0f172a" style="font-size: 20px" :font-weight="r.hit ? 700 : 400">{{ n === 2 ? `d${r.i}` : r.name }} = {{ r.e }}</text>
        </template>
        <LogicGate type="AND" :x="gx" :y="r.y" :k="K" :on="!!r.v" />
      </g>
      <template v-if="mux">
        <path :d="`M${orX + 56} ${oy} H${orX + 100}`" :stroke="col(out)" :stroke-width="wid(out)" /><LogicGate type="OR" :x="orX" :y="oy - 22" :on="!!out" /><BitTap out :x="orX + 120" :y="oy" :v="out" />
        <text :x="orX + 120" :y="oy + 48" text-anchor="middle" style="font-size: 21px; font-weight: 700; fill: #0f172a">Output</text>
      </template>
      <BitTap v-for="(name, j) in sel" :key="`t${name}`" :x="rails[2 * j] + 8" :y="21" :w="90" :label="name" :v="bit(s.v, j)" @flip="s.v ^= 1 << (n - 1 - j)" />
    </svg>
    <p aria-live="polite"><template v-if="mux">Selector <b>{{ code }}</b> chooses <b>{{ data[s.v] }}</b>. Its value, <b>{{ out }}</b>, goes to the output.</template><template v-else>Input <b>{{ code }}</b> is {{ s.v }}, so only output <b>{{ n === 2 ? 'd' : 'D' }}{{ s.v }}</b> is 1.</template></p>
  </div>
</template>

<style scoped>
.sl { display: flex; flex-direction: column; gap: 10px; }
.sl svg { display: block; margin: 0 auto; }
.sl p { margin: 0 !important; font-size: 23px; text-align: center; }
</style>
