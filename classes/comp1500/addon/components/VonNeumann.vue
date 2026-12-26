<script setup lang="ts">
// The von Neumann machine: click a part to read what it does in a few words.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Part = { id: string, x: number, y: number, w: number, h: number, t: string[], say: string, c?: 'mem' | 'data' }
const parts: Part[] = [
  { id: 'RAM', x: 12, y: 50, w: 120, h: 250, t: ['RAM'], c: 'mem', say: 'main memory. It holds the program and its data.' },
  { id: 'MDR', x: 176, y: 70, w: 88, h: 40, t: ['MDR'], say: 'holds the data that comes from memory or goes to memory.' },
  { id: 'MAR', x: 240, y: 128, w: 88, h: 40, t: ['MAR'], say: 'holds the address of the memory cell we want.' },
  { id: 'IR', x: 334, y: 90, w: 72, h: 38, t: ['IR'], say: 'holds the instruction that is running now.' },
  { id: 'PC', x: 426, y: 70, w: 74, h: 38, t: ['PC'], say: 'holds the address of the next instruction.' },
  { id: 'Next instruction', x: 516, y: 62, w: 164, h: 60, t: ['Find the next', 'instruction'], say: 'adds 1 to the PC, or jumps to a new address.' },
  { id: 'Decoder', x: 304, y: 180, w: 132, h: 122, t: ['Decoder'], say: 'reads the opcode and tells the other parts what to do.' },
  { id: 'Flags P, Z, N', x: 508, y: 264, w: 92, h: 40, t: ['P Z N'], say: 'was the last result positive, zero or negative?' },
  { id: 'Registers', x: 730, y: 60, w: 92, h: 194, t: ['R1', 'R2', 'R3', '• • •', 'Rn'], c: 'data', say: 'small, very fast storage for values in use.' },
]
const other: Record<string, string> = {
  'System bus': 'the shared road that carries data between the parts.',
  'Control unit': 'directs all the steps: fetch, decode, execute.',
  'ALU': 'does the math and compares values.',
}
const s = useSyncedState('von-neumann', { id: '' })
const say = computed(() => parts.find(p => p.id === s.id)?.say ?? other[s.id])
const fill = (p: Part) => (s.id === p.id ? '#fed7aa' : p.c === 'mem' ? '#fff' : p.c === 'data' ? '#fff7ed' : '#eef2ff')
const line = (p: Part) => (s.id === p.id || p.c === 'data' ? '#c2410c' : p.c === 'mem' ? '#64748b' : '#3730a3')
// first text line: centered, registers use a wider step
const ty = (p: Part, i: number) => p.y + p.h / 2 + 7 + (i - (p.t.length - 1) / 2) * (p.t.length > 2 ? 36 : 23)
</script>

<template>
  <div class="vn" @keydown.stop>
    <svg viewBox="0 -8 900 408" role="group" aria-label="The von Neumann machine. The system bus at the top connects memory, the control unit, the registers and the ALU. Each part is a button.">
      <path d="M168 40 H716 V322 H168 Z" :fill="s.id === 'Control unit' ? '#fff7ed' : 'none'" stroke="#c2410c" :stroke-width="s.id === 'Control unit' ? 5 : 3" stroke-dasharray="9 7" />
      <g fill="none" stroke="#0f172a" stroke-width="3"><path d="M220 32 V66 M144 90 H164 M290 26 V122 M144 148 H238 M370 26 V84 M370 126 V176 M458 34 V66 M516 88 H504 M598 32 V58 M436 214 H598 V126 M508 284 H446 M688 26 V284 H602 M776 32 V56 M756 254 V300 H790 M870 338 H882 V34 M744 254 V374 H790" /></g>
      <g fill="#0f172a"><path d="M220 26 l-7 12 h14 z M220 70 l-7 -12 h14 z M132 90 l12 -7 v14 z M176 90 l-12 -7 v14 z M290 128 l-7 -12 h14 z M132 148 l12 -7 v14 z M370 90 l-7 -12 h14 z M370 180 l-7 -12 h14 z M458 26 l-7 12 h14 z M502 88 l12 -7 v14 z M598 26 l-7 12 h14 z M598 62 l-7 -12 h14 z M598 120 l-7 12 h14 z M436 284 l12 -7 v14 z M600 284 l12 -7 v14 z M776 26 l-7 12 h14 z M776 60 l-7 -12 h14 z M882 26 l-7 12 h14 z" /></g>
      <g class="vn-part" role="button" tabindex="0" aria-label="System bus" :aria-pressed="s.id === 'System bus'" @click="s.id = 'System bus'" @keydown.enter="s.id = 'System bus'"><rect x="10" y="-5" width="880" height="31" rx="6" :fill="s.id === 'System bus' ? '#c2410c' : '#0f172a'" /><text x="450" y="18" style="fill: #fff">System bus</text></g>
      <g v-for="p in parts" :key="p.id" class="vn-part" role="button" tabindex="0" :aria-label="p.id" :aria-pressed="s.id === p.id" @click="s.id = p.id" @keydown.enter="s.id = p.id">
        <rect :x="p.x" :y="p.y" :width="p.w" :height="p.h" rx="9" :fill="fill(p)" :stroke="line(p)" :stroke-width="s.id === p.id ? 5 : 3" />
        <text v-for="(w, i) in p.t" :key="w" :x="p.x + p.w / 2" :y="ty(p, i)">{{ w }}</text>
      </g>
      <text x="554" y="254" style="font-weight: 400">flags</text>
      <g class="vn-part" role="button" tabindex="0" aria-label="ALU" :aria-pressed="s.id === 'ALU'" @click="s.id = 'ALU'" @keydown.enter="s.id = 'ALU'"><path d="M790 270 L870 304 V368 L790 396 V350 L806 334 L790 318 Z" :fill="s.id === 'ALU' ? '#fed7aa' : '#fff7ed'" stroke="#c2410c" :stroke-width="s.id === 'ALU' ? 6 : 4" stroke-linejoin="round" /><text x="838" y="342">ALU</text></g>
      <g class="vn-part" role="button" tabindex="0" aria-label="Control unit" :aria-pressed="s.id === 'Control unit'" @click="s.id = 'Control unit'" @keydown.enter="s.id = 'Control unit'"><rect x="168" y="332" width="150" height="36" rx="18" :fill="s.id === 'Control unit' ? '#c2410c' : '#fff'" stroke="#c2410c" stroke-width="3" /><text x="243" y="357" :style="{ fill: s.id === 'Control unit' ? '#fff' : '#c2410c' }">Control unit</text></g>
    </svg>
    <p aria-live="polite"><template v-if="say"><b>{{ s.id }}:</b> {{ say }}</template><template v-else>Click any part to see what it does.</template></p>
  </div>
</template>

<style scoped>
.vn { display: flex; flex-direction: column; gap: 8px; }
.vn svg { display: block; width: 100%; height: 358px; }
.vn text { font-size: 20px; font-weight: 700; text-anchor: middle; fill: #0f172a; }
.vn-part { cursor: pointer; outline: none; }
.vn-part:focus-visible rect, .vn-part:focus-visible path { stroke: #0f172a; stroke-width: 5; }
.vn p { margin: 0 !important; padding: 6px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
