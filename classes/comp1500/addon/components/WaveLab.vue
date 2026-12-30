<script setup lang="ts">
// Radio waves: frequency, wavelength and amplitude on 60 cm of space.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const W = [
  { t: 'Phone, 700 MHz', f: '700,000,000', cm: 43, say: 'Long waves reach far and pass through walls better.' },
  { t: 'Wi-Fi, 2.4 GHz', f: '2,400,000,000', cm: 12.5, say: 'One wave is a little shorter than your phone.' },
  { t: 'Wi-Fi, 5 GHz', f: '5,000,000,000', cm: 6, say: 'Short waves: often faster, but they do not reach as far.' },
]
const s = useSyncedState('wave-lab', { w: 1, strong: true })
const c = computed(() => W[s.w])
const amp = computed(() => (s.strong ? 62 : 24))
const path = computed(() => { let d = 'M0 80'; for (let x = 2; x <= 840; x += 2) d += ` L${x} ${(80 - amp.value * Math.sin(x / 14 / c.value.cm * 2 * Math.PI)).toFixed(1)}`; return d })
</script>

<template>
  <div class="wvl" @keydown.stop>
    <div class="ctl"><button v-for="(x, i) in W" :key="x.t" type="button" :class="{ on: s.w === i }" :aria-pressed="s.w === i" @click="s.w = i">{{ x.t }}</button><button type="button" class="go" @click="s.strong = !s.strong">{{ s.strong ? 'Make it weaker' : 'Make it stronger' }}</button></div>
    <svg viewBox="0 0 868 206" role="img" :aria-label="`A ${s.strong ? 'strong' : 'weak'} radio wave. One wave is ${c.cm} centimeters long.`">
      <path d="M0 80 H840" stroke="#94a3b8" stroke-width="2" /><path :d="path" fill="none" stroke="#3730a3" stroke-width="5" />
      <path :d="`M2 158 H${c.cm * 14 - 2} M2 150 V166 M${c.cm * 14 - 2} 150 V166`" stroke="#c2410c" stroke-width="5" fill="none" /><text x="0" y="194" class="o">wavelength: {{ c.cm }} cm</text>
      <text x="840" y="194" text-anchor="end">amplitude (height): {{ s.strong ? 'strong' : 'weak' }} signal</text>
    </svg>
    <div class="eq">wavelength = 300,000,000 m/s ÷ {{ c.f }} per second ≈ <b>{{ c.cm }} cm</b></div>
    <p class="say" aria-live="polite">{{ c.say }}</p>
  </div>
</template>

<style scoped>
.wvl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.wvl svg { display: block; width: 100%; height: 206px; }
.wvl text { font-size: 21px; font-weight: 700; fill: #0f172a; } .wvl .o { fill: #c2410c; }
.eq { font-size: 21px; }
</style>
