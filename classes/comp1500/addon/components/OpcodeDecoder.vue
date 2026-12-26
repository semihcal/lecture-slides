<script setup lang="ts">
// The instruction decoder: a 3-bit opcode turns on one of eight lines.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const names = ['ADD', 'LOAD', 'JUMP', '', '', '', '', 'HALT']
const s = useSyncedState('opcode-decoder', { v: 1 })
const Y = (i: number) => 26 + 42 * i
const b3 = (v: number) => v.toString(2).padStart(3, '0')
</script>

<template>
  <div class="od" @keydown.stop>
    <svg viewBox="0 0 900 350" role="img" aria-label="The instruction register holds an opcode of three bits and an address. The opcode enters the instruction decoder, which turns on one of eight lines.">
      <g text-anchor="middle" style="font-size: 21px; font-weight: 700; fill: #0f172a"><text x="82" y="122">Opcode</text><text x="225" y="122">Address</text><text x="150" y="86" style="font-size: 19px; font-weight: 400">Instruction register (IR)</text></g>
      <rect x="156" y="136" width="138" height="40" rx="9" fill="#fff" stroke="#64748b" stroke-width="3" /><text x="225" y="163" text-anchor="middle" style="font-size: 20px; fill: #0f172a">where?</text>
      <path d="M82 178 V240 H338" fill="none" stroke="#3730a3" stroke-width="5" /><rect x="340" y="6" width="170" height="336" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
      <g text-anchor="middle" style="font-size: 23px; font-weight: 700; fill: #0f172a"><text x="425" y="168">Instruction</text><text x="425" y="196">decoder</text></g>
      <g v-for="(n, i) in names" :key="i"><path :d="`M510 ${Y(i)} H650`" :stroke="s.v === i ? '#c2410c' : '#94a3b8'" :stroke-width="s.v === i ? 6 : 3" /><text x="580" :y="Y(i) - 7" text-anchor="middle" style="font-size: 18px; fill: #0f172a">{{ b3(i) }}</text><rect x="650" :y="Y(i) - 18" width="236" height="36" rx="8" :fill="s.v === i ? '#fed7aa' : '#fff'" :stroke="s.v === i ? '#c2410c' : '#64748b'" :stroke-width="s.v === i ? 4 : 2" /><text x="768" :y="Y(i) + 7" text-anchor="middle" style="font-size: 20px; fill: #0f172a" :style="{ fontWeight: n ? 700 : 400 }">{{ n || 'another instruction' }}</text></g>
      <BitTap v-for="j in 3" :key="`t${j}`" :x="38 + 44 * (j - 1)" :y="156" :w="40" :v="(s.v >> (3 - j)) & 1" @flip="s.v ^= 1 << (3 - j)" />
    </svg>
    <p aria-live="polite">Opcode <b>{{ b3(s.v) }}</b> turns on line {{ s.v }}: <b>{{ names[s.v] || 'another instruction' }}</b>. All other lines are off.</p>
  </div>
</template>

<style scoped>
.od { display: flex; flex-direction: column; gap: 10px; }
.od svg { display: block; width: 100%; height: 340px; }
.od p { margin: 0 !important; font-size: 23px; text-align: center; }
</style>
