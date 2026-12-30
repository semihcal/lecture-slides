<script setup lang="ts">
// Modulation: click five bits and see them as loud/soft, high/low or shifted waves.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { t: 'Amplitude', say: 'Loud or soft: a high wave means 1, a low wave means 0. (Amplitude shift keying)' },
  { t: 'Frequency', say: 'High or low tone: a fast wave means 1, a slow wave means 0. (Frequency shift keying)' },
  { t: 'Phase', say: 'Where the wave starts: up first means 1, down first means 0. (Phase shift keying)' },
]
const s = useSyncedState('mod-lab', { m: 0, b: [1, 0, 1, 1, 0] })
const path = computed(() => {
  let d = ''
  for (let x = 0; x <= 860; x += 2) {
    const i = Math.min(4, Math.floor(x / 172)), one = s.b[i], u = (x - i * 172) / 172 * 2 * Math.PI
    const y = s.m === 0 ? (one ? 66 : 20) * Math.sin(3 * u) : s.m === 1 ? 56 * Math.sin((one ? 5 : 2) * u) : 56 * (one ? 1 : -1) * Math.sin(3 * u)
    d += `${x ? 'L' : 'M'}${x + 4} ${(76 - y).toFixed(1)} `
  }
  return d
})
</script>

<template>
  <div class="mdl" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.t" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i">{{ m.t }}</button><span>Click a bit to change it.</span></div>
    <div class="mdl-b"><button v-for="(b, i) in s.b" :key="i" type="button" :class="{ one: b }" :aria-label="`Bit ${i + 1} is ${b}`" @click="s.b = s.b.map((x, k) => (k === i ? 1 - x : x))">{{ b }}</button></div>
    <svg viewBox="0 0 868 152" role="img" :aria-label="`${M[s.m].t} wave for the bits ${s.b.join('')}.`"><path v-for="i in 4" :key="i" :d="`M${4 + i * 172} 0 V152`" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6" /><path d="M4 76 H864" stroke="#cbd5e1" stroke-width="2" /><path :d="path" fill="none" stroke="#3730a3" stroke-width="5" /></svg>
    <p class="say" aria-live="polite">{{ M[s.m].say }}</p>
  </div>
</template>

<style scoped>
.mdl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.mdl-b { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
.mdl-b button { padding: 3px; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 10px; background: #fff; color: #0f172a; font-family: var(--slidev-font-mono, monospace); font-size: 28px; font-weight: 700; cursor: pointer; }
.mdl-b .one { background: #fed7aa; }
.mdl svg { display: block; width: 100%; height: 152px; }
</style>
