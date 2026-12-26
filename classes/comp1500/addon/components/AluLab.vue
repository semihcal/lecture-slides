<script setup lang="ts">
// A small ALU: AND, OR, SUM and XOR all run on the same two 4-bit numbers,
// and a multiplexor lets one result through.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const ops = ['AND', 'OR', 'SUM', 'XOR']
const s = useSyncedState('alu-lab', { a: 6, b: 3, k: 2 })
const b4 = (v: number) => (v & 15).toString(2).padStart(4, '0')
const res = computed(() => [s.a & s.b, s.a | s.b, s.a + s.b, s.a ^ s.b])
const Y = (i: number) => 100 + 62 * i
</script>

<template>
  <div class="al" @keydown.stop>
    <svg viewBox="0 0 900 330" role="img" aria-label="Two numbers go to four circuits: AND, OR, SUM and XOR. A multiplexor passes one of the four results to the output.">
      <g fill="none" stroke="#0f172a" stroke-width="3"><path d="M50 44 V275" /><path d="M392 44 V56 H100 V297" /><path v-for="i in 4" :key="i" :d="`M50 ${Y(i - 1) - 11} H200 M100 ${Y(i - 1) + 11} H200`" /></g>
      <circle v-for="i in 8" :key="`d${i}`" :cx="i > 4 ? 100 : 50" :cy="Y((i - 1) & 3) + (i > 4 ? 11 : -11)" r="5" fill="#0f172a" />
      <g v-for="(o, i) in ops" :key="o"><path :d="`M400 ${Y(i)} H560`" :stroke="s.k === i ? '#c2410c' : '#94a3b8'" :stroke-width="s.k === i ? 6 : 3" /><rect x="200" :y="Y(i) - 25" width="200" height="50" rx="10" :fill="s.k === i ? '#fed7aa' : '#fff'" :stroke="s.k === i ? '#c2410c' : '#64748b'" stroke-width="3" /><text x="300" :y="Y(i) + 8" text-anchor="middle" style="font-size: 23px; font-weight: 700; fill: #0f172a">{{ o }}</text><text x="480" :y="Y(i) - 9" text-anchor="middle" style="font-size: 21px; font-weight: 700; font-family: var(--slidev-font-mono); fill: #0f172a">{{ b4(res[i]) }}</text></g>
      <path d="M560 68 L660 104 V282 L560 318 Z" fill="#eef2ff" stroke="#3730a3" stroke-width="4" stroke-linejoin="round" /><path d="M660 193 H730" stroke="#c2410c" stroke-width="6" />
      <rect x="730" y="164" width="130" height="58" rx="10" fill="#c2410c" /><text x="795" y="203" text-anchor="middle" style="font-size: 30px; font-weight: 700; font-family: var(--slidev-font-mono); fill: #fff">{{ b4(res[s.k]) }}</text>
      <g text-anchor="middle" style="font-size: 23px; font-weight: 700; fill: #0f172a"><text x="610" y="201">MUX</text><text x="795" y="150">Result</text><text x="230" y="32" style="font-size: 20px; font-weight: 700">= {{ s.a }}</text><text x="570" y="32" style="font-size: 20px; font-weight: 700">= {{ s.b }}</text></g>
      <BitTap v-for="j in 4" :key="`a${j}`" :x="50 + 44 * (j - 1)" :y="25" :w="40" :v="(s.a >> (4 - j)) & 1" @flip="s.a ^= 1 << (4 - j)" /><BitTap v-for="j in 4" :key="`b${j}`" :x="392 + 44 * (j - 1)" :y="25" :w="40" :v="(s.b >> (4 - j)) & 1" @flip="s.b ^= 1 << (4 - j)" />
    </svg>
    <div class="al-ctl"><b>Selector:</b><button v-for="(o, i) in ops" :key="o" type="button" :class="{ on: s.k === i }" :aria-pressed="s.k === i" @click="s.k = i">{{ i.toString(2).padStart(2, '0') }} {{ o }}</button></div>
    <p aria-live="polite">All four run. The MUX passes only <b>{{ ops[s.k] }}</b><template v-if="s.k === 2">: {{ s.a }} + {{ s.b }} = {{ s.a + s.b }}{{ s.a + s.b > 15 ? ', too big for 4 bits!' : '.' }}</template><template v-else>.</template></p>
  </div>
</template>

<style scoped>
.al { display: flex; flex-direction: column; gap: 8px; }
.al svg { display: block; width: 100%; height: 316px; }
.al-ctl { display: flex; gap: 10px; align-items: center; justify-content: center; font-size: 21px; }
.al-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.al-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.al p { margin: 0 !important; font-size: 22px; text-align: center; }
</style>
