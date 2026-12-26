<script setup lang="ts">
// An everyday flowchart: my phone does not charge. Answer yes or no.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const qs = [{ x: 220, t: ['Is the cable', 'plugged in?'], say: 'Is the cable plugged in?' }, { x: 460, t: ['Does the', 'outlet work?'], say: 'Does the outlet work?' }, { x: 700, t: ['Does another', 'cable work?'], say: 'Does another cable work?' }]
const acts = [{ x: 220, t: 'Plug it in' }, { x: 460, t: 'Use another outlet' }, { x: 700, t: 'Go to a repair shop' }, { x: 840, t: 'Buy a new cable' }]
// q: questions answered with "yes" so far; a: the action reached, or -1
const s = useSyncedState('phone-flow', { q: 0, a: -1 })
function answer(yes: boolean) {
  if (!yes) s.a = s.q
  else if (s.q === 2) s.a = 3
  else s.q++
}
const say = computed(() => (s.a < 0 ? `My phone won’t charge. ${qs[s.q].say}` : `Follow the arrow: ${acts[s.a].t}. Then End.`))
const col = (v: boolean) => (v ? '#c2410c' : '#64748b')
const wid = (v: boolean) => (v ? 5 : 3)
</script>

<template>
  <div class="pf" @keydown.stop>
    <div class="pf-ctl"><button type="button" class="go" :disabled="s.a >= 0" @click="answer(true)">Yes</button><button type="button" class="go" :disabled="s.a >= 0" @click="answer(false)">No</button><button type="button" :disabled="!s.q && s.a < 0" @click="s.q = 0; s.a = -1">Start again</button><p aria-live="polite">{{ say }}</p></div>
    <svg viewBox="0 0 930 340" role="img" aria-label="Flowchart for a phone that does not charge. Three questions in diamonds, four actions in rectangles, and ovals for start and end.">
      <g fill="none">
        <path d="M94 76 H112" stroke="#c2410c" stroke-width="5" /><path v-for="i in 2" :key="i" :d="`M${220 + 240 * (i - 1) + 100} 76 H${220 + 240 * i - 108}`" :stroke="col(s.q >= i)" :stroke-width="wid(s.q >= i)" />
        <path d="M800 76 H840 V174" :stroke="col(s.a === 3)" :stroke-width="wid(s.a === 3)" />
        <path v-for="i in 3" :key="`n${i}`" :d="`M${qs[i - 1].x} 144 V174`" :stroke="col(s.a === i - 1)" :stroke-width="wid(s.a === i - 1)" />
        <template v-for="k in [0, 1, 2, 3]" :key="`e${k}`"><path :d="k === 1 ? 'M460 236 V280' : `M${acts[k].x - (k === 2 ? 40 : 0)} 236 V${k === 0 ? 312 : k === 2 ? 304 : 320} H${k === 0 ? 398 : 522}`" :stroke="col(s.a === k)" :stroke-width="wid(s.a === k)" /></template>
      </g>
      <g fill="#0f172a"><path d="M120 76 l-14 -8 v16 z M360 76 l-14 -8 v16 z M600 76 l-14 -8 v16 z M220 184 l-8 -14 h16 z M460 184 l-8 -14 h16 z M700 184 l-8 -14 h16 z M840 184 l-8 -14 h16 z M460 290 l-8 -14 h16 z M408 312 l-14 -8 v16 z M512 312 l14 -10 v20 z" /></g>
      <g text-anchor="middle"><rect x="4" y="50" width="90" height="52" rx="26" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /><text x="49" y="83">Start</text><rect x="410" y="288" width="100" height="48" rx="24" :fill="s.a >= 0 ? '#fed7aa' : '#fff'" :stroke="col(s.a >= 0)" stroke-width="4" /><text x="460" y="319">End</text></g>
      <g v-for="(q, i) in qs" :key="q.say" text-anchor="middle"><path :d="`M${q.x - 100} 76 L${q.x} 8 L${q.x + 100} 76 L${q.x} 144 Z`" :fill="s.q >= i ? '#fed7aa' : '#eef2ff'" :stroke="s.q >= i ? '#c2410c' : '#3730a3'" :stroke-width="s.a < 0 && s.q === i ? 6 : 3" stroke-linejoin="round" /><text v-for="(w, k) in q.t" :key="w" :x="q.x" :y="72 + 23 * k">{{ w }}</text><text :x="i === 2 ? 822 : q.x + 118" y="64">Yes</text><text :x="q.x + 24" y="166">No</text></g>
      <g v-for="(a, i) in acts" :key="a.t" text-anchor="middle"><rect :x="[120, 360, 608, 768][i]" y="184" :width="[200, 200, 148, 156][i]" height="52" :fill="s.a === i ? '#fed7aa' : '#fff'" :stroke="col(s.a === i)" :stroke-width="wid(s.a === i)" /><text v-if="i < 2" :x="a.x" y="217">{{ a.t }}</text><template v-else><text :x="[0, 0, 682, 846][i]" y="206" style="font-size: 18px">{{ ['', '', 'Go to a', 'Buy a new'][i] }}</text><text :x="[0, 0, 682, 846][i]" y="228" style="font-size: 18px">{{ ['', '', 'repair shop', 'cable'][i] }}</text></template></g>
    </svg>
  </div>
</template>

<style scoped>
.pf { display: flex; flex-direction: column; gap: 14px; }
.pf-ctl { display: flex; gap: 10px; align-items: center; }
.pf-ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.pf-ctl button { font-size: 20px; }
.pf-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.pf-ctl button:disabled { opacity: 0.45; cursor: default; }
.pf p { margin: 0 0 0 12px !important; font-size: 22px; font-weight: 700; }
.pf svg { display: block; width: 100%; height: 335px; }
.pf text { font-size: 20px; font-weight: 700; fill: #0f172a; }
</style>
