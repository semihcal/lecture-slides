<script setup lang="ts">
// Does this loop halt? mode "minus2": subtract 2 until n is 0. mode "collatz": halve or 3n + 1 until n is 1.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ mode: 'minus2' | 'collatz'; starts: number[] }>()
const s = useSyncedState(`loop-${props.mode}`, { i: 0, k: 0 })
const CODE = { minus2: ['while n != 0:', '    n = n - 2'], collatz: ['while n != 1:', '    if n is even:', '        n = n / 2', '    else:', '        n = 3 * n + 1'] }
const goal = props.mode === 'minus2' ? 0 : 1
const run = computed(() => {
  const L = [props.starts[s.i]]
  while (L.length <= s.k && L[L.length - 1] !== goal) { const n = L[L.length - 1]; L.push(props.mode === 'minus2' ? n - 2 : n % 2 ? 3 * n + 1 : n / 2) }
  return L
})
const n = computed(() => run.value[run.value.length - 1])
const end = computed(() => n.value === goal)
const steps = computed(() => run.value.length - 1)
const show = computed(() => run.value.slice(-12))
const go = (k: number) => { s.k = steps.value + k }
const pick = (i: number) => { s.i = i; s.k = 0 }
const say = computed(() => {
  if (end.value) return `It HALTS after ${steps.value} steps.${props.mode === 'collatz' && steps.value > 12 ? ` The largest number was ${Math.max(...run.value)}!` : ''}`
  if (!s.k) return 'What do you think: will it halt, or run forever?'
  if (n.value === -1) return 'From 1 to −1: it jumped over 0! Will it ever stop now?'
  return `${steps.value} ${steps.value === 1 ? 'step' : 'steps'}, and still running. n is ${String(n.value).replace('-', '−')}.`
})
</script>

<template>
  <div class="lpl" @keydown.stop>
    <div class="ctl"><span class="in">Start with n =</span><button v-for="(x, i) in starts" :key="x" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="pick(i)">{{ x }}</button></div>
    <div class="lpl-b"><div class="cd"><div v-for="(l, i) in CODE[mode]" :key="i">{{ l }}</div></div>
      <div class="sq"><span v-if="run.length > 12">…</span><b v-for="(x, j) in show" :key="run.length - show.length + j" :class="{ now: j === show.length - 1 }">{{ String(x).replace('-', '−') }}</b></div></div>
    <div class="ctl"><button type="button" class="go" :disabled="end" @click="go(1)">Next step</button><button type="button" class="go" :disabled="end" @click="go(10)">10 more steps</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.lpl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.lpl .in { font-size: 21px; font-weight: 600; }
.lpl-b { display: grid; grid-template-columns: 340px 1fr; gap: 22px; }
.cd { min-height: 178px; padding: 12px 18px; font: 600 21px/1.5 var(--slidev-font-mono, monospace); white-space: pre; border: 2px solid #94a3b8; border-radius: 10px; background: #fff; color: #0f172a; }
.sq { display: flex; flex-wrap: wrap; gap: 8px; align-content: flex-start; } .sq span { align-self: center; font-size: 24px; }
.sq b { min-width: 72px; height: 48px; padding: 0 8px; font-size: 22px; line-height: 44px; text-align: center; border: 2px solid var(--c-accent, #3730a3); border-radius: 9px; background: #e0e7ff; color: #0f172a; } .sq .now { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
</style>
