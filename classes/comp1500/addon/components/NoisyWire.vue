<script setup lang="ts">
// Why two levels? The same disturbance on a wire with ten voltage levels
// and on one with two. A simple model on a 0 to 9 volt scale.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const noises = [{ t: 'No noise', v: 0 }, { t: 'A little', v: 0.3 }, { t: 'Some', v: 0.8 }, { t: 'A lot', v: 2.4 }]
const s = useSyncedState('noisy-wire', { k: 0 })
const wires = computed(() => {
  const d = noises[s.k].v
  return [
    { name: 'Ten levels', sent: 6, volts: 6 - d, got: Math.round(6 - d), marks: Array.from({ length: 10 }, (_, i) => ({ at: i, l: String(i) })) },
    { name: 'Two levels', sent: 1, volts: 9 - d, got: 9 - d > 4.5 ? 1 : 0, marks: [{ at: 0, l: '0' }, { at: 9, l: '1' }] },
  ]
})
const x = (v: number) => 30 + v * 58
</script>

<template>
  <div class="nw" @keydown.stop>
    <div class="nw-ctl"><span>Noise on the wire:</span><button v-for="(n, k) in noises" :key="n.t" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k">{{ n.t }}</button></div>
    <div v-for="w in wires" :key="w.name" class="nw-w">
      <b>{{ w.name }}</b>
      <svg viewBox="0 0 590 84" role="img" :aria-label="`${w.name}: the signal arrives at ${w.volts.toFixed(1)} volts`">
        <path d="M30 50 H552" stroke="#0f172a" stroke-width="3" />
        <g v-for="m in w.marks" :key="m.l"><path :d="`M${x(m.at)} 42 V58`" stroke="#0f172a" stroke-width="3" /><text :x="x(m.at)" y="79" text-anchor="middle" style="font-size: 20px; fill: #0f172a">{{ m.l }}</text></g>
        <path :d="`M${x(w.volts) - 11} 14 h22 l-11 24 z`" fill="#c2410c" />
      </svg>
      <p>Sent <b>{{ w.sent }}</b>, read <b>{{ w.got }}</b><br><span :class="w.sent === w.got ? 'good' : 'bad'">{{ w.sent === w.got ? 'Correct' : 'Wrong!' }}</span></p>
    </div>
    <p class="nw-msg" aria-live="polite">{{ wires[0].got === 6 ? 'Both messages arrive correctly.' : 'The same noise ruins the ten-level message, but not the two-level one.' }}</p>
  </div>
</template>

<style scoped>
.nw { display: flex; flex-direction: column; gap: 12px; }
.nw-ctl { display: flex; align-items: center; gap: 10px; font-size: 21px; }
.nw button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.nw button.on { background: var(--c-accent, #3730a3); color: #fff; }
.nw-w { display: grid; grid-template-columns: 110px 1fr 170px; align-items: center; gap: 14px; padding: 6px 16px; font-size: 21px; border: 2px solid #cbd5e1; border-radius: 14px; background: #fff; }
.nw-w p { margin: 0 !important; font-size: 21px; line-height: 1.4; }
.good { font-weight: 700; color: #166534; }
.bad { font-weight: 700; color: #b91c1c; }
.nw-msg { margin: 0 !important; font-size: 22px; font-weight: 600; }
</style>
