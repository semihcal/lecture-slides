<script setup lang="ts">
// Sound waves that can be seen and heard.
//   mode="freq": A440 and the same note at double the frequency (A880)
//   mode="amp":  A440 and the same note at half the amplitude
//   mode="real": a pure tone, with checkboxes that add overtones (2nd to
//                5th harmonics); the drawn wave is their sum
// Each wave has a Play button (1 second, Web Audio). Playing is local to
// the window that is clicked, so the projector and presenter windows do not
// both make sound; the settings themselves are synced.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ mode?: 'freq' | 'amp' | 'real' }>(), { mode: 'freq' })
const s = useSyncedState(`wavedemo-${props.mode}`, { h: [true, false, false, false, false] as boolean[] })

interface Wave { label: string, freq: number, amp: number, harm?: number[] }
const HARM_AMPS = [1, 0.5, 0.33, 0.25, 0.2]
const waves = computed<Wave[]>(() => {
  if (props.mode === 'freq')
    return [{ label: 'A440: 440 Hz', freq: 440, amp: 0.9 }, { label: 'Double the frequency: 880 Hz', freq: 880, amp: 0.9 }]
  if (props.mode === 'amp')
    return [{ label: 'A440 at full amplitude', freq: 440, amp: 0.9 }, { label: 'A440 at half the amplitude', freq: 440, amp: 0.45 }]
  return [{ label: s.h.filter(Boolean).length > 1 ? 'Pure tone plus overtones' : 'Pure tone: 220 Hz', freq: 220, amp: 0.9, harm: HARM_AMPS.map((a, k) => (s.h[k] ? a : 0)) }]
})

// Drawing: 5 ms of sound across the width (2.2 cycles of 440 Hz).
const W = 600
const H = 110
const MS = 5
function path(w: Wave) {
  const harm = w.harm ?? [1]
  const norm = harm.reduce((t, a) => t + Math.abs(a), 0) || 1
  let d = ''
  for (let x = 0; x <= W; x += 2) {
    const t = (x / W) * MS / 1000
    let v = 0
    harm.forEach((a, k) => { v += a * Math.sin(2 * Math.PI * w.freq * (k + 1) * t) })
    const y = H / 2 - (v / norm) * w.amp * (H / 2 - 6)
    d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)} `
  }
  return d
}

let ctx: AudioContext | null = null
function play(w: Wave) {
  ctx = ctx ?? new AudioContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.frequency.value = w.freq
  if (w.harm) {
    const real = new Float32Array(w.harm.length + 1)
    const imag = new Float32Array([0, ...w.harm])
    osc.setPeriodicWave(ctx.createPeriodicWave(real, imag))
  }
  const now = ctx.currentTime
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.25 * w.amp, now + 0.02)
  gain.gain.setValueAtTime(0.25 * w.amp, now + 0.95)
  gain.gain.linearRampToValueAtTime(0, now + 1)
  osc.connect(gain).connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 1.05)
}
</script>

<template>
  <div class="wd" @keydown.stop>
    <div v-for="(w, k) in waves" :key="k" class="wd-row">
      <div class="wd-head">
        <span class="wd-lab">{{ w.label }}</span>
        <button type="button" class="wd-play" :aria-label="`Play ${w.label}`" @click="play(w)">
          ▶ Play
        </button>
      </div>
      <svg :viewBox="`0 0 ${W} ${H}`" class="wd-svg" role="img" :aria-label="`${w.label}, drawn over ${MS} milliseconds`">
        <line x1="0" :y1="H / 2" :x2="W" :y2="H / 2" class="wd-axis" />
        <path :d="path(w)" class="wd-wave" :class="{ alt: k === 1 }" />
      </svg>
    </div>
    <div v-if="mode === 'real'" class="wd-harm" role="group" aria-label="Harmonics">
      <label v-for="(on, k) in s.h" :key="k">
        <input v-model="s.h[k]" type="checkbox" :disabled="k === 0">
        {{ k === 0 ? 'fundamental 220 Hz' : `+ ${220 * (k + 1)} Hz` }}
      </label>
    </div>
    <p class="wd-note">
      Drawing shows {{ MS }} milliseconds of sound. Play is 1 second, in this window only.
    </p>
  </div>
</template>

<style scoped>
.wd { display: flex; flex-direction: column; gap: 10px; }
.wd-row { display: flex; flex-direction: column; gap: 4px; }
.wd-head { display: flex; align-items: center; justify-content: space-between; }
.wd-lab { font-size: 20px; font-weight: 600; }
.wd-play { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.wd-svg { width: 100%; height: 110px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); }
.wd-axis { stroke: #cbd5e1; stroke-width: 1.5; }
.wd-wave { fill: none; stroke: var(--c-accent, #3730a3); stroke-width: 3; }
.wd-wave.alt { stroke: var(--c-accent-2, #c2410c); }
.wd-harm { display: flex; flex-wrap: wrap; gap: 16px; font-size: 18px; }
.wd-harm label { display: flex; align-items: center; gap: 6px; }
.wd-harm input { width: 18px; height: 18px; accent-color: var(--c-accent-2, #c2410c); }
.wd-note { margin: 0; font-size: 18px; color: var(--c-muted, #475569); }
</style>
