<script setup lang="ts">
// Cannon simulator on a [0, 100] x [0, 100] scale: start at height 20 m,
// velocity v m/s at angle theta degrees. Each step is 1/30 s: x += vx * dt,
// vy -= 9.8 * dt, y += vy * dt. The path is drawn as dots until y < 0.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('projectiledemo', { v: 25, theta: 45 })
const DT = 1 / 30
const pts = computed(() => {
  const out: [number, number][] = []
  const rad = s.theta * Math.PI / 180
  let x = 0
  let y = 20
  const vx = s.v * Math.cos(rad)
  let vy = s.v * Math.sin(rad)
  while (y >= 0 && out.length < 2000) {
    out.push([x, y])
    x += vx * DT
    vy -= 9.8 * DT
    y += vy * DT
  }
  return out
})
const W = 300
const P = (v: number) => (v / 100) * W
const maxY = computed(() => Math.max(...pts.value.map(p => p[1])))
const lastX = computed(() => pts.value[pts.value.length - 1][0])
const f1 = (n: number) => n.toFixed(1)
</script>

<template>
  <div class="pj" @keydown.stop>
    <svg :viewBox="`0 0 ${W} ${W}`" class="pj-svg" role="img" :aria-label="`Cannon ball path for ${s.v} metres per second at ${s.theta} degrees`">
      <rect :width="W" :height="W" fill="#fff" />
      <line x1="0" :y1="W - P(20)" x2="12" :y2="W - P(20)" stroke="#475569" stroke-width="4" />
      <circle v-for="(p, k) in pts" :key="k" :cx="P(p[0])" :cy="W - P(p[1])" r="1.8" fill="#3730a3" />
    </svg>
    <div class="pj-side">
      <label class="pj-sl"><span>v = {{ s.v }} m/s</span><input v-model.number="s.v" type="range" min="5" max="40" step="1" aria-label="Velocity"></label>
      <label class="pj-sl"><span>θ = {{ s.theta }}°</span><input v-model.number="s.theta" type="range" min="0" max="90" step="5" aria-label="Angle"></label>
      <div class="pj-code">
        <div>x += vx * dt;</div>
        <div>vy -= 9.8 * dt;</div>
        <div>y += vy * dt;</div>
        <div>StdDraw.point(x, y);</div>
      </div>
      <p class="pj-out" aria-live="polite">
        {{ pts.length }} steps of 1/30 s ({{ f1(pts.length / 30) }} s). Highest point {{ f1(maxY) }} m; lands near x = {{ f1(lastX) }} m{{ lastX > 100 ? ', off the right edge' : '' }}.
      </p>
    </div>
  </div>
</template>

<style scoped>
.pj { display: grid; grid-template-columns: 300px 1fr; gap: 20px; align-items: start; }
.pj-svg { width: 300px; height: 300px; border: 2px solid #94a3b8; }
.pj-side { display: flex; flex-direction: column; gap: 10px; }
.pj-sl { display: grid; grid-template-columns: 140px 1fr; align-items: center; font-size: 20px; }
.pj-sl input { accent-color: var(--c-accent, #3730a3); }
.pj-code { font-family: var(--slidev-font-mono, monospace); font-size: 19px; line-height: 1.5; padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); }
.pj-out { margin: 0; font-size: 19px; }
</style>
