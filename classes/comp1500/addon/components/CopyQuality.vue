<script setup lang="ts">
// Copy of a copy: a photocopy loses a little each time (a simple model, 3%
// per copy); a digital copy has exactly the same bits.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('copyquality', { n: 0 })
const q = computed(() => 0.97 ** s.n)
const rows = ['00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100']
</script>

<template>
  <div class="cq" @keydown.stop>
    <div class="cq-two">
      <div class="cq-card an">
        <b>Analog: photocopy of a photocopy</b>
        <svg viewBox="0 0 160 160" role="img" :aria-label="`Smiley face, ${Math.round(q * 100)} percent of the original quality`" :style="{ opacity: 0.12 + 0.88 * q, filter: `blur(${(1 - q) * 5}px)` }">
          <circle cx="80" cy="80" r="66" fill="none" stroke="#0f172a" stroke-width="9" /><circle cx="56" cy="62" r="9" fill="#0f172a" /><circle cx="104" cy="62" r="9" fill="#0f172a" /><path d="M46 96 Q80 134 114 96" fill="none" stroke="#0f172a" stroke-width="9" stroke-linecap="round" />
        </svg>
        <span>Quality: <b>{{ Math.round(q * 100) }}%</b></span>
      </div>
      <div class="cq-card di">
        <b>Digital: copy of the file</b>
        <svg viewBox="0 0 160 160" role="img" aria-label="Smiley face made of 64 bits, identical to the original">
          <template v-for="(r, y) in rows" :key="y"><g v-for="(b, x) in r.split('')" :key="x"><rect :x="x * 20" :y="y * 20" width="20" height="20" :fill="b === '1' ? '#3730a3' : '#eef2ff'" stroke="#fff" /><text :x="x * 20 + 10" :y="y * 20 + 15" text-anchor="middle" :style="{ fontSize: '13px', fill: b === '1' ? '#fff' : '#475569' }">{{ b }}</text></g></template>
        </svg>
        <span>Quality: <b>100%</b>, the same 64 bits</span>
      </div>
    </div>
    <div class="cq-ctl">
      <button type="button" class="go" :disabled="s.n >= 100" @click="s.n = Math.min(100, s.n + 1)">Copy the copy</button>
      <button type="button" class="go" :disabled="s.n >= 100" @click="s.n = Math.min(100, s.n + 10)">10 more copies</button>
      <button type="button" class="go" :disabled="s.n >= 100" @click="s.n = 100">Go to 100</button>
      <button type="button" :disabled="s.n === 0" @click="s.n = 0">Start over</button>
      <span aria-live="polite">{{ s.n === 0 ? 'This is the original.' : `Copy number ${s.n}` }}</span>
    </div>
  </div>
</template>

<style scoped>
.cq { display: flex; flex-direction: column; gap: 16px; }
.cq-two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.cq-card { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px; font-size: 21px; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 16px; background: #fff; }
.cq-card.di { border-color: var(--c-accent, #3730a3); }
.cq-card svg { height: 200px; }
.cq-ctl { display: flex; align-items: center; gap: 10px; font-size: 21px; }
.cq-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.cq-ctl .go { background: var(--c-accent, #3730a3); color: #fff; }
.cq-ctl button:disabled { border: 2px dashed #94a3b8; background: #f1f5f9; color: #64748b; cursor: default; }
</style>
