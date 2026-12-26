<script setup lang="ts">
// SR flip-flop with a live feedback loop. "nor": S and R are normally 0.
// "nand": the inputs are inverted, so they are normally 1.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ mode?: 'nor' | 'nand' }>(), { mode: 'nor' })
const nor = props.mode === 'nor'
const rest = nor ? 0 : 1
const s = useSyncedState(`flipflop-${props.mode}`, { s: rest, r: rest, q: 0, n: 1 })
function flip(k: 's' | 'r') {
  s[k] = 1 - s[k]
  // let the loop run until it is stable
  for (let i = 0; i < 4; i++) {
    s.q = nor ? 1 - (s.r | s.n) : 1 - (s.s & s.n)
    s.n = nor ? 1 - (s.s | s.q) : 1 - (s.r & s.q)
  }
}
const top = nor ? 'r' : 's', low = nor ? 's' : 'r'
const name = { s: nor ? 'S' : '~S', r: nor ? 'R' : '~R' }
const rows = nor ? [[0, 0, 'Q', '~Q', 'keep'], [1, 0, 1, 0, 'set'], [0, 1, 0, 1, 'reset'], [1, 1, 0, 0, 'do not use']] : [[1, 1, 'Q', '~Q', 'keep'], [0, 1, 1, 0, 'set'], [1, 0, 0, 1, 'reset'], [0, 0, 1, 1, 'do not use']]
const now = computed(() => rows.findIndex(r => r[0] === s.s && r[1] === s.r))
const say = computed(() => [
  `Keep: no signal comes in, and Q still remembers ${s.q}.`,
  'Set: the circuit stores a 1.',
  'Reset: the circuit stores a 0.',
  'Set and reset at the same time makes no sense. We avoid this.',
][now.value])
const col = (v: number) => (v ? '#c2410c' : '#64748b')
const wid = (v: number) => (v ? 5 : 3)
const tip = nor ? 268 : 262
</script>

<template>
  <div class="ff" @keydown.stop>
    <div class="ff-main">
      <svg viewBox="0 0 460 290" role="img" :aria-label="`Two ${nor ? 'NOR' : 'NAND'} gates. The output of each gate goes back into the other gate.`">
        <g fill="none">
          <path d="M84 51 H206" :stroke="col(s[top])" :stroke-width="wid(s[top])" /><path d="M84 233 H206" :stroke="col(s[low])" :stroke-width="wid(s[low])" />
          <path :d="`M${tip} 62 H400 M320 62 V112 L165 172 V211 H206`" :stroke="col(s.q)" :stroke-width="wid(s.q)" />
          <path :d="`M${tip} 222 H400 M320 222 V172 L165 112 V73 H206`" :stroke="col(s.n)" :stroke-width="wid(s.n)" />
        </g>
        <circle cx="320" cy="62" r="6" :fill="col(s.q)" /><circle cx="320" cy="222" r="6" :fill="col(s.n)" />
        <LogicGate :type="nor ? 'NOR' : 'NAND'" :x="200" :y="40" :on="!!s.q" /><LogicGate :type="nor ? 'NOR' : 'NAND'" :x="200" :y="200" :on="!!s.n" />
        <BitTap :x="46" :y="51" :label="name[top]" :v="s[top]" @flip="flip(top)" /><BitTap :x="46" :y="233" :label="name[low]" :v="s[low]" @flip="flip(low)" />
        <BitTap out :x="420" :y="62" :v="s.q" /><BitTap out :x="420" :y="222" :v="s.n" />
        <g text-anchor="middle" style="font-size: 23px; font-weight: 700; fill: #0f172a"><text x="420" y="30">Q</text><text x="420" y="270">~Q</text></g>
      </svg>
      <table><thead><tr><th>{{ name.s }}</th><th>{{ name.r }}</th><th>Q</th><th>~Q</th><th>Meaning</th></tr></thead>
        <tbody><tr v-for="(r, i) in rows" :key="i" :class="{ now: i === now }"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody></table>
    </div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.ff { display: flex; flex-direction: column; gap: 14px; }
.ff-main { display: grid; grid-template-columns: 1.15fr 1fr; gap: 26px; align-items: center; }
.ff table { margin: 0; }
.ff th, .ff td { padding: 7px 8px !important; text-align: center !important; font-size: 21px; white-space: nowrap; }
.ff tr.now td { background: #fed7aa; font-weight: 700; }
.ff p { margin: 0 !important; padding: 8px 18px; font-size: 23px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
