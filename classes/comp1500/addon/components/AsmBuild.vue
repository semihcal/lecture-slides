<script setup lang="ts">
// Practice: build the three instructions for x = y + 3 and d = a – b by choosing the next one.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const T = [
  { name: 'x = y + 3', key: ['LOAD Y', 'ADD THREE', 'STORE X'], opts: ['STORE X', 'ADD THREE', 'LOAD X', 'LOAD Y'], data: ['X:      .DATA 0', 'Y:      .DATA 5', 'THREE:  .DATA 3'], end: 'Done! X is now 8.', why: ['First bring y into R. Math happens in R.', 'y is in R. Now add the 3.', 'The answer is still in R. Save it in X.'] },
  { name: 'd = a – b', key: ['LOAD A', 'SUBTRACT B', 'STORE D'], opts: ['LOAD B', 'STORE D', 'LOAD A', 'SUBTRACT B'], data: ['A:      .DATA 9', 'B:      .DATA 4', 'D:      .DATA 0'], end: 'Done! D is now 5.', why: ['Start with a, because we subtract from it.', 'a is in R. Now subtract b.', 'The answer is still in R. Save it in D.'] },
]
const s = useSyncedState('asm-build', { t: 0, n: 0, bad: '' })
const c = computed(() => T[s.t])
const say = computed(() => (s.n === 3 ? c.value.end : s.bad ? `Not ${s.bad}. ${c.value.why[s.n]}` : s.n ? 'Yes! What comes next?' : 'Which instruction comes first?'))
function pick(o: string) { if (s.n > 2) return; if (o === c.value.key[s.n]) { s.n++; s.bad = '' } else s.bad = o }
</script>

<template>
  <div class="ab" @keydown.stop>
    <div class="ab-ctl"><button v-for="(x, i) in T" :key="x.name" type="button" :class="{ on: s.t === i }" :aria-pressed="s.t === i" @click="s.t = i; s.n = 0; s.bad = ''">{{ x.name }}</button><button type="button" :disabled="!s.n && !s.bad" @click="s.n = 0; s.bad = ''">Start again</button></div>
    <div class="ab-main">
      <div class="ab-p"><button v-for="o in c.opts" :key="o" type="button" :disabled="c.key.indexOf(o) >= 0 && c.key.indexOf(o) < s.n" @click="pick(o)">{{ o }}</button></div>
      <div class="ab-code"><div v-for="i in 3" :key="i" :class="{ hot: s.n === i - 1 }">{{ s.n >= i ? c.key[i - 1] : `${i}. ?` }}</div><div class="h">HALT</div><div v-for="d in c.data" :key="d" class="d">{{ d }}</div></div>
    </div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.ab { display: flex; flex-direction: column; gap: 14px; }
.ab-ctl { display: flex; gap: 10px; }
.ab button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 18px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.ab .on { background: var(--c-accent, #3730a3); color: #fff; }
.ab button:disabled { opacity: 0.45; cursor: default; }
.ab-main { display: grid; grid-template-columns: 1fr 1.2fr; gap: 26px; }
.ab-p { display: flex; flex-direction: column; justify-content: center; gap: 12px; }
.ab-p button { font-family: var(--slidev-font-mono, monospace); font-size: 23px; padding: 7px 18px; border-radius: 12px; }
.ab-code { padding: 8px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.ab-code div { height: 35px; padding: 0 12px; font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 35px; border-radius: 8px; white-space: pre; }
.ab-code .hot { background: #fed7aa; font-weight: 700; }
.ab-code .d { color: var(--c-accent-2, #c2410c); }
.ab p { margin: 0 !important; padding: 7px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
