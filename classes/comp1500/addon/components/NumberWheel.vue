<script setup lang="ts">
// The eight 3-bit patterns on a circle, read with one of three rules for
// negative numbers. "Add 1" moves to the next pattern.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ mode: 'sign' | 'ones' | 'twos' }>()
const values = { sign: ['0', '1', '2', '3', '–0', '–1', '–2', '–3'], ones: ['0', '1', '2', '3', '–3', '–2', '–1', '–0'], twos: ['0', '1', '2', '3', '–4', '–3', '–2', '–1'] }[props.mode]
const s = useSyncedState(`number-wheel-${props.mode}`, { k: 0, from: -1 })
const num = (i: number) => Number(values[i].replace('–', '-')) + 0
const bin = (i: number) => i.toString(2).padStart(3, '0')
const xy = (i: number, r: number) => ({ x: 210 + r * Math.cos((i * Math.PI) / 4), y: 180 - r * Math.sin((i * Math.PI) / 4) })
const msg = computed(() => {
  if (s.from < 0) return { ok: true, t: 'Press “Add 1” and watch the values.' }
  const a = values[s.from], b = values[s.k]
  if (s.from === 3) return { ok: false, t: `3 + 1 gives ${b}: 4 does not fit in 3 bits.` }
  return num(s.k) === num(s.from) + 1 ? { ok: true, t: `${a} + 1 = ${b}. Correct!` } : { ok: false, t: `${a} + 1 gives ${b}. Wrong!` }
})
function add() {
  s.from = s.k
  s.k = (s.k + 1) % 8
}
</script>

<template>
  <div class="wh" @keydown.stop>
    <svg viewBox="0 0 420 360" role="img" :aria-label="`Circle of patterns: ${values.map((v, i) => `${bin(i)} is ${v}`).join(', ')}`">
      <circle cx="210" cy="180" r="112" fill="none" stroke="#94a3b8" stroke-width="3" />
      <g v-for="(v, i) in values" :key="i" text-anchor="middle">
        <circle :cx="xy(i, 112).x" :cy="xy(i, 112).y" :r="s.k === i ? 11 : 6" :fill="s.k === i ? '#c2410c' : '#3730a3'" />
        <text :x="xy(i, 76).x" :y="xy(i, 76).y + 7" style="font-size: 21px; font-family: var(--slidev-font-mono, monospace); fill: #0f172a" :font-weight="s.k === i ? 700 : 400">{{ bin(i) }}</text>
        <rect :x="xy(i, 155).x - 29" :y="xy(i, 155).y - 19" width="58" height="38" rx="8" :fill="s.k === i ? '#c2410c' : v.startsWith('–') ? '#fff7ed' : '#eef2ff'" :stroke="v.startsWith('–') ? '#c2410c' : '#3730a3'" stroke-width="2.5" />
        <text :x="xy(i, 155).x" :y="xy(i, 155).y + 8" style="font-size: 23px; font-weight: 700" :style="{ fill: s.k === i ? '#fff' : '#0f172a' }">{{ v }}</text>
      </g>
    </svg>
    <div class="wh-ctl"><button type="button" @click="add">Add 1</button><button type="button" @click="s.k = 0; s.from = -1">Back to 0</button></div>
    <p aria-live="polite" :class="{ bad: !msg.ok }">{{ msg.t }}</p>
  </div>
</template>

<style scoped>
.wh { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.wh svg { width: 390px; }
.wh-ctl { display: flex; gap: 10px; }
.wh button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.wh p { margin: 0 !important; font-size: 21px; font-weight: 600; white-space: nowrap; }
.wh .bad { color: #b91c1c; }
</style>
