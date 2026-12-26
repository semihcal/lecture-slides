<script setup lang="ts">
// Climb the memory units from KB to YB. Exact sizes are powers of two.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const units = [
  { u: 'KB', n: 'kilobyte', about: 'a thousand', like: 'about half a page of plain text' },
  { u: 'MB', n: 'megabyte', about: 'a million', like: 'one small photo' },
  { u: 'GB', n: 'gigabyte', about: 'a billion', like: 'about a thousand small photos' },
  { u: 'TB', n: 'terabyte', about: 'a trillion', like: 'about a million small photos' },
  { u: 'PB', n: 'petabyte', about: 'a thousand trillion', like: 'about a billion small photos' },
  { u: 'EB', n: 'exabyte', about: 'a million trillion', like: 'about a trillion small photos' },
  { u: 'ZB', n: 'zettabyte', about: 'a billion trillion', like: 'more than 100,000 small photos for every person on Earth' },
  { u: 'YB', n: 'yottabyte', about: 'a trillion trillion', like: 'more than 100 million small photos for every person on Earth' },
]
const s = useSyncedState('memoryunits', { i: 0 })
const x = computed(() => units[s.i])
const exact = computed(() => (2n ** BigInt(10 * (s.i + 1))).toLocaleString('en-US'))
</script>

<template>
  <div class="mu" @keydown.stop>
    <div class="mu-steps" role="group" aria-label="Units, smallest first">
      <button v-for="(k, i) in units" :key="k.u" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" :style="{ height: `${46 + i * 11}px` }" @click="s.i = i">{{ k.u }}</button>
    </div>
    <div class="mu-panel" aria-live="polite">
      <p class="mu-name"><b>1 {{ x.u }}</b> = 1 {{ x.n }} = 2<sup>{{ 10 * (s.i + 1) }}</sup> bytes</p>
      <p>Exactly <b class="num">{{ exact }}</b> bytes</p>
      <p>Close to 10<sup>{{ 3 * (s.i + 1) }}</sup>, {{ x.about }}</p>
      <p><b>Picture it:</b> {{ x.like }}</p>
    </div>
    <div class="mu-ctl">
      <button type="button" :disabled="s.i === 0" @click="s.i--">← ÷ 1,024</button>
      <button type="button" :disabled="s.i === units.length - 1" @click="s.i++">× 1,024 →</button>
    </div>
  </div>
</template>

<style scoped>
.mu { display: flex; flex-direction: column; gap: 14px; }
.mu button { font: inherit; font-weight: 700; cursor: pointer; }
.mu-steps { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; align-items: end; }
.mu-steps button { font-size: 22px; border: 3px solid var(--c-accent, #3730a3); border-radius: 10px; background: var(--c-accent-soft, #eef2ff); color: var(--c-accent, #3730a3); }
.mu-steps button.on { background: var(--c-accent, #3730a3); color: #fff; }
.mu-panel { padding: 10px 24px; border: 2px solid #cbd5e1; border-radius: 16px; background: #fff; }
.mu-panel p { margin: 4px 0 !important; font-size: 22px; }
.mu-panel .mu-name { font-size: 26px; }
.mu-name b { color: var(--c-accent, #3730a3); }
.mu-panel sup { font-size: 0.75em; }
.num { color: var(--c-accent-2, #c2410c); }
.mu-ctl { display: flex; gap: 12px; }
.mu-ctl button { font-size: 20px; padding: 4px 18px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); }
.mu-ctl button:disabled { border: 2px dashed #94a3b8; background: #f1f5f9; color: #64748b; cursor: default; }
</style>
