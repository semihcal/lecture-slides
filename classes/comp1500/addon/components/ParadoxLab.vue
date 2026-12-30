<script setup lang="ts">
// The last step of the proof: choose the answer of HM about HMI and follow it to the contradiction.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('paradox-lab', { a: -1, k: 0, d: [] as number[] })
const pick = (a: number) => { s.a = a; s.k = 1 }
const next = () => { s.k++; if (s.k === 3 && !s.d.includes(s.a)) s.d = [...s.d, s.a] }
const say = computed(() => {
  if (!s.k) return 'HM must answer: does HMI halt when it gets itself? Choose an answer.'
  if (s.k === 1) return s.a ? 'HM says YES: “HMI will halt.”' : 'HM says NO: “HMI will run forever.”'
  if (s.k === 2) return s.a ? 'HMI does the opposite: it loops forever.' : 'HMI does the opposite: it halts.'
  return s.d.length > 1 ? 'YES is wrong and NO is wrong. A perfect HM is impossible!' : `HM was WRONG. ${s.a ? 'HMI did not halt.' : 'HMI did halt.'} Now try the other answer.`
})
</script>

<template>
  <div class="pdx" @keydown.stop>
    <div class="ctl"><button type="button" :class="{ on: s.a === 1 }" :aria-pressed="s.a === 1" @click="pick(1)">{{ s.d.includes(1) ? '✗ ' : '' }}HM says YES</button><button type="button" :class="{ on: s.a === 0 }" :aria-pressed="s.a === 0" @click="pick(0)">{{ s.d.includes(0) ? '✗ ' : '' }}HM says NO</button><button type="button" class="go" :disabled="!s.k || s.k > 2" @click="next">Next step</button><button type="button" :disabled="!s.k" @click="s.a = -1; s.k = 0; s.d = []">Start again</button></div>
    <svg viewBox="0 0 868 250" role="img" aria-label="The machine HMI contains the checker HM. HMI is also its own input. If HM says yes, HMI loops forever. If HM says no, HMI halts." text-anchor="middle" fill="#0f172a">
      <defs><marker id="pdx-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
      <rect x="4" y="88" width="150" height="74" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="79" y="120" style="font-size: 23px; font-weight: 700">HMI</text><text x="79" y="146" style="font-size: 19px">is the input</text>
      <rect x="206" y="6" width="656" height="238" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="4" /><text x="250" y="42" fill="#c2410c" style="font-size: 26px; font-weight: 700">HMI</text>
      <path d="M156 125 H258" stroke="#0f172a" stroke-width="4" marker-end="url(#pdx-a)" />
      <rect x="262" y="84" width="180" height="82" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="352" y="119" style="font-size: 24px; font-weight: 700">HM</text><text x="352" y="147" style="font-size: 19px">will it halt?</text>
      <g :opacity="s.k && s.a !== 1 ? 0.35 : 1"><path d="M446 108 L606 62" stroke="#0f172a" :stroke-width="s.a === 1 ? 7 : 4" marker-end="url(#pdx-a)" /><text x="510" y="66" style="font-size: 22px; font-weight: 700">YES</text><rect x="610" y="24" width="236" height="68" rx="10" :fill="s.a === 1 && s.k > 1 ? '#fed7aa' : '#fff'" stroke="#0f172a" stroke-width="3" /><text x="728" y="66" style="font-size: 23px; font-weight: 700">loop forever</text></g>
      <g :opacity="s.k && s.a !== 0 ? 0.35 : 1"><path d="M446 142 L606 188" stroke="#0f172a" :stroke-width="s.a === 0 ? 7 : 4" marker-end="url(#pdx-a)" /><text x="510" y="196" style="font-size: 22px; font-weight: 700">NO</text><rect x="610" y="158" width="236" height="68" rx="10" :fill="s.a === 0 && s.k > 1 ? '#fed7aa' : '#fff'" stroke="#0f172a" stroke-width="3" /><text x="728" y="200" style="font-size: 23px; font-weight: 700">halt</text></g>
    </svg>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.pdx { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.pdx svg { display: block; width: 100%; height: 250px; }
</style>
