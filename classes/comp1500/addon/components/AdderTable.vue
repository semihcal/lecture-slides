<script setup lang="ts">
// Fill in the truth table of a one-bit adder: count the 1s, then write the
// count in binary. The left digit is the carry, the right digit is the sum.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('adder-table', { n: 0, bad: false })
const bits = (r: number) => [(r >> 2) & 1, (r >> 1) & 1, r & 1]
const total = (r: number) => bits(r).reduce((x, y) => x + y, 0)
function pick(v: number) {
  s.bad = v !== total(s.n)
  if (!s.bad) s.n++
}
</script>

<template>
  <div class="at" @keydown.stop>
    <table>
      <thead><tr><th>a</th><th>b</th><th>carry in</th><th class="r">sum</th><th class="r">carry out</th></tr></thead>
      <tbody><tr v-for="r in 8" :key="r" :class="{ now: r - 1 === s.n }"><td v-for="(b, i) in bits(r - 1)" :key="i">{{ b }}</td><td class="r">{{ r - 1 < s.n ? total(r - 1) & 1 : '?' }}</td><td class="r">{{ r - 1 < s.n ? total(r - 1) >> 1 : '?' }}</td></tr></tbody>
    </table>
    <div aria-live="polite">
      <template v-if="s.n < 8">
        <p class="big">{{ bits(s.n).join(' + ') }} = ?</p>
        <p>Choose the answer in binary:</p>
        <div class="at-b"><button v-for="v in 4" :key="v" type="button" @click="pick(v - 1)">{{ (v - 1).toString(2).padStart(2, '0') }}</button></div>
        <p v-if="s.bad" class="no">Not quite. Count the 1s: there {{ total(s.n) === 1 ? 'is' : 'are' }} {{ total(s.n) }}.</p>
        <p v-else-if="s.n" class="yes">Yes! {{ bits(s.n - 1).join(' + ') }} = {{ total(s.n - 1).toString(2).padStart(2, '0') }}: carry {{ total(s.n - 1) >> 1 }}, sum {{ total(s.n - 1) & 1 }}</p>
        <p v-else>The <b>left</b> digit is the carry. The <b>right</b> digit is the sum.</p>
      </template>
      <template v-else><p class="big">Done!</p><p>This is the complete truth table of the <b>1-ADD</b> circuit.</p><button type="button" @click="s.n = 0; s.bad = false">Start again</button></template>
    </div>
  </div>
</template>

<style scoped>
.at { display: grid; grid-template-columns: 1.15fr 1fr; gap: 34px; align-items: center; }
.at table { margin: 0; }
.at th, .at td { padding: 5px 8px !important; text-align: center !important; font-size: 21px; white-space: nowrap; }
.at td { font-weight: 600; }
.at th.r, .at td.r { color: var(--c-accent-2, #c2410c); }
.at tr.now td { background: #fed7aa; color: #0f172a; }
.at p { margin: 0 0 14px !important; font-size: 23px; line-height: 1.35; }
.at .big { font-size: 38px; font-weight: 700; }
.at-b { display: flex; gap: 12px; margin-bottom: 14px; }
.at button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.at-b button { font-family: var(--slidev-font-mono, monospace); font-size: 30px !important; }
.at .no { color: #b91c1c; font-weight: 600; }
.at .yes { color: #166534; font-weight: 600; }
</style>
