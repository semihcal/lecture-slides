<script setup lang="ts">
// You are the judge in a Turing test: read two answers and pick the machine. The answers are made-up examples.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const R = [
  { q: 'What is 3,482 × 67?', a: ['233,294', 'Um, I need a calculator for that.'], m: 0, why: 'A is exact and fast. But a clever machine could wait, or make a mistake on purpose!' },
  { q: 'What did you smell on your way here?', a: ['Coffee, near the library. I was late, so I did not buy one.', 'Smells are important. Many students enjoy walking to class.'], m: 1, why: 'B is polite, but it does not really answer the question.' },
  { q: 'How was your last birthday?', a: ['Great! My sister made a chocolate cake.', 'Nothing special. I had an exam.'], m: 0, why: 'Surprised? A machine can invent a sister. With text only, you cannot be sure.' },
]
const s = useSyncedState('judge-game', { r: 0, p: -1 })
const x = computed(() => R[s.r])
const go = (r: number) => { s.r = r; s.p = -1 }
</script>

<template>
  <div class="jdg" @keydown.stop>
    <div class="ctl"><button v-for="(_, i) in R" :key="i" type="button" :class="{ on: s.r === i }" :aria-pressed="s.r === i" @click="go(i)">Question {{ i + 1 }}</button></div>
    <p class="jq"><b>Judge:</b> {{ x.q }}</p>
    <div class="ja"><div v-for="(t, i) in x.a" :key="i" :class="{ m: s.p >= 0 && x.m === i }"><b>Partner {{ 'AB'[i] }}<template v-if="s.p >= 0">: {{ x.m === i ? 'machine' : 'person' }}</template></b><span>{{ t }}</span></div></div>
    <div class="ctl"><button type="button" class="go" :disabled="s.p >= 0" @click="s.p = 0">A is the machine</button><button type="button" class="go" :disabled="s.p >= 0" @click="s.p = 1">B is the machine</button></div>
    <p class="say" aria-live="polite"><template v-if="s.p < 0">Read both answers. Who is the machine?</template><template v-else><b>{{ s.p === x.m ? 'Correct!' : 'Not this time!' }}</b> {{ x.why }}</template></p>
  </div>
</template>

<style scoped>
.jdg { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.jdg .jq { margin: 0 !important; font-size: 24px; }
.ja { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.ja > div { display: flex; flex-direction: column; gap: 4px; min-height: 116px; padding: 10px 18px; font-size: 22px; line-height: 1.35; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; color: #0f172a; }
.ja .m { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.jdg .say { min-height: 76px; }
</style>
