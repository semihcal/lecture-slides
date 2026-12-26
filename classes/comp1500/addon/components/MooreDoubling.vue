<script setup lang="ts">
// Real chips compared with "doubles every two years", starting in 1971.
// Transistor counts: Wikipedia, "Transistor count" (read 2026-12-25).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const chips = [
  { y: 1971, n: 'Intel 4004', c: 2250, t: '2,250' },
  { y: 1978, n: 'Intel 8086', c: 29000, t: '29,000' },
  { y: 1989, n: 'Intel 80486', c: 1180235, t: 'about 1.2 million' },
  { y: 1999, n: 'Pentium III', c: 9.5e6, t: '9.5 million' },
  { y: 2006, n: 'Core 2 Duo', c: 291e6, t: '291 million' },
  { y: 2020, n: 'Apple M1', c: 16e9, t: '16 billion' },
]
const s = useSyncedState('mooredoubling', { i: 0 })
const x = computed(() => chips[s.i])
const law = computed(() => (x.value.y - 1971) / 2)
const real = computed(() => Math.log2(x.value.c / 2250))
const width = (d: number) => `${(d / 24.5) * 100}%`
function words(v: number) {
  if (v >= 1e9)
    return `about ${Math.round(v / 1e9)} billion`
  if (v >= 1e6)
    return `about ${v < 1e7 ? (v / 1e6).toFixed(1) : Math.round(v / 1e6)} million`
  return v === 2250 ? '2,250' : `about ${(Math.round(v / 1000) * 1000).toLocaleString('en-US')}`
}
const say = computed(() => {
  if (s.i === 0)
    return 'We start here: 2,250 tiny switches on one chip. Click a later year.'
  const d = real.value - law.value
  if (d > -0.5)
    return `In ${x.value.y - 1971} years the number doubled about ${Math.round(real.value)} times. The prediction was right on track.`
  return `In ${x.value.y - 1971} years the number doubled about ${Math.round(real.value)} times, a little behind the prediction, but still an enormous change.`
})
</script>

<template>
  <div class="md" @keydown.stop>
    <div class="md-years" role="group" aria-label="Chips by year">
      <button v-for="(c, i) in chips" :key="c.y" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="s.i = i"><b>{{ c.y }}</b>{{ c.n }}</button>
    </div>
    <div class="md-panel">
      <div class="md-row"><span class="nm">Real chip</span><b>{{ x.t }} transistors</b></div>
      <div class="bar"><i class="real" :style="{ width: width(real) }" /><span>{{ real.toFixed(1) }} doublings</span></div>
      <div class="md-row"><span class="nm">Moore’s Law</span><b>{{ words(2250 * 2 ** law) }}</b></div>
      <div class="bar"><i class="law" :style="{ width: width(law) }" /><span>{{ law.toFixed(1) }} doublings</span></div>
    </div>
    <p class="md-msg" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.md { display: flex; flex-direction: column; gap: 16px; }
.md-years { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; }
.md-years button { display: flex; flex-direction: column; align-items: center; font: inherit; font-size: 18px; line-height: 1.25; padding: 6px 2px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; color: var(--c-ink, #0f172a); cursor: pointer; }
.md-years b { font-size: 23px; }
.md-years .on { background: var(--c-accent, #3730a3); color: #fff; }
.md-panel { padding: 12px 24px 16px; border: 2px solid #cbd5e1; border-radius: 16px; background: #fff; }
.md-row { display: flex; gap: 14px; font-size: 23px; margin-top: 6px; }
.nm { width: 150px; color: var(--c-muted, #475569); }
.bar { display: flex; align-items: center; gap: 10px; height: 32px; padding-right: 150px; }
.bar i { display: block; flex: none; height: 24px; min-width: 4px; border-radius: 4px; background: var(--c-accent, #3730a3); }
.bar i.law { background: repeating-linear-gradient(45deg, #c2410c 0 8px, #fdba74 8px 14px); }
.bar span { flex: none; font-size: 19px; }
.md-msg { margin: 0 !important; min-height: 62px; font-size: 22px; }
</style>
