<script setup lang="ts">
// Two ethical lenses on the same case: outcomes (consequentialism) and duties (deontology).
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('lens-lab', { c: 0, l: -1 })
const L = ['Outcomes', 'Duties']
const C = [
  { b: 'The penny trick', q: 'A program secretly takes a fraction of a cent from every payment.', a: ['Each person loses almost nothing. But together it is a lot of money, and trust is lost.', 'It is stealing. The amount does not matter, and people were never asked.'], v: 'Both lenses say no, for different reasons.' },
  { b: 'The hidden bug', q: 'Your app has a serious bug. If you tell the users, the company loses money.', a: ['Telling them costs money now, but protects many people from harm.', 'Be honest. The users have a right to know.'], v: 'Both lenses say: tell them.' },
  { b: 'The secret test', q: 'You secretly test a sad and a happy news page on users, to help people later.', a: ['It may help many people later, and most users feel little harm.', 'People are never just a means. Ask them first!'], v: 'The lenses can disagree. Now you must give reasons.' },
]
</script>

<template>
  <div class="lns" @keydown.stop>
    <div class="ctl"><button v-for="(x, i) in C" :key="i" type="button" :class="{ on: s.c === i }" :aria-pressed="s.c === i" @click="s.c = i; s.l = -1">{{ x.b }}</button></div>
    <p class="q">{{ C[s.c].q }}</p>
    <div class="two"><button v-for="(x, i) in L" :key="i" type="button" :class="['l' + i, { open: s.l === i || s.l === 2 }]" :aria-pressed="s.l === i || s.l === 2" @click="s.l = s.l === 2 || s.l === i ? s.l : s.l < 0 ? i : 2"><b>{{ x }}</b><span>{{ s.l === i || s.l === 2 ? C[s.c].a[i] : 'Think first, then click' }}</span></button></div>
    <p class="say" aria-live="polite">{{ s.l === 2 ? C[s.c].v : 'What does each lens say about this case?' }}</p>
  </div>
</template>

<style scoped>
.lns { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.lns .q { margin: 0 !important; font-size: 25px; line-height: 1.4; font-weight: 600; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.two button { display: flex; flex-direction: column; gap: 6px; min-height: 158px; padding: 14px 18px; font: inherit; font-size: 22px; line-height: 1.4; text-align: left; border: 3px dashed var(--c-accent, #3730a3); border-radius: 12px; background: #fff; color: #0f172a; cursor: pointer; }
.two b { font-size: 24px; } .two .l1 { border-color: var(--c-accent-2, #c2410c); }
.two .open { border-style: solid; } .two .l0.open { background: #e0e7ff; } .two .l1.open { background: #fff7ed; }
</style>
