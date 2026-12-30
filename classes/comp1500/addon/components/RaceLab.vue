<script setup lang="ts">
// A shared buffer written by two processes, without and with a lock.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { n: 'Without a lock', t: [[[], '–', 'Process 1 will write 23 and 37. Process 2 will write 11.'], [[23], '1', 'Process 1 sees that places 1 and 2 are free. It writes 23.'], [[23, 11], '2', 'Interrupted! Process 2 runs and writes 11 in place 2.'], [[23, 37], '1', 'Process 1 still thinks place 2 is free. It writes 37: 11 is lost!']] },
  { n: 'With a lock', t: [[[], '–', 'New rule: lock the buffer before you change it.'], [[23], '1', 'Process 1 locks the buffer and writes 23.'], [[23], '2', 'Interrupted! Process 2 finds the buffer locked. It must wait.'], [[23, 37], '1', 'Process 1 writes 37 and unlocks the buffer.'], [[23, 37, 11], '2', 'Now process 2 writes 11 in place 3. Nothing is lost!']] },
] as { n: string, t: [number[], string, string][] }[]
const s = useSyncedState('race-lab', { m: 0, k: 0 })
const T = computed(() => M[s.m].t)
const lock = computed(() => (s.m === 0 ? 'no lock' : s.k === 1 || s.k === 2 ? 'locked by process 1' : 'open'))
</script>

<template>
  <div class="rcl" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.n" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.k = 0">{{ m.n }}</button><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <div class="rcl-i"><span>CPU: <b>{{ T[s.k][1] === '–' ? 'not started' : `process ${T[s.k][1]}` }}</b></span><span>Buffer: <b>{{ lock }}</b></span></div>
    <div class="rcl-b"><div v-for="i in 5" :key="i"><b :class="{ two: T[s.k][0][i - 1] === 11, bad: s.m === 0 && s.k === 3 && i === 2 }">{{ T[s.k][0][i - 1] ?? '' }}</b><small>place {{ i }}</small></div></div>
    <p class="say" aria-live="polite">{{ T[s.k][2] }}</p>
  </div>
</template>

<style scoped>
.rcl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.rcl { gap: 20px; }
.rcl-i { display: flex; gap: 60px; font-size: 22px; }
.rcl-b { display: grid; grid-template-columns: repeat(5, 1fr); }
.rcl-b div { text-align: center; }
.rcl-b b { display: grid; place-items: center; height: 92px; border: 3px solid var(--c-accent, #3730a3); margin-left: -3px; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 38px; }
.rcl-b .two { background: #fed7aa; }
.rcl-b .bad { border: 5px dashed #c2410c; }
.rcl-b small { font-size: 18px; color: #475569; }
</style>
