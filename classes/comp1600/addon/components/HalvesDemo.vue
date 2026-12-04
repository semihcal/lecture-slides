<script setup lang="ts">
// The 20 samples from the StdAudio example as bars, and the "switched"
// array that holds the second half followed by the first half. A button
// copies one half at a time, the way the two loops in the code do.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const SAMPLES = [-0.9, -0.7, -0.6, -0.4, -0.2, -0.1, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.6, 0.5, 0.4, 0.3, 0.2, 0, -0.2, -0.4]
const HALF = SAMPLES.length / 2
const s = useSyncedState('halvesdemo', { step: 0 })

// step 0: switched is all 0.0; step 1: first loop done; step 2: both done.
const switched = computed(() => SAMPLES.map((_, j) => {
  if (s.step >= 1 && j >= HALF)
    return SAMPLES[j - HALF]
  if (s.step >= 2 && j < HALF)
    return SAMPLES[j + HALF]
  return 0
}))
const filled = (j: number) => (s.step >= 1 && j >= HALF) || (s.step >= 2 && j < HALF)
const msg = computed(() => [
  'switched starts as 20 zeros: a new double array.',
  'First loop: samples[0..9] (first half) copied to switched[10..19].',
  'Second loop: samples[10..19] (second half) copied to switched[0..9].',
][s.step])
const fmt = (v: number) => (v === 0 ? '0' : v.toFixed(1).replace('0.', '.'))
</script>

<template>
  <div class="hv" @keydown.stop>
    <div class="hv-lab">
      samples
    </div>
    <div class="hv-bars" role="img" aria-label="The 20 original samples as bars">
      <div v-for="(v, j) in SAMPLES" :key="j" class="hv-col" :class="{ a: j < HALF, b: j >= HALF }">
        <div class="hv-up">
          <div v-if="v > 0" class="hv-bar" :style="{ height: `${v * 52}px` }" />
        </div>
        <div class="hv-dn">
          <div v-if="v < 0" class="hv-bar" :style="{ height: `${-v * 52}px` }" />
        </div>
        <span class="hv-v">{{ fmt(v) }}</span>
      </div>
    </div>
    <div class="hv-lab">
      switched
    </div>
    <div class="hv-bars" role="img" aria-label="The switched array as bars">
      <div v-for="(v, j) in switched" :key="j" class="hv-col" :class="{ a: filled(j) && j >= HALF, b: filled(j) && j < HALF, empty: !filled(j) }">
        <div class="hv-up">
          <div v-if="v > 0" class="hv-bar" :style="{ height: `${v * 52}px` }" />
        </div>
        <div class="hv-dn">
          <div v-if="v < 0" class="hv-bar" :style="{ height: `${-v * 52}px` }" />
        </div>
        <span class="hv-v">{{ filled(j) ? fmt(v) : '0' }}</span>
      </div>
    </div>
    <div class="hv-bar2">
      <button type="button" :disabled="s.step >= 2" @click="s.step++">
        Run next loop
      </button>
      <button type="button" class="r" @click="s.step = 0">
        Reset
      </button>
      <span aria-live="polite">{{ msg }}</span>
    </div>
  </div>
</template>

<style scoped>
.hv { display: flex; flex-direction: column; gap: 4px; }
.hv-lab { font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; color: var(--c-muted, #475569); }
.hv-bars { display: grid; grid-template-columns: repeat(20, 1fr); gap: 3px; }
.hv-col { display: flex; flex-direction: column; align-items: stretch; }
.hv-up, .hv-dn { height: 52px; display: flex; }
.hv-up { align-items: flex-end; border-bottom: 1px solid #94a3b8; }
.hv-dn { align-items: flex-start; }
.hv-bar { width: 100%; border-radius: 2px; }
.hv-col.a .hv-bar { background: var(--c-accent, #3730a3); }
.hv-col.b .hv-bar { background: var(--c-accent-2, #c2410c); }
.hv-v { font-family: var(--slidev-font-mono, monospace); font-size: 18px; text-align: center; color: var(--c-muted, #475569); letter-spacing: -0.04em; }
.hv-col.empty .hv-v { color: #cbd5e1; }
.hv-bar2 { display: flex; align-items: center; gap: 10px; margin-top: 6px; font-size: 19px; }
.hv-bar2 button { font: inherit; font-size: 18px; padding: 3px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.hv-bar2 button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.hv-bar2 button:disabled { opacity: 0.4; cursor: default; }
</style>
