<script setup lang="ts">
// Three scheduling policies on the same three jobs: order, waiting times and average.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const J = [['Video', 7], ['Email', 1], ['Alarm', 4]] as [string, number][]
const P = [
  ['First-come, first-served', [0, 1, 2], 'Fair, but one long job makes everybody wait.'],
  ['Priority', [2, 1, 0], 'The most important job goes first. Others may wait very long.'],
  ['Shortest job first', [1, 2, 0], 'Quick jobs go first, so the average wait is the shortest.'],
] as [string, number[], string][]
const s = useSyncedState('sched-lab', { p: -1 })
const order = computed(() => (s.p < 0 ? [0, 1, 2] : P[s.p][1]))
const waits = computed(() => { let t = 0; return order.value.map((j) => { const w = t; t += J[j][1]; return w }) })
</script>

<template>
  <div class="sch" @keydown.stop>
    <div class="ctl"><button v-for="(p, i) in P" :key="p[0]" type="button" :class="{ on: s.p === i }" :aria-pressed="s.p === i" @click="s.p = i">{{ p[0] }}</button></div>
    <div class="sch-b"><div v-for="j in order" :key="j" :class="`j${j}`" :style="{ width: `${J[j][1] * 72}px` }"><b>{{ J[j][0] }}</b><span>{{ J[j][1] }} s</span></div></div>
    <table><thead><tr><th>Waits for</th><th v-for="(j, i) in order" :key="i">{{ J[j][0] }}</th><th>Average</th></tr></thead><tbody><tr><td>seconds</td><td v-for="(x, i) in waits" :key="i">{{ s.p < 0 ? '?' : x }}</td><td><b>{{ s.p < 0 ? '?' : waits.reduce((a, b) => a + b, 0) / 3 }}</b></td></tr></tbody></table>
    <p class="say" aria-live="polite">{{ s.p < 0 ? 'The jobs came in this order. The alarm is the most important. Choose a policy.' : P[s.p][2] }}</p>
  </div>
</template>

<style scoped>
.sch { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.sch-b { display: flex; width: 866px; height: 84px; border: 1px solid #0f172a; border-radius: 10px; overflow: hidden; }
.sch-b > div { flex: none; display: flex; flex-direction: column; justify-content: center; align-items: center; font-size: 21px; line-height: 1.3; }
.sch-b > div + div { box-shadow: inset 3px 0 #0f172a; }
.sch .j0 { background: #e0e7ff; } .sch .j1 { background: #fff; } .sch .j2 { background: #fed7aa; }
</style>
