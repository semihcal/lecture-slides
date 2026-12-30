<script setup lang="ts">
// Buffer overflow as a picture: an 8-cell buffer, and the next step of the server right behind it. Without a length check, long input replaces the next step.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const IN = [{ b: 'pete', t: 'pete', n: '' }, { b: '8 letters', t: 'penelope', n: '' }, { b: '9 letters', t: 'christine', n: '?' }, { b: 'Trick input', t: 'xxxxxxxx', n: 'RUN SHELL' }]
const s = useSyncedState('buffer-lab', { i: 0, k: 0, ck: false })
const q = computed(() => IN[s.i])
const long = computed(() => !!q.value.n)
const cells = computed(() => Array.from({ length: 8 }, (_, j) => (s.k && !(s.ck && long.value) ? q.value.t[j] || '' : '')))
const over = computed(() => s.k > 0 && long.value && !s.ck)
const step = computed(() => (!over.value ? 'RUN FINGER' : s.i === 3 ? 'RUN SHELL' : 'eUN FINGER'))
const say = computed(() => {
  if (!s.k) return 'The server waits for a user name. It has 8 cells for the name.'
  if (s.ck && long.value) return s.k === 1 ? 'The server checks the length first. Too long!' : 'The server refuses the input. Nothing bad happens.'
  if (s.k === 1) return !long.value ? 'The name fits. The next step is not changed.' : s.i === 2 ? 'The 9th letter does not fit. It lands on the next step!' : 'The input is too long. The extra part replaces the next step!'
  return !long.value ? `The server runs finger and sends back the information about ${q.value.t}.` : s.i === 2 ? 'eUN FINGER is not a command. The program crashes.' : 'The server runs a shell. Now the attacker can type commands!'
})
const pick = (i: number) => { s.i = i; s.k = 0 }
</script>

<template>
  <div class="bfl" @keydown.stop>
    <div class="ctl"><button v-for="(x, i) in IN" :key="i" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="pick(i)">{{ x.b }}</button><button type="button" class="r" :class="{ on: s.ck }" :aria-pressed="s.ck" @click="s.ck = !s.ck; s.k = 0">{{ s.ck ? '✓ ' : '' }}Check the length</button></div>
    <div class="bfl-m"><div><span>Buffer: 8 cells for the name</span><div class="cl"><b v-for="(c, j) in cells" :key="j" :class="{ f: c }">{{ c }}</b></div></div><div><span>Next step of the server</span><div class="nx" :class="{ hit: over }">{{ step }}</div></div></div>
    <div class="ctl"><button type="button" class="go" :disabled="s.k > 1" @click="s.k++">{{ s.k ? 'Do the next step' : 'Send the input' }}</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.bfl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.bfl { gap: 18px; } .bfl .r { margin-left: auto; }
.bfl-m { display: flex; gap: 6px; } .bfl-m span { display: block; margin-bottom: 6px; font-size: 20px; font-weight: 600; }
.bfl .cl { display: flex; } .bfl .cl b { width: 72px; height: 72px; font: 700 32px/66px var(--slidev-font-mono, monospace); text-align: center; border: 3px solid var(--c-accent, #3730a3); margin-right: -3px; background: #fff; } .bfl .cl .f { background: #e0e7ff; }
.bfl .nx { width: 280px; height: 72px; font: 700 27px/66px var(--slidev-font-mono, monospace); text-align: center; border: 3px solid #475569; background: #f1f5f9; color: #0f172a; } .bfl .nx.hit { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
</style>
