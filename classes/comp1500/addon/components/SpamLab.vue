<script setup lang="ts">
// Two spam filters side by side: a hand-written rule and a filter that learned from examples (illustrative results).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { t: 'Get free money now!', spam: true, rule: true, why: 'Easy: both filters catch it.' },
  { t: 'Get fr3e m0ney now!', spam: true, rule: false, why: 'The rule looks for the exact words, so the trick works. The learning filter has seen many tricks like this.' },
  { t: 'Campus talk: how “free money” scams work', spam: false, rule: true, why: 'The rule blocks a good email! The learning filter also looks at the other words.' },
  { t: 'Lunch at noon?', spam: false, rule: false, why: 'Easy: both filters let it through.' },
]
const s = useSyncedState('spam-lab', { i: -1 })
const x = computed(() => M[s.i])
const out = computed(() => !x.value ? [] : [{ n: 'Rule: “free money” → spam', r: x.value.rule }, { n: 'Learned from examples', r: x.value.spam }])
</script>

<template>
  <div class="spl" @keydown.stop>
    <div class="spl-m"><button v-for="(m, i) in M" :key="i" type="button" :class="{ sel: s.i === i }" :aria-pressed="s.i === i" @click="s.i = i">{{ m.t }}</button></div>
    <div class="spl-o"><div v-for="(o, i) in (x ? out : [{ n: 'Rule: “free money” → spam', r: null }, { n: 'Learned from examples', r: null }])" :key="i" :class="{ bad: x && o.r !== x.spam }"><b>{{ o.n }}</b><span>{{ !x ? '…' : (o.r ? 'Spam' : 'Not spam') + (o.r === x.spam ? ' ✓ right' : ' ✗ wrong') }}</span></div></div>
    <p class="say" aria-live="polite">{{ x ? x.why : 'Click an email and compare the two filters.' }}</p>
  </div>
</template>

<style scoped>
.spl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.spl-m { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.spl-m button { padding: 9px 14px; font: inherit; font-size: 21px; line-height: 1.3; text-align: left; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: #0f172a; cursor: pointer; } .spl-m .sel { background: #e0e7ff; border-width: 3px; }
.spl-o { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .spl-o > div { display: flex; flex-direction: column; padding: 10px 16px; font-size: 22px; border: 2px solid #94a3b8; border-radius: 10px; background: #f1f5f9; color: #0f172a; } .spl-o .bad { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.spl .say { min-height: 76px; }
</style>
