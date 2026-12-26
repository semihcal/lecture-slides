<script setup lang="ts">
// Steps through fetch, decode, execute, store for a three-instruction program
// that lives in the same memory as its data (stored program).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const program = ['Add cells 3 and 4, answer in cell 5', 'Show cell 5 on the screen', 'Stop']
const phases = ['Fetch', 'Decode', 'Execute', 'Store']
// phase, instruction being run, highlighted cells, active CPU part, message
const frames = [
  { p: -1, i: -1, hot: [] as number[], part: '', say: 'The program and its numbers are waiting in memory. Press “Next step”.' },
  { p: 0, i: 0, hot: [0], part: 'cu', say: 'Fetch: the control unit gets the instruction at address 0.' },
  { p: 1, i: 0, hot: [], part: 'cu', say: 'Decode: the control unit works out that it must add two numbers.' },
  { p: 2, i: 0, hot: [3, 4], part: 'alu', say: 'Execute: the numbers 2 and 3 come from memory, and the ALU adds them.' },
  { p: 3, i: 0, hot: [5], part: '', say: 'Store: the answer, 5, goes back into memory at address 5.' },
  { p: 0, i: 1, hot: [1], part: 'cu', say: 'Fetch: the cycle starts again with the instruction at address 1.' },
  { p: 1, i: 1, hot: [], part: 'cu', say: 'Decode: the control unit sees that it must show a value.' },
  { p: 2, i: 1, hot: [5], part: 'out', say: 'Execute: the value 5 goes to the screen. There is nothing to store.' },
  { p: 0, i: 2, hot: [2], part: 'cu', say: 'Fetch: the control unit gets the instruction at address 2.' },
  { p: 1, i: 2, hot: [], part: 'cu', say: 'Decode: the instruction means stop.' },
  { p: 2, i: 2, hot: [], part: '', say: 'Execute: the program halts. Like every algorithm, it stops!' },
]
const s = useSyncedState('cyclestepper', { k: 0 })
const f = computed(() => frames[s.k])
const cells = computed(() => [...program, '2', '3', s.k >= 4 ? '5' : '(empty)'])
</script>

<template>
  <div class="cy" @keydown.stop>
    <div class="cy-phases">
      <span v-for="(p, i) in phases" :key="p" :class="{ on: f.p === i }">{{ i + 1 }}. {{ p }}</span>
    </div>
    <div class="cy-main">
      <div class="cy-mem" role="group" aria-label="Memory">
        <b class="cy-title">Memory</b>
        <div v-for="(c, i) in cells" :key="i" class="cy-cell" :class="{ hot: f.hot.includes(i) }">
          <span class="ad">{{ i }}</span><span>{{ c }}</span><span v-if="f.hot.includes(i)" class="mk">in use</span>
        </div>
      </div>
      <div class="cy-cpu" role="group" aria-label="CPU and screen">
        <div class="cy-box">
          <b class="cy-title">CPU</b>
          <div class="cy-part" :class="{ on: f.part === 'cu' }"><b>Control unit</b><span>{{ f.i < 0 ? 'waiting' : f.p === 0 ? `getting address ${f.i}` : program[f.i] }}</span></div>
          <div class="cy-part" :class="{ on: f.part === 'alu' }"><b>ALU</b><span>{{ s.k === 3 ? '2 + 3 = 5' : 'waiting' }}</span></div>
        </div>
        <div class="cy-part screen" :class="{ on: f.part === 'out' }"><b>Screen</b><span>{{ s.k >= 7 ? '5' : '' }}</span></div>
      </div>
    </div>
    <div class="cy-foot">
      <p aria-live="polite">{{ f.say }}</p>
      <button type="button" class="go" :disabled="s.k === frames.length - 1" @click="s.k++">Next step</button>
      <button type="button" :disabled="s.k === 0" @click="s.k--">Back</button>
      <button type="button" :disabled="s.k === 0" @click="s.k = 0">Start over</button>
    </div>
  </div>
</template>

<style scoped>
.cy { display: flex; flex-direction: column; gap: 10px; }
.cy-phases { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.cy-phases span { padding: 3px 0; text-align: center; font-size: 20px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); }
.cy-phases span.on { background: var(--c-accent, #3730a3); color: #fff; }
.cy-main { display: grid; grid-template-columns: 1.1fr 1fr; gap: 18px; }
.cy-title { display: block; font-size: 19px; line-height: 1.3; margin-bottom: 2px; }
.cy-mem, .cy-box { padding: 6px 12px 10px; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: var(--c-accent-soft, #eef2ff); }
.cy-cell { display: flex; align-items: center; height: 34px; margin-top: 4px; padding-right: 8px; font-size: 18px; border: 2px solid #cbd5e1; border-radius: 6px; background: #fff; }
.cy-cell .ad { width: 32px; margin-right: 10px; text-align: center; font-weight: 700; color: var(--c-accent, #3730a3); }
.cy-cell .mk { margin-left: auto; color: var(--c-accent-2, #c2410c); }
.cy-cell.hot { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); font-weight: 700; }
.cy-cpu { display: flex; flex-direction: column; gap: 8px; }
.cy-part { min-height: 66px; margin-top: 4px; padding: 4px 12px; font-size: 18px; line-height: 1.35; border: 2px solid #cbd5e1; border-radius: 10px; background: #fff; }
.cy-part b { display: block; }
.cy-part.on { border: 2px solid var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.cy-part.screen { margin: 0; min-height: 40px; display: flex; gap: 14px; align-items: center; }
.cy-part.screen span { font-size: 22px; font-weight: 700; }
.cy-foot { display: flex; align-items: center; gap: 8px; }
.cy-foot p { flex: 1; margin: 0 !important; min-height: 56px; font-size: 20px; line-height: 1.35 !important; }
.cy-foot button { flex: none; font: inherit; font-size: 18px; font-weight: 600; padding: 5px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.cy-foot .go { background: var(--c-accent, #3730a3); color: #fff; }
.cy-foot button:disabled { border: 2px dashed #94a3b8; background: #f1f5f9; color: #64748b; cursor: default; }
</style>
