<script setup lang="ts">
// The parts of a Turing machine: click one to highlight it and read what it does.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('turing-parts', { i: -1 })
const T = [
  ['The tape', 'A long strip of cells. It never ends, to the left or to the right.'],
  ['The symbols', 'Each cell holds one symbol. Here: 0, 1 and b. The b means blank, an empty cell.'],
  ['The head', 'It sees only one cell. It reads it, writes in it, and moves one cell left or right.'],
  ['The state', 'One number that the machine keeps in mind. It starts with 1.'],
  ['The rules', 'The program. They tell the machine what to do in each situation.'],
]
const C = ['b', '1', '0', '0', '1', 'b', 'b']
const on = (i: number) => s.i === i
</script>

<template>
  <div class="tmp" @keydown.stop>
    <div class="ctl"><button v-for="(t, i) in T" :key="i" type="button" :class="{ on: on(i) }" :aria-pressed="on(i)" @click="s.i = i">{{ t[0] }}</button></div>
    <svg viewBox="0 0 868 240" role="img" aria-label="A tape with the cells b, 1, 0, 0, 1, b, b. The head is under the first 1. It is in state 1. A box holds the rules." text-anchor="middle" fill="#0f172a">
      <g v-for="(c, j) in C" :key="j"><rect :x="84 + j * 100" y="8" width="100" height="78" :fill="on(0) ? '#fed7aa' : '#fff'" stroke="#475569" :stroke-width="on(0) ? 6 : 3" /><circle v-if="on(1)" :cx="134 + j * 100" cy="47" r="30" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /><text :x="134 + j * 100" y="60" style="font-size: 38px; font-weight: 700; font-family: var(--slidev-font-mono, monospace)">{{ c }}</text></g>
      <text x="50" y="56" style="font-size: 34px">…</text><text x="818" y="56" style="font-size: 34px">…</text>
      <path d="M234 92 l-24 34 h48 z" :fill="on(2) ? '#c2410c' : '#475569'" /><rect x="134" y="126" width="200" height="104" rx="12" :fill="on(2) ? '#fed7aa' : '#f1f5f9'" :stroke="on(2) ? '#c2410c' : '#475569'" :stroke-width="on(2) ? 6 : 3" /><text x="234" y="160" style="font-size: 23px; font-weight: 700">Head</text>
      <rect x="169" y="174" width="130" height="42" rx="21" :fill="on(3) ? '#c2410c' : '#fff'" stroke="#c2410c" stroke-width="3" /><text x="234" y="203" :fill="on(3) ? '#fff' : '#0f172a'" style="font-size: 23px; font-weight: 700">state 1</text>
      <rect x="430" y="126" width="354" height="104" rx="12" :fill="on(4) ? '#fed7aa' : '#fff'" :stroke="on(4) ? '#c2410c' : '#475569'" :stroke-width="on(4) ? 6 : 3" /><text x="607" y="160" style="font-size: 23px; font-weight: 700">Rules</text><text x="607" y="190" style="font-size: 20px">if state 1 reads 1, then …</text><text x="607" y="217" style="font-size: 20px">if state 1 reads 0, then …</text>
    </svg>
    <p class="say" aria-live="polite"><template v-if="s.i < 0">Click a part to find out what it does.</template><template v-else><b>{{ T[s.i][0] }}:</b> {{ T[s.i][1] }}</template></p>
  </div>
</template>

<style scoped>
.tmp { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.tmp svg { display: block; width: 100%; height: 240px; }
</style>
