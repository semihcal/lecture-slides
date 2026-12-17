<script setup lang="ts">
// Archimedes' method: a regular polygon inside (and optionally outside) a
// unit circle. Half the inside polygon's perimeter is n·sin(B/2), half the
// outside one's is n·tan(B/2), where B = 360/n degrees. Both approach π as
// the number of sides grows.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const SIDES = [3, 4, 5, 6, 8, 12, 16, 24, 48, 96]
const s = useSyncedState('polygonpi', { k: 0, outside: false })

const n = computed(() => SIDES[s.k])
const B = computed(() => 360 / n.value)
const half = computed(() => Math.PI / n.value) // B/2 in radians
const inside = computed(() => n.value * Math.sin(half.value))
const outsideVal = computed(() => n.value * Math.tan(half.value))

const R = 120
function poly(radius: number) {
  const pts: string[] = []
  for (let i = 0; i < n.value; i++) {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n.value
    pts.push(`${(radius * Math.cos(a)).toFixed(2)},${(radius * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
}
// The outside polygon touches the circle at the middle of each side.
const outerR = computed(() => R / Math.cos(half.value))
// One slice of the inside polygon, from the center to two neighboring corners.
const slice = computed(() => {
  const a0 = -Math.PI / 2
  const a1 = a0 + (2 * Math.PI) / n.value
  return `0,0 ${(R * Math.cos(a0)).toFixed(2)},${(R * Math.sin(a0)).toFixed(2)} ${(R * Math.cos(a1)).toFixed(2)},${(R * Math.sin(a1)).toFixed(2)}`
})

const f = (x: number) => x.toFixed(6)
const status = computed(() =>
  `${n.value} sides. Angle B is ${+B.value.toFixed(2)} degrees. Inside polygon: n times sin of B over 2 is ${f(inside.value)}, ${f(Math.PI - inside.value)} below pi.`
  + (s.outside ? ` Outside polygon: n times tan of B over 2 is ${f(outsideVal.value)}. Their average is ${f((inside.value + outsideVal.value) / 2)}.` : ''))
</script>

<template>
  <div class="pp" @keydown.stop>
    <svg viewBox="-160 -160 320 320" class="pp-svg" role="img" :aria-label="status">
      <polygon v-if="s.outside" :points="poly(outerR)" class="pp-out" />
      <circle cx="0" cy="0" :r="R" class="pp-circle" />
      <polygon :points="poly(R)" class="pp-in" />
      <polygon :points="slice" class="pp-slice" />
      <circle cx="0" cy="0" r="3.5" fill="#0f172a" />
    </svg>

    <div class="pp-side">
      <div class="pp-btns">
        <button type="button" :disabled="s.k === 0" aria-label="Fewer sides" @click="s.k--">sides −</button>
        <span class="pp-n">n = {{ n }}</span>
        <button type="button" :disabled="s.k === SIDES.length - 1" aria-label="More sides" @click="s.k++">sides +</button>
        <button type="button" class="r" :aria-pressed="s.outside" @click="s.outside = !s.outside">
          {{ s.outside ? 'Hide' : 'Show' }} outside polygon
        </button>
      </div>

      <table class="pp-tab">
        <tbody>
          <tr><th>B = 360 / n</th><td>{{ +B.toFixed(2) }}°</td></tr>
          <tr class="in"><th>inside: n·sin(B/2)</th><td>{{ f(inside) }}</td></tr>
          <tr v-if="s.outside" class="out"><th>outside: n·tan(B/2)</th><td>{{ f(outsideVal) }}</td></tr>
          <tr v-if="s.outside"><th>average</th><td>{{ f((inside + outsideVal) / 2) }}</td></tr>
          <tr class="pi"><th>π</th><td>{{ f(Math.PI) }}</td></tr>
        </tbody>
      </table>

      <p class="pp-status" aria-live="polite">
        Inside is {{ f(Math.PI - inside) }} below π.
        <span v-if="s.outside">Outside is {{ f(outsideVal - Math.PI) }} above π.</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.pp { display: grid; grid-template-columns: 330px 1fr; gap: 24px; align-items: center; }
.pp-svg { width: 330px; height: 330px; }
.pp-circle { fill: none; stroke: #0f172a; stroke-width: 3; }
.pp-in { fill: var(--c-accent-soft, #eef2ff); fill-opacity: 0.7; stroke: var(--c-accent, #3730a3); stroke-width: 3; stroke-linejoin: round; }
.pp-out { fill: var(--c-accent-2-soft, #fff7ed); stroke: var(--c-accent-2, #c2410c); stroke-width: 3; stroke-dasharray: 8 5; stroke-linejoin: round; }
.pp-slice { fill: var(--c-accent, #3730a3); fill-opacity: 0.35; stroke: var(--c-accent, #3730a3); stroke-width: 2; }
.pp-side { display: flex; flex-direction: column; gap: 10px; }
.pp-btns { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.pp-btns button { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.pp-btns button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.pp-btns button:disabled { opacity: 0.4; cursor: default; }
.pp-n { font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; min-width: 90px; text-align: center; }
.pp-tab { font-size: 20px; margin: 0; }
.pp-tab th { text-align: left; font-weight: 400; padding: 3px 18px 3px 0 !important; color: var(--c-ink, #0f172a); }
.pp-tab td { font-family: var(--slidev-font-mono, monospace); padding: 3px 0 !important; }
.pp-tab tr.in th::before { content: '■ '; color: var(--c-accent, #3730a3); }
.pp-tab tr.out th::before { content: '▢ '; color: var(--c-accent-2, #c2410c); }
.pp-tab tr.pi td, .pp-tab tr.pi th { font-weight: 700; }
.pp-status { margin: 0; font-size: 20px; color: var(--c-muted, #475569); min-height: 56px; }
</style>
