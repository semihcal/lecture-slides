<script setup lang="ts">
// mid(p1, p2) on the corners of the lecture's example call
// sierpinski(yertle, [-225, -250], [225, -250], [0, 225], 5). Shows the
// averages worked out and the tuple Python returns (week11-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type P = [number, number]
const PTS: Record<string, P> = { p1: [-225, -250], p2: [225, -250], p3: [0, 225] }
const PAIRS: [string, string][] = [['p1', 'p2'], ['p1', 'p3'], ['p2', 'p3']]
const s = useSyncedState('midexplorer', { pair: -1 })

const pyF = (v: number) => (Number.isInteger(v) ? `${v}.0` : String(v))
const res = computed(() => {
  if (s.pair < 0) return null
  const [a, b] = PAIRS[s.pair]
  const A = PTS[a]
  const B = PTS[b]
  const m: P = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]
  return { a, b, A, B, m }
})
const message = computed(() => {
  const r = res.value
  if (!r) return 'Pick two corners to find the point halfway between them.'
  const whole = r.m.find(v => Number.isInteger(v))
  return `The midpoint of ${r.a} and ${r.b} is (${pyF(r.m[0])}, ${pyF(r.m[1])}).` + (whole !== undefined ? ` Dividing with / always gives a float, so Python writes ${whole} as ${pyF(whole)}.` : ' It is a tuple of two floats.')
})
const sy = (y: number) => -y
</script>

<template>
  <div class="mx" @keydown.stop>
    <div class="mx-left">
      <div class="mx-btns" role="group" aria-label="Pair of points">
        <button v-for="(pr, i) in PAIRS" :key="i" type="button" :class="{ on: s.pair === i }" :aria-pressed="s.pair === i" @click="s.pair = i"><code>mid({{ pr[0] }}, {{ pr[1] }})</code></button>
      </div>
      <p class="mx-pts"><code>p1 = [-225, -250]</code><br><code>p2 = [225, -250]</code><br><code>p3 = [0, 225]</code></p>
      <div v-if="res" class="mx-work">
        <p>first value: <code>({{ res.A[0] }} + {{ res.B[0] }})/2 = {{ pyF(res.m[0]) }}</code></p>
        <p>second value: <code>({{ res.A[1] }} + {{ res.B[1] }})/2 = {{ pyF(res.m[1]) }}</code></p>
        <p class="mx-ret">returns <code>({{ pyF(res.m[0]) }}, {{ pyF(res.m[1]) }})</code></p>
      </div>
    </div>
    <svg viewBox="-260 -260 520 540" class="mx-svg" role="img" aria-label="The three corners and the chosen midpoint">
      <polygon points="-225,250 225,250 0,-225" fill="#eef2ff" stroke="#94a3b8" stroke-width="3" />
      <g style="font-size: 26px" fill="#475569">
        <circle cx="-225" cy="250" r="8" fill="#3730a3" /><text x="-225" y="245" dy="-14">p1</text>
        <circle cx="225" cy="250" r="8" fill="#3730a3" /><text x="190" y="245" dy="-14">p2</text>
        <circle cx="0" cy="-225" r="8" fill="#3730a3" /><text x="16" y="-225">p3</text>
      </g>
      <template v-if="res">
        <line :x1="res.A[0]" :y1="sy(res.A[1])" :x2="res.B[0]" :y2="sy(res.B[1])" stroke="var(--c-accent, #3730a3)" stroke-width="5" />
        <circle :cx="res.m[0]" :cy="sy(res.m[1])" r="12" fill="#c2410c" />
        <text :x="res.m[0] + (res.m[0] >= 0 ? 18 : -18)" :y="sy(res.m[1]) + (res.m[1] < -200 ? -18 : 8)" :text-anchor="res.m[0] >= 0 ? 'start' : 'end'" style="font-size: 26px; font-weight: 700" fill="#c2410c">mid</text>
      </template>
    </svg>
    <p class="mx-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.mx { display: grid; grid-template-columns: 1fr 360px; gap: 8px 24px; font-size: 20px; }
.mx-btns { display: flex; gap: 8px; flex-wrap: wrap; }
.mx-btns button { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.mx-btns button code { background: none; padding: 0; font-size: 18px; }
.mx-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.mx-pts { margin: 12px 0; line-height: 1.6; }
.mx-work p { margin: 4px 0; }
.mx-ret { font-weight: 700; color: #c2410c; }
.mx-svg { width: 100%; max-height: 340px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.mx-msg { grid-column: 1 / -1; margin: 0; min-height: 2.6em; }
</style>
