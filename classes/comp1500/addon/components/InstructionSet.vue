<script setup lang="ts">
// The 16 instructions of the textbook machine: click one for its meaning and a small before/after example.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const I = [
  ['LOAD X', 'Copy cell X into register R.', 'R = 2, X = 5', 'R = 5, X = 5'],
  ['STORE X', 'Copy register R into cell X.', 'R = 2, X = 5', 'R = 2, X = 2'],
  ['CLEAR X', 'Put 0 into cell X.', 'X = 5', 'X = 0'],
  ['ADD X', 'Add cell X to register R.', 'R = 2, X = 5', 'R = 7, X = 5'],
  ['INCREMENT X', 'Add 1 to cell X.', 'X = 5', 'X = 6'],
  ['SUBTRACT X', 'Subtract cell X from register R.', 'R = 7, X = 5', 'R = 2, X = 5'],
  ['DECREMENT X', 'Subtract 1 from cell X.', 'X = 5', 'X = 4'],
  ['COMPARE X', 'Compare cell X with R and set the flags GT, EQ and LT.', 'R = 2, X = 5', 'GT = 1, because 5 > 2'],
  ['JUMP X', 'Always go to the instruction at address X.', 'PC = 6', 'PC = X'],
  ['JUMPGT X', 'Go to address X only if GT = 1.', 'GT = 1, PC = 6', 'PC = X'],
  ['JUMPEQ X', 'Go to address X only if EQ = 1.', 'EQ = 1, PC = 6', 'PC = X'],
  ['JUMPLT X', 'Go to address X only if LT = 1.', 'LT = 1, PC = 6', 'PC = X'],
  ['JUMPNEQ X', 'Go to address X only if EQ = 0.', 'EQ = 0, PC = 6', 'PC = X'],
  ['IN X', 'Read a number from the user into cell X.', 'The user types 9', 'X = 9'],
  ['OUT X', 'Show the number in cell X.', 'X = 5', 'The screen shows 5'],
  ['HALT', 'Stop the program.', 'Running', 'Stopped'],
]
const s = useSyncedState('instruction-set', { v: 0 })
const c = computed(() => I[s.v])
const b4 = (v: number) => v.toString(2).padStart(4, '0')
</script>

<template>
  <div class="is" @keydown.stop>
    <div class="is-g"><button v-for="(x, i) in I" :key="x[0]" type="button" :class="{ on: s.v === i }" :aria-pressed="s.v === i" @click="s.v = i"><i>{{ b4(i) }}</i>{{ x[0].split(' ')[0] }}</button></div>
    <div class="is-d" aria-live="polite">
      <p><strong>{{ c[0] }}</strong> has code <strong>{{ b4(s.v) }}</strong>, the number {{ s.v }}.</p>
      <p>{{ c[1] }}</p>
      <p class="ex"><span>Before: {{ c[2] }}</span><span>After: {{ c[3] }}</span></p>
    </div>
  </div>
</template>

<style scoped>
.is { display: flex; flex-direction: column; gap: 14px; }
.is-g { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.is-g button { display: flex; gap: 10px; align-items: center; font: inherit; font-size: 19px; font-weight: 700; padding: 5px 12px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.is-g i { font-style: normal; font-family: var(--slidev-font-mono, monospace); font-weight: 500; }
.is-g .on { background: var(--c-accent, #3730a3); color: #fff; }
.is-d { padding: 12px 20px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.is-d p { margin: 0 !important; font-size: 22px; line-height: 1.5; }
.is-d .ex { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 8px !important; }
.is-d .ex span { padding: 4px 14px; border: 2px solid #64748b; border-radius: 9px; background: #fff; font-size: 21px; }
</style>
