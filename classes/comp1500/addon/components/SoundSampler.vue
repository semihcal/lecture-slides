<script setup lang="ts">
// Sample one sound wave: choose how many samples and how many bits for each.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const rates = [8, 16, 64]
const depths = [2, 3, 8]
const s = useSyncedState('sound-sampler', { r: 0, d: 0 })
const wave = (t: number) => 0.72 * Math.sin(t * 4 * Math.PI) + 0.26 * Math.sin(t * 10 * Math.PI) // stays inside -1..1
const X = (t: number) => 10 + t * 850
const Y = (v: number) => 105 - v * 95
const n = computed(() => rates[s.r])
const bits = computed(() => depths[s.d])
const smooth = Array.from({ length: 401 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 400).toFixed(1)} ${Y(wave(i / 400)).toFixed(1)}`).join(' ')
const bars = computed(() => Array.from({ length: n.value }, (_, i) => {
  const top = 2 ** bits.value - 1
  const v = (Math.round(((wave((i + 0.5) / n.value) + 1) / 2) * top) / top) * 2 - 1
  return { x: X(i / n.value), y: Y(v) }
}))
</script>

<template>
  <div class="ss" @keydown.stop>
    <svg viewBox="0 0 870 212" role="img" :aria-label="`A sound wave measured ${n} times with ${bits} bits each`">
      <rect v-for="(b, i) in bars" :key="i" :x="b.x" :y="b.y" :width="850 / n" :height="202 - b.y" fill="#c7d2fe" stroke="#3730a3" :stroke-width="n > 32 ? 1 : 2" />
      <path :d="smooth" fill="none" stroke="#c2410c" stroke-width="4" />
    </svg>
    <div class="ss-key"><span class="ss-real">Orange line: the real sound</span><span class="ss-kept">Blue bars: the stored samples</span></div>
    <div class="ss-ctl">
      <b>Sampling rate</b><button v-for="(x, k) in rates" :key="`r${x}`" type="button" :class="{ on: s.r === k }" :aria-pressed="s.r === k" @click="s.r = k">{{ x }} samples</button>
    </div>
    <div class="ss-ctl">
      <b>Bit depth</b><button v-for="(x, k) in depths" :key="`d${x}`" type="button" :class="{ on: s.d === k }" :aria-pressed="s.d === k" @click="s.d = k">{{ x }} bits</button>
    </div>
    <p class="ss-msg" aria-live="polite">{{ n }} samples × {{ bits }} bits = <b>{{ n * bits }} bits</b>. Each sample can have {{ 2 ** bits }} different heights.</p>
  </div>
</template>

<style scoped>
.ss { display: flex; flex-direction: column; gap: 8px; }
.ss svg { width: 100%; border: 2px solid #cbd5e1; border-radius: 12px; background: #fff; }
.ss-key { display: flex; gap: 32px; font-size: 19px; font-weight: 600; }
.ss-key .ss-real { color: var(--c-accent-2, #c2410c); }
.ss-key .ss-kept { color: var(--c-accent, #3730a3); }
.ss-ctl { display: flex; align-items: center; gap: 10px; font-size: 21px; }
.ss-ctl b { width: 160px; }
.ss button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.ss button.on { background: var(--c-accent, #3730a3); color: #fff; }
.ss-msg { margin: 0 !important; font-size: 22px; }
</style>
