<script setup lang="ts">
// Decimal to binary by dividing by 2 again and again, one row per click.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const numbers = [47, 10]
const s = useSyncedState('divide-by-two', { k: 0, n: 0 })
const rows = computed(() => {
  const out = []
  for (let v = numbers[s.k]; v > 0; v = Math.floor(v / 2)) out.push({ v, q: Math.floor(v / 2), r: v % 2 })
  return out
})
const shown = computed(() => rows.value.slice(0, s.n))
const bits = computed(() => shown.value.map(r => r.r).reverse().join(''))
const done = computed(() => s.n === rows.value.length)
</script>

<template>
  <div class="d2" @keydown.stop>
    <div class="d2-ctl"><span>Convert</span><button v-for="(x, k) in numbers" :key="x" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k; s.n = 0">{{ x }}</button><button type="button" class="go" :disabled="done" @click="s.n++">Next step</button><button type="button" :disabled="!s.n" @click="s.n = 0">Start again</button></div>
    <div class="d2-two">
      <div class="d2-rows">
        <p v-if="!s.n">Divide {{ numbers[s.k] }} by 2. What is left over?</p>
        <div v-for="r in shown" :key="r.v" class="d2-r"><span>{{ r.v }} ÷ 2 = {{ r.q }}</span><span>remainder <b>{{ r.r }}</b></span></div>
      </div>
      <div class="d2-out" aria-live="polite">
        <span>Remainders, read from <b>bottom to top</b>:</span>
        <div class="bits">{{ bits || '?' }}</div>
        <span v-if="done"><b>{{ numbers[s.k] }}</b> in decimal is <b>{{ bits }}</b> in binary</span>
        <span v-else>Stop when the result is 0</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.d2 { display: flex; flex-direction: column; gap: 16px; }
.d2-ctl { display: flex; align-items: center; gap: 10px; font-size: 22px; }
.d2 button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.d2 button.on { background: var(--c-accent, #3730a3); color: #fff; }
.d2 button:disabled { opacity: 0.45; cursor: default; }
.d2 .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.d2-two { display: grid; grid-template-columns: 1.1fr 1fr; gap: 24px; }
.d2-rows { min-height: 296px; }
.d2-rows p { margin: 0 !important; font-size: 23px; }
.d2-r { display: grid; grid-template-columns: 1fr 1fr; padding: 6px 14px; font-size: 25px; border-bottom: 1px solid #cbd5e1; }
.d2-r b { color: var(--c-accent-2, #c2410c); }
.d2-out { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 12px; text-align: center; font-size: 21px; border: 3px solid var(--c-accent, #3730a3); border-radius: 16px; background: #eef2ff; }
.bits { font-family: var(--slidev-font-mono, monospace); font-size: 48px; font-weight: 700; }
</style>
