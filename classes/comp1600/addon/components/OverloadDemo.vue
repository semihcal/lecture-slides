<script setup lang="ts">
// Overload resolution: four declared methods (two max, two flibble) and a
// set of calls. Picking a call highlights the method Java chooses and why,
// or explains the compile error when the call is ambiguous or has no match.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const METHODS = [
  'int max(int a, int b)',
  'int max(int a, int b, int c)',
  'int flibble(int a, double b)',
  'int flibble(double a, int b)',
]
const CALLS = [
  { call: 'max(3, 9)', m: 0, why: 'Two int arguments match max(int, int) exactly.', out: '9' },
  { call: 'max(3, 9, 4)', m: 1, why: 'Three arguments: only max(int, int, int) has three parameters.', out: '9' },
  { call: 'flibble(4, 5.0)', m: 2, why: 'An int then a double matches flibble(int, double) exactly.', out: '10' },
  { call: 'flibble(4.0, 5)', m: 3, why: 'A double then an int matches flibble(double, int) exactly.', out: '20' },
  { call: 'flibble(4, 5)', m: -1, why: 'Both versions work if one int is widened to a double, and neither is a better match: "reference to flibble is ambiguous".', out: 'compile error' },
  { call: 'flibble(4.0, 5.0)', m: -1, why: 'Neither version accepts two doubles: a double cannot become an int without a cast.', out: 'compile error' },
]
const s = useSyncedState('overloaddemo', { k: 0 })
const c = computed(() => CALLS[s.k])
</script>

<template>
  <div class="ov" @keydown.stop>
    <div class="ov-calls" role="group" aria-label="Call">
      <button v-for="(x, k) in CALLS" :key="x.call" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k">
        {{ x.call }}
      </button>
    </div>
    <div class="ov-methods">
      <div v-for="(m, k) in METHODS" :key="m" class="ov-m" :class="{ hit: c.m === k }">
        <code>public static {{ m }}</code>
        <span v-if="c.m === k" class="ov-tag">← chosen</span>
      </div>
    </div>
    <p class="ov-out" :class="{ err: c.m < 0 }" aria-live="polite">
      <code>{{ c.call }}</code> → <b>{{ c.out }}</b>. {{ c.why }}
    </p>
  </div>
</template>

<style scoped>
.ov { display: flex; flex-direction: column; gap: 12px; }
.ov-calls { display: flex; flex-wrap: wrap; gap: 8px; }
.ov-calls button { font-family: var(--slidev-font-mono, monospace); font-size: 19px; padding: 3px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.ov-calls button.on { background: var(--c-accent, #3730a3); color: #fff; }
.ov-methods { display: flex; flex-direction: column; gap: 6px; }
.ov-m { display: flex; align-items: center; gap: 12px; padding: 6px 12px; border: 2px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); }
.ov-m code { font-size: 20px !important; background: none !important; }
.ov-m.hit { border: 3px solid var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.ov-tag { font-size: 18px; font-weight: 700; color: var(--c-accent-2, #c2410c); }
.ov-out { margin: 0; font-size: 20px; padding: 8px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; min-height: 64px; }
.ov-out.err { border: 2px dashed #b91c1c; }
</style>
