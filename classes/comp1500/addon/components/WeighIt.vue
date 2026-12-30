<script setup lang="ts">
// Weigh the arguments in the Napster case: the answer depends on which arguments you count.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('weigh-it', { a: [] as number[] })
const A = ['More listeners than publishers', 'Free publicity, like radio', 'Many buy the album later', 'Sales fell in the long term', 'Less profit, less new music', 'It encourages breaking the law']
const n = (r: number) => s.a.filter(i => (i > 2 ? 1 : 0) === r).length
const tip = computed(() => (n(1) - n(0)) * 6)
const tog = (i: number) => { s.a = s.a.includes(i) ? s.a.filter(x => x !== i) : [...s.a, i] }
const say = computed(() => !s.a.length ? 'Which arguments do you count? Click them.' : tip.value < 0 ? `${n(0)} against ${n(1)}: copying looks OK. Did you leave something out?` : tip.value > 0 ? `${n(1)} against ${n(0)}: copying looks wrong. Did you leave something out?` : 'The scale is level. Same lens, no clear answer!')
</script>

<template>
  <div class="wgh" @keydown.stop>
    <div class="wgh-g"><div v-for="r in 2" :key="r" :class="'c' + r"><b>{{ r === 1 ? 'Copying is OK' : 'Copying is not OK' }}</b><button v-for="i in 3" :key="i" type="button" :class="{ sel: s.a.includes((r - 1) * 3 + i - 1) }" :aria-pressed="s.a.includes((r - 1) * 3 + i - 1)" @click="tog((r - 1) * 3 + i - 1)">{{ s.a.includes((r - 1) * 3 + i - 1) ? '✓ ' : '' }}{{ A[(r - 1) * 3 + i - 1] }}</button></div></div>
    <svg viewBox="0 0 860 124" role="img" :aria-label="`Scale: ${n(0)} arguments for OK, ${n(1)} for not OK`" text-anchor="middle" fill="#0f172a">
      <path d="M430 62 L398 120 H462 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3" />
      <g :transform="`rotate(${tip * 0.3} 430 62)`"><path d="M170 62 H690" stroke="#0f172a" stroke-width="7" stroke-linecap="round" /><circle cx="170" cy="62" r="30" fill="#e0e7ff" stroke="#3730a3" stroke-width="4" /><text x="170" y="72" style="font-size: 28px; font-weight: 700">{{ n(0) }}</text><circle cx="690" cy="62" r="30" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /><text x="690" y="72" style="font-size: 28px; font-weight: 700">{{ n(1) }}</text></g>
    </svg>
    <div class="ctl"><button type="button" :disabled="!s.a.length" @click="s.a = []">Start again</button></div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.wgh { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.wgh { gap: 8px; } .wgh svg { display: block; width: 100%; height: 112px; }
.wgh-g { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; } .wgh-g > div { display: flex; flex-direction: column; gap: 6px; } .wgh-g b { font-size: 22px; }
.wgh-g button { padding: 4px 14px; font: inherit; font-size: 21px; line-height: 1.4; text-align: left; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: #0f172a; cursor: pointer; } .wgh-g .c2 button { border-color: var(--c-accent-2, #c2410c); }
.wgh-g .c1 .sel { background: #e0e7ff; } .wgh-g .c2 .sel { background: #fed7aa; }
</style>
