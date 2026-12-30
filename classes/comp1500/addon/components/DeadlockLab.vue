<script setup lang="ts">
// Deadlock with two processes and two resources, and the rule "release before you request".
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { n: 'Hold and wait', t: [['', 'Both processes need A and B.'], ['1A+', 'Process 1 takes A.'], ['1A+ 2B+', 'Process 2 takes B.'], ['1A+ 2B+ 1B-', 'Process 1 asks for B. It is taken, so 1 waits.'], ['1A+ 2B+ 1B- 2A-', 'Process 2 asks for A. Deadlock! Both wait forever.']] },
  { n: 'Release first', t: [['', 'New rule: release what you have before you ask for more.'], ['1A+', 'Process 1 takes A.'], ['1A+ 2B+', 'Process 2 takes B.'], ['2B+', 'Process 1 needs B too. The rule: it releases A first.'], ['2A+ 2B+', 'Process 2 releases B and asks for both. Both are free!'], ['', 'Process 2 is finished and releases both.'], ['1A+ 1B+', 'Now process 1 gets both. Nobody is stuck.']] },
]
const s = useSyncedState('deadlock-lab', { m: 0, k: 0 })
const T = computed(() => M[s.m].t)
const E = computed(() => T.value[s.k][0].split(' ').filter(Boolean))
const L: Record<string, string> = { '1A+': 'M390 80 L236 134', '2B+': 'M478 218 L632 168', '1B-': 'M236 168 L384 218', '2A-': 'M632 134 L484 80', '2A+': 'M478 80 L632 134', '1B+': 'M390 218 L236 168' }
const stuck = computed(() => s.m === 0 && s.k === 4)
</script>

<template>
  <div class="ddl" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.n" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.k = 0">{{ m.n }}</button><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <svg viewBox="0 0 868 296" role="img" :aria-label="T[s.k][1]">
      <defs><marker v-for="c in ['3730a3', 'c2410c']" :id="`ddl${c}`" :key="c" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0 L10 5 L0 10 z" :fill="`#${c}`" /></marker></defs>
      <path v-for="e in E" :key="e" :d="L[e]" :stroke="e[2] === '+' ? '#3730a3' : '#c2410c'" stroke-width="5" :stroke-dasharray="e[2] === '+' ? undefined : '11 8'" :marker-end="`url(#ddl${e[2] === '+' ? '3730a3' : 'c2410c'})`" />
      <g v-for="[t, x] in ([['Process 1', 146], ['Process 2', 722]] as [string, number][])" :key="t"><ellipse :cx="x" cy="150" rx="92" ry="46" :fill="stuck ? '#fed7aa' : '#eef2ff'" :stroke="stuck ? '#c2410c' : '#3730a3'" stroke-width="4" /><text :x="x" y="158" text-anchor="middle">{{ t }}</text></g>
      <g v-for="[t, y] in ([['A', 26], ['B', 184]] as [string, number][])" :key="t"><rect x="392" :y="y" width="84" height="84" rx="10" fill="#fff" stroke="#0f172a" stroke-width="4" /><text x="434" :y="y + 53" text-anchor="middle" style="font-size: 32px">{{ t }}</text></g>
      <path d="M20 286 h40" stroke="#3730a3" stroke-width="5" /><text x="70" y="292" class="k">has it</text><path d="M160 286 h40" stroke="#c2410c" stroke-width="5" stroke-dasharray="11 8" /><text x="210" y="292" class="k">waits for it</text>
    </svg>
    <p class="say" aria-live="polite">{{ T[s.k][1] }}</p>
  </div>
</template>

<style scoped>
.ddl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ddl { gap: 8px; }
.ddl svg { display: block; width: 100%; height: 296px; }
.ddl text { font-size: 23px; font-weight: 700; fill: #0f172a; } .ddl .k { font-size: 19px; font-weight: 400; }
</style>
