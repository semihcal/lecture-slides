<script setup lang="ts">
// The same heart as a 24 x 24 pixel grid (raster) and as a curve computed
// from a function (vector), enlarged together.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('raster-vector', { z: 1 })
const pts = Array.from({ length: 200 }, (_, i) => {
  const t = (i / 200) * 2 * Math.PI
  return [12 + 0.66 * 16 * Math.sin(t) ** 3, 11 - 0.66 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]
})
const inside = (x: number, y: number) => pts.reduce((r, [x1, y1], i) => {
  const [x2, y2] = pts[(i + 1) % pts.length]
  return (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !r : r
}, false)
const cells = Array.from({ length: 576 }, (_, i) => [i % 24, Math.floor(i / 24)]).filter(([x, y]) => inside(x + 0.5, y + 0.5))
const poly = pts.map(p => p.map(v => v.toFixed(2)).join(',')).join(' ')
</script>

<template>
  <div class="rv" @keydown.stop>
    <div class="rv-ctl"><span>Zoom in:</span><button v-for="z in [1, 2, 4]" :key="z" type="button" :class="{ on: s.z === z }" :aria-pressed="s.z === z" @click="s.z = z">{{ z }}×</button></div>
    <div class="rv-two">
      <div class="rv-card ra">
        <h3>Raster graphics</h3>
        <div class="pic"><svg viewBox="0 0 24 24" :style="{ width: `${s.z * 42}px` }" shape-rendering="crispEdges" role="img" aria-label="A heart made of square pixels"><rect v-for="[x, y] in cells" :key="`${x}-${y}`" :x="x" :y="y" width="1" height="1" fill="#c2410c" /></svg></div>
        <p>A 2D <b>grid of pixel values</b></p><p>Zooming shows the <b>squares</b></p><p class="f">JPG, PNG, GIF, TIFF, BMP</p>
      </div>
      <div class="rv-card ve">
        <h3>Vector graphics</h3>
        <div class="pic"><svg viewBox="0 0 24 24" :style="{ width: `${s.z * 42}px` }" role="img" aria-label="A heart drawn as a smooth curve"><polygon :points="poly" fill="#3730a3" /></svg></div>
        <p>A set of <b>functions</b> that draw it</p><p><b>Smooth</b> at every size</p><p class="f">SVG, EPS, AI, PDF</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rv { display: flex; flex-direction: column; gap: 12px; }
.rv-ctl { display: flex; align-items: center; gap: 10px; font-size: 21px; }
.rv button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.rv button.on { background: var(--c-accent, #3730a3); color: #fff; }
.rv-two { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.rv-card { padding: 8px 18px; text-align: center; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 16px; background: #fff; }
.rv-card.ve { border-color: var(--c-accent, #3730a3); }
.rv-card h3 { margin: 0; font-size: 23px; font-weight: 700; }
.pic { height: 174px; display: grid; place-items: center; }
.rv-card p { margin: 0 !important; font-size: 21px; line-height: 1.45; }
.rv-card .f { font-family: var(--slidev-font-mono, monospace); font-size: 18px; }
</style>
