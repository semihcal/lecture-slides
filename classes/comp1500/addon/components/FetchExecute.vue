<script setup lang="ts">
// The eight steps of the fetch-execute algorithm for one instruction, ADD 102,
// next to the same step in a kitchen.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const steps = [
  { t: 'Address in PC is copied to MAR', hot: ['PC', 'MAR'], say: 'The PC says 51, so 51 goes into the MAR.', chef: 'Look up which recipe step comes next.' },
  { t: 'Instruction is fetched into MDR', hot: ['MDR', '51'], say: 'Memory sends the content of address 51: ADD 102.', chef: 'Read that step in the recipe book.' },
  { t: 'MDR is copied to IR', hot: ['MDR', 'IR'], say: 'The IR now holds the current instruction.', chef: 'Focus on this step.' },
  { t: 'PC++ (add 1 to the PC)', hot: ['PC'], say: 'The PC goes from 51 to 52, ready for the next round.', chef: 'Move the bookmark to the next step.' },
  { t: 'Opcode in IR is decoded', hot: ['IR', 'Decoder'], say: 'The decoder sees the opcode ADD.', chef: 'Understand it: “add the flour”.' },
  { t: 'Operands read, ALU activated', hot: ['MAR', 'MDR', 'ALU', '102'], say: 'Address 102 holds 7. It comes to the ALU.', chef: 'Get the flour and the bowl.' },
  { t: 'Instruction is executed', hot: ['ALU'], say: 'The ALU calculates 5 + 7 = 12.', chef: 'Add the flour to the bowl.' },
  { t: 'Results are updated', hot: ['R'], say: 'Register R now holds 12. Back to step 1!', chef: 'The bowl is ready for the next step.' },
]
const s = useSyncedState('fetch-execute', { k: 0 })
const now = computed(() => steps[s.k - 1])
const hot = (n: string) => ({ hot: !!now.value?.hot.includes(n) })
const boxes = computed(() => [
  ['PC', s.k >= 4 ? 52 : 51], ['MAR', s.k >= 6 ? 102 : s.k >= 1 ? 51 : '–'], ['MDR', s.k >= 6 ? 7 : s.k >= 2 ? 'ADD 102' : '–'],
  ['IR', s.k >= 3 ? 'ADD 102' : '–'], ['Decoder', s.k >= 5 ? 'ADD' : '–'], ['ALU', s.k >= 7 ? '5 + 7 = 12' : s.k === 6 ? '5 and 7' : '–'], ['R', s.k >= 8 ? 12 : 5],
])
const cells = [['50', 'LOAD 101'], ['51', 'ADD 102'], ['52', 'STORE 100'], ['101', '5'], ['102', '7']]
</script>

<template>
  <div class="fe" @keydown.stop>
    <div class="fe-main">
      <ol><li v-for="(x, i) in steps" :key="i" :class="{ hot: s.k === i + 1 }">{{ i + 1 }}. {{ x.t }}</li></ol>
      <div class="fe-right">
        <div class="fe-ctl"><button type="button" class="go" :disabled="s.k === 8" @click="s.k++">Next step</button><button type="button" :disabled="!s.k" @click="s.k--">Back</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
        <div class="fe-mach">
          <div class="fe-cpu"><div v-for="[n, v] in boxes" :key="n" class="fe-box" :class="hot(n as string)"><b>{{ n }}</b><span>{{ v }}</span></div></div>
          <div class="fe-mem"><b>Memory</b><div v-for="[a, v] in cells" :key="a" :class="hot(a)"><i>{{ a }}</i><span>{{ v }}</span></div></div>
        </div>
      </div>
    </div>
    <div class="fe-say" aria-live="polite"><p><b>Computer:</b> {{ now ? now.say : 'LOAD 101 is done, so R holds 5. Next is ADD 102.' }}</p><p><b>Chef:</b> {{ now ? now.chef : 'The first ingredient is in the bowl.' }}</p></div>
  </div>
</template>

<style scoped>
.fe { display: flex; flex-direction: column; gap: 12px; }
.fe-main { display: grid; grid-template-columns: 1fr 1.25fr; gap: 20px; }
.fe ol { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.fe li { margin: 0 0 3px !important; padding: 4px 10px !important; font-size: 19px !important; line-height: 1.35 !important; border: 2px solid transparent; border-radius: 8px; list-style: none; }
.fe li::before { content: none !important; }
.fe-ctl { display: flex; gap: 10px; margin-bottom: 10px; }
.fe-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.fe-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.fe-ctl button:disabled { opacity: 0.45; cursor: default; }
.fe-mach { display: grid; grid-template-columns: 1.5fr 1fr; gap: 14px; }
.fe-cpu { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 8px; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: var(--c-accent-soft, #eef2ff); }
.fe-box { display: flex; flex-direction: column; align-items: center; padding: 2px 4px; font-size: 18px; line-height: 1.3; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; }
.fe-box:last-child { grid-column: 1 / -1; }
.fe-mem > b { display: block; font-size: 19px; text-align: center; }
.fe-mem div { display: grid; grid-template-columns: 42px 1fr; align-items: center; height: 38px; margin-top: 5px; padding: 0 6px; font-size: 18px; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; white-space: nowrap; }
.fe-mem i { font-style: normal; font-weight: 700; color: var(--c-accent, #3730a3); }
.fe .hot { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; font-weight: 700; }
.fe-say { padding: 6px 18px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.fe-say p { margin: 0 !important; font-size: 21px; line-height: 1.4; }
</style>
