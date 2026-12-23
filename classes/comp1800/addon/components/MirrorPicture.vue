<script setup lang="ts">
// Not interactive: an original 12 × 12 blocky pixel character (side-swept hair,
// eyes looking right, mouth and badge off-centre, so left and right differ)
// shown as the original and its horizontal mirror. Column 0 of the original
// and the last column of the mirror are outlined (week07-2).
const ROWS = [
  '..HHHHHHH...',
  '.HHHHHHHHH..',
  'HHHHHHHHHHH.',
  'HHHHHHSSSSH.',
  'HHHSSSSSSSS.',
  'HHSEPSSSEPS.',
  'HSSSSSSSSSS.',
  '.SSSSSSMMSS.',
  '..SSSSSSSS..',
  '..RRRRRRR...',
  'RRRRRRRRRRR.',
  'RRYRRRRRRRR.',
]
const COLORS: Record<string, string> = {
  '.': '#dbeafe', H: '#e07b1f', S: '#f2c29b', E: '#ffffff', P: '#2f7a46', M: '#b4464b', R: '#c62828', Y: '#ffd400',
}
const W = ROWS[0].length
const C = 20
const original = ROWS.map(r => r.split(''))
const mirrored = ROWS.map(r => r.split('').reverse())
let gridPath = ''
for (let k = 1; k < W; k++) gridPath += `M${k * C} 0V${W * C}M0 ${k * C}H${W * C}`
const pics = [
  { title: 'Original', grid: original, col: 0 },
  { title: 'Mirrored', grid: mirrored, col: W - 1 },
]
</script>

<template>
  <div class="mp">
    <template v-for="(p, k) in pics" :key="p.title">
      <div v-if="k === 1" class="mp-arrow" aria-hidden="true">→</div>
      <figure class="mp-fig">
        <figcaption>{{ p.title }}</figcaption>
        <svg :viewBox="`-4 -26 ${W * C + 8} ${W * C + 30}`" :width="W * C + 8" :height="W * C + 30" role="img"
          :aria-label="`${p.title} picture, 12 by 12 pixels`" shape-rendering="crispEdges">
          <text v-for="x in [0, W - 1]" :key="x" :x="x * C + C / 2" y="-8" text-anchor="middle" class="mp-num">{{ x }}</text>
          <template v-for="(row, y) in p.grid" :key="y">
            <rect v-for="(ch, x) in row" :key="x" :x="x * C" :y="y * C" :width="C + 0.5" :height="C + 0.5" :fill="COLORS[ch]" />
          </template>
          <path :d="gridPath" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1" fill="none" shape-rendering="geometricPrecision" />
          <rect :x="p.col * C" y="0" :width="C" :height="W * C" fill="none" stroke="#3730a3" stroke-width="3" />
        </svg>
      </figure>
    </template>
  </div>
</template>

<style scoped>
.mp { display: flex; align-items: center; justify-content: center; gap: 28px; }
.mp-fig { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 2px; }
.mp-fig figcaption { font-weight: 700; font-size: 22px; }
.mp-num { font-family: var(--slidev-font-mono, monospace); font-size: 18px; fill: #475569; }
.mp-arrow { font-size: 48px; color: var(--c-muted, #475569); }
</style>
