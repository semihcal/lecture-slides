<script setup lang="ts">
// Packet switching: three packets, two roads, and what happens when a link breaks.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const X: Record<string, [number, number]> = { Maya: [58, 110], R1: [196, 110], R2: [340, 40], R3: [340, 180], R4: [528, 40], R5: [528, 180], R6: [672, 110], Leo: [810, 110] }
const L = ['Maya-R1', 'R1-R2', 'R1-R3', 'R2-R4', 'R2-R5', 'R3-R5', 'R4-R6', 'R5-R6', 'R6-Leo']
const UP = ['Maya', 'R1', 'R2', 'R4', 'R6', 'Leo'], LOW = ['Maya', 'R1', 'R3', 'R5', 'R6', 'Leo']
const START = { p: [] as string[], got: [] as number[], say: 'The photo is now three packets, each with a number and an address.' }
const M = [
  { t: 'All links work', cut: '', f: [START,
    { p: UP, got: [1], say: 'Packet 1: each router looks at the address and chooses the next step.' },
    { p: LOW.slice(0, 4), got: [1], say: 'Packet 2: the upper way is busy, so R1 sends it the lower way. It is still traveling.' },
    { p: UP, got: [1, 3], say: 'Packet 3 takes the upper way and arrives before packet 2!' },
    { p: LOW, got: [1, 3, 2], say: 'Packet 2 arrives too. The numbers tell Leo’s phone the right order: 1, 2, 3.' }] },
  { t: 'Link R2–R4 is broken', cut: 'R2-R4', f: [START,
    { p: ['Maya', 'R1', 'R2', 'R5', 'R6', 'Leo'], got: [1], say: 'Packet 1: R2 cannot reach R4, so it sends the packet to R5.' },
    { p: LOW, got: [1, 2], say: 'The routers tell each other about the problem. R1 now uses the lower way.' },
    { p: LOW, got: [1, 2, 3], say: 'All packets arrive. The network found another way by itself.' }] },
]
const s = useSyncedState('route-lab', { m: 0, k: 0 })
const F = computed(() => M[s.m].f)
const c = computed(() => F.value[s.k])
const used = (l: string) => { const [a, b] = l.split('-'); const i = c.value.p.indexOf(a); return i >= 0 && c.value.p[i + 1] === b }
</script>

<template>
  <div class="rtl" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.t" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.k = 0">{{ m.t }}</button><button type="button" class="go" :disabled="s.k >= F.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <svg viewBox="0 0 868 220" role="img" :aria-label="`Six routers between Maya and Leo. Path now: ${c.p.join(', ') || 'none'}.`">
      <g v-for="l in L" :key="l"><path :d="`M${X[l.split('-')[0]].join(' ')} L${X[l.split('-')[1]].join(' ')}`" :stroke="used(l) ? '#c2410c' : '#94a3b8'" :stroke-width="used(l) ? 9 : 4" :stroke-dasharray="M[s.m].cut === l ? '4 14' : '0'" /></g>
      <text v-if="M[s.m].cut" x="434" y="50" text-anchor="middle" class="cut">✗ broken</text>
      <g v-for="(q, n) in X" :key="n"><rect v-if="n[0] !== 'R'" :x="q[0] - 52" :y="q[1] - 27" width="104" height="54" rx="10" fill="#fff" stroke="#0f172a" stroke-width="4" /><circle v-else :cx="q[0]" :cy="q[1]" r="28" :fill="c.p.includes(n) ? '#fed7aa' : '#c7d2fe'" stroke="#3730a3" stroke-width="4" /><text :x="q[0]" :y="q[1] + 8" text-anchor="middle">{{ n }}</text></g>
    </svg>
    <div class="got"><span>Leo has:</span><b v-for="g in c.got" :key="g">packet {{ g }}</b><i v-if="!c.got.length">nothing yet</i></div>
    <p class="say" aria-live="polite">{{ c.say }}</p>
  </div>
</template>

<style scoped>
.rtl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.rtl { gap: 9px; }
.rtl svg { display: block; width: 100%; height: 220px; }
.rtl text { font-size: 22px; font-weight: 700; fill: #0f172a; } .rtl .cut { font-size: 20px; fill: #c2410c; }
.got { display: flex; align-items: center; gap: 12px; height: 38px; font-size: 21px; }
.got b { padding: 2px 14px; border: 3px solid var(--c-accent, #3730a3); border-radius: 8px; background: #eef2ff; }
</style>
