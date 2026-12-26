<script setup lang="ts">
// The common pseudocode constructs: click one to see its form and an example.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const items = [
  { t: 'Sequence', kind: 'Do steps in order', form: 'Input:    READ, OBTAIN, GET\nOutput:   PRINT, DISPLAY, SHOW\nCompute:  COMPUTE, CALCULATE,\n          DETERMINE\nStart:    SET, INIT\nAdd:      INCREMENT, BUMP\nSubtract: DECREMENT', ex: 'GET price\nSET tax TO price * 0.07\nPRINT price + tax' },
  { t: 'If', kind: 'Choose one of two paths', form: 'IF condition THEN\n  sequence 1\nELSE\n  sequence 2\nENDIF', ex: 'IF it is raining THEN\n  take an umbrella\nELSE\n  take sunglasses\nENDIF' },
  { t: 'Case', kind: 'Choose one of many paths', form: 'CASE expression OF\n  condition 1: sequence 1\n  condition 2: sequence 2\n  OTHERS: default sequence\nENDCASE', ex: 'CASE traffic light OF\n  green:  go\n  yellow: slow down\n  OTHERS: stop\nENDCASE' },
  { t: 'While', kind: 'Check first, then repeat', form: 'WHILE condition\n  sequence\nENDWHILE', ex: 'WHILE there are dirty plates\n  wash one plate\nENDWHILE' },
  { t: 'Repeat', kind: 'Do it once, then check', form: 'REPEAT\n  sequence\nUNTIL condition', ex: 'REPEAT\n  ask for the password\nUNTIL it is correct' },
  { t: 'For', kind: 'Repeat a known number of times', form: 'FOR iteration bounds\n  sequence\nENDFOR', ex: 'FOR each day from 1 to 7\n  water the plants\nENDFOR' },
]
const s = useSyncedState('pseudo-constructs', { k: 0 })
const x = computed(() => items[s.k])
</script>

<template>
  <div class="pc" @keydown.stop>
    <div class="pc-tabs"><button v-for="(i, k) in items" :key="i.t" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k">{{ i.t }}</button></div>
    <p aria-live="polite"><b>{{ x.t }}:</b> {{ x.kind }}</p>
    <div class="pc-two"><div><b>{{ s.k ? 'Form' : 'Common words' }}</b><pre>{{ x.form }}</pre></div><div class="ex"><b>Example</b><pre>{{ x.ex }}</pre></div></div>
  </div>
</template>

<style scoped>
.pc { display: flex; flex-direction: column; gap: 14px; }
.pc-tabs { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
.pc-tabs button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.pc-tabs button { padding: 6px 0; font-size: 20px; }
.pc-tabs .on { background: var(--c-accent, #3730a3); color: #fff; }
.pc p { margin: 0 !important; font-size: 25px; }
.pc-two { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.pc-two > div { min-height: 250px; padding: 12px 18px; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: #fff; }
.pc-two > .ex { border-color: var(--c-accent-2, #c2410c); }
.pc-two b { font-size: 21px; }
.pc pre { margin: 6px 0 0; padding: 0; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.6; background: none; }
</style>
