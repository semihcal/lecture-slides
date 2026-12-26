<script setup lang="ts">
// The same temperature on an analog thermometer and on a digital one that
// can only show fixed steps.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const steps = [{ v: 1, t: '1°', d: 0 }, { v: 0.1, t: '0.1°', d: 1 }, { v: 0.01, t: '0.01°', d: 2 }]
const s = useSyncedState('digitizer', { m: 98612, k: 1 }) // thousandths of a degree
const st = computed(() => steps[s.k])
const real = computed(() => s.m / 1000)
const shown = computed(() => (Math.round(real.value / st.value.v) * st.value.v).toFixed(st.value.d))
const y = computed(() => 206 - ((real.value - 97) / 4) * 180)
function nudge(d: number) {
  s.m = Math.min(101000, Math.max(97000, s.m + d))
}
</script>

<template>
  <div class="dg" @keydown.stop>
    <div class="dg-two">
      <div class="dg-card an">
        <svg viewBox="0 0 110 250" role="img" :aria-label="`Analog thermometer at about ${real.toFixed(3)} degrees`">
          <rect x="36" y="10" width="26" height="206" rx="13" fill="#fff" stroke="#c2410c" stroke-width="4" />
          <rect x="43" :y="y" width="12" :height="222 - y" fill="#c2410c" />
          <circle cx="49" cy="225" r="21" fill="#c2410c" />
          <g stroke="#0f172a" stroke-width="2"><path v-for="k in 5" :key="k" :d="`M66 ${206 - (k - 1) * 45} H76`" /></g>
          <text v-for="k in 5" :key="`t${k}`" x="80" :y="212 - (k - 1) * 45" style="font-size: 17px; fill: #0f172a">{{ 96 + k }}</text>
        </svg>
        <div><b>Analog</b><p>The liquid can stop <b>anywhere</b>.</p><p class="big">{{ real.toFixed(3) }}…</p></div>
      </div>
      <div class="dg-card di">
        <div><b>Digital</b><p>The display moves in <b>steps</b>.</p><div class="lcd">{{ shown }} °F</div></div>
      </div>
    </div>
    <div class="dg-ctl">
      <span>Temperature</span>
      <button type="button" aria-label="Lower by 0.4 degrees" @click="nudge(-400)">− −</button>
      <button type="button" aria-label="Lower by 0.013 degrees" @click="nudge(-13)">−</button>
      <button type="button" aria-label="Raise by 0.013 degrees" @click="nudge(13)">+</button>
      <button type="button" aria-label="Raise by 0.4 degrees" @click="nudge(400)">+ +</button>
      <span class="gap">Digital step</span>
      <button v-for="(x, k) in steps" :key="x.t" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k">{{ x.t }}</button>
    </div>
    <p class="dg-msg" aria-live="polite">The real value is near {{ real.toFixed(3) }}. The digital display shows {{ shown }}, the closest step of {{ st.t }}.</p>
  </div>
</template>

<style scoped>
.dg { display: flex; flex-direction: column; gap: 14px; }
.dg-two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.dg-card { display: flex; align-items: center; gap: 20px; height: 270px; padding: 8px 24px; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 16px; background: #fff; }
.dg-card.di { border-color: var(--c-accent, #3730a3); justify-content: center; }
.dg-card svg { height: 250px; flex: none; }
.dg-card b { font-size: 24px; }
.dg-card p b { font-size: inherit; }
.dg-card p { margin: 4px 0 !important; font-size: 21px; }
.dg-card .big { font-size: 30px; font-weight: 700; }
.lcd { margin-top: 12px; padding: 14px 26px; font-family: var(--slidev-font-mono, monospace); font-size: 40px; font-weight: 700; text-align: center; border-radius: 12px; background: var(--c-accent, #3730a3); color: #fff; }
.dg-ctl { display: flex; align-items: center; gap: 8px; font-size: 20px; white-space: nowrap; }
.dg-ctl .gap { margin-left: 18px; }
.dg-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.dg-ctl button.on { background: var(--c-accent, #3730a3); color: #fff; }
.dg-msg { margin: 0 !important; font-size: 21px; }
</style>
