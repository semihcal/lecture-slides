<script setup lang="ts">
// How -6.5 is stored in IEEE 754 single precision, one step per click.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const steps = [
  { t: 'Write it in binary', v: '–6.5 = –110.1', say: '110 is 6, and the first place after the point is worth ½.' },
  { t: 'Move the point', v: '–110.1 = –1.101 × 2²', say: 'It moves 2 places, until one digit is in front.' },
  { t: 'Store the sign', v: '– is stored as 1', say: '0 means positive and 1 means negative.' },
  { t: 'Store the exponent', v: '2 + 127 = 129 = 10000001', say: '127 is always added, so that small numbers with negative exponents work too.' },
  { t: 'Store the mantissa', v: '1.101 is stored as 101000…', say: 'Only the digits after the point are kept. The 1 in front is always there.' },
]
const s = useSyncedState('float-parts', { n: 0 })
</script>

<template>
  <div class="fp" @keydown.stop>
    <div class="fp-step" aria-live="polite">
      <b>Step {{ s.n + 1 }} of 5: {{ steps[s.n].t }}</b>
      <div class="v">{{ steps[s.n].v }}</div>
      <p>{{ steps[s.n].say }}</p>
    </div>
    <div class="fp-word">
      <div class="fp-box"><span class="n">Sign</span><div class="fp-bits">{{ s.n >= 2 ? '1' : '?' }}</div><span>1 bit</span></div>
      <div class="fp-box fp-exp"><span class="n">Exponent</span><div class="fp-bits">{{ s.n >= 3 ? '10000001' : '????????' }}</div><span>8 bits</span></div>
      <div class="fp-box fp-man"><span class="n">Mantissa (fraction)</span><div class="fp-bits">{{ s.n >= 4 ? '10100000000000000000000' : '???????????????????????' }}</div><span>23 bits</span></div>
    </div>
    <div class="fp-ctl"><button type="button" :disabled="s.n === 0" @click="s.n--">Back</button><button type="button" class="go" :disabled="s.n === 4" @click="s.n++">Next step</button><span v-if="s.n === 4">1 + 8 + 23 = <b>32 bits</b></span></div>
  </div>
</template>

<style scoped>
.fp { display: flex; flex-direction: column; gap: 18px; }
.fp-step { height: 166px; padding: 12px 24px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); background: #fff7ed; }
.fp-step .v { margin: 6px 0; font-family: var(--slidev-font-mono, monospace); font-size: 34px; font-weight: 700; }
.fp-step p { margin: 0 !important; font-size: 21px; line-height: 1.35; }
.fp-word { display: grid; grid-template-columns: 78px 200px 1fr; gap: 10px; }
.fp-box { display: flex; flex-direction: column; align-items: center; padding: 8px 4px; font-size: 19px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #eef2ff; }
.fp-exp { border-color: var(--c-accent-2, #c2410c); background: #fff7ed; }
.fp-man { border-color: #166534; background: #dcfce7; }
.fp-box .n { font-weight: 700; }
.fp-bits { font-family: var(--slidev-font-mono, monospace); font-size: 31px; font-weight: 700; line-height: 1.5; }
.fp-ctl { display: flex; align-items: center; gap: 12px; font-size: 22px; }
.fp button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.fp button:disabled { opacity: 0.45; cursor: default; }
.fp .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
</style>
