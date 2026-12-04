<script setup lang="ts">
// The rubiksCube array from the slide, int[3][3][3] filled with count 1..27
// by three nested loops, shown as three 3 x 3 layers (the first index), with
// a small cube in the top right corner. Clicking a cell names
// rubiksCube[i][j][k] and its value, and highlights layer i on the cube.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('cubedemo', { pick: [1, 2, 0] as number[] })
const val = (i: number, j: number, k: number) => i * 9 + j * 3 + k + 1
const on = (i: number, j: number, k: number) => s.pick[0] === i && s.pick[1] === j && s.pick[2] === k
const msg = computed(() => {
  const [i, j, k] = s.pick
  return `rubiksCube[${i}][${j}][${k}] is ${val(i, j, k)} = ${i} × 9 + ${j} × 3 + ${k} + 1`
})

// Small cube: front face 3 x 3, right face slanted, top face slanted.
// Slab i (0 = top) spans one third of the height.
const F = 108 // front face size
const D = 40 // depth offset (right and up)
const X0 = 8
const Y0 = 8 + D
const slab = computed(() => s.pick[0])
const pts = (a: number[][]) => a.map(p => p.join(',')).join(' ')
const front = (i: number) => pts([[X0, Y0 + i * F / 3], [X0 + F, Y0 + i * F / 3], [X0 + F, Y0 + (i + 1) * F / 3], [X0, Y0 + (i + 1) * F / 3]])
const side = (i: number) => pts([[X0 + F, Y0 + i * F / 3], [X0 + F + D, Y0 + i * F / 3 - D], [X0 + F + D, Y0 + (i + 1) * F / 3 - D], [X0 + F, Y0 + (i + 1) * F / 3]])
const top = pts([[X0, Y0], [X0 + D, Y0 - D], [X0 + F + D, Y0 - D], [X0 + F, Y0]])
</script>

<template>
  <div class="cu" @keydown.stop>
    <div class="cu-top">
      <div class="cu-layers">
        <div v-for="i in 3" :key="i" class="cu-layer" :class="{ act: slab === i - 1 }">
          <div class="cu-h">
            i = {{ i - 1 }}
          </div>
          <div class="cu-grid">
            <template v-for="j in 3" :key="j">
              <button
                v-for="k in 3" :key="k" type="button" class="cu-c" :class="{ on: on(i - 1, j - 1, k - 1) }"
                :aria-label="`rubiksCube[${i - 1}][${j - 1}][${k - 1}]`" @click="s.pick = [i - 1, j - 1, k - 1]"
              >
                {{ val(i - 1, j - 1, k - 1) }}
              </button>
            </template>
          </div>
          <div class="cu-axes">
            rows j, columns k
          </div>
        </div>
      </div>
      <svg :viewBox="`0 0 ${X0 * 2 + F + D} ${Y0 + F + 30}`" class="cu-cube" role="img" :aria-label="`A cube made of three layers; layer i = ${slab} is highlighted`">
        <polygon :points="top" class="cu-f top" :class="{ hi: slab === 0 }" />
        <g v-for="i in 3" :key="i">
          <polygon :points="front(i - 1)" class="cu-f" :class="{ hi: slab === i - 1 }" />
          <polygon :points="side(i - 1)" class="cu-f side" :class="{ hi: slab === i - 1 }" />
        </g>
        <g class="cu-grid-lines">
          <line :x1="X0 + F / 3" :y1="Y0" :x2="X0 + F / 3" :y2="Y0 + F" />
          <line :x1="X0 + 2 * F / 3" :y1="Y0" :x2="X0 + 2 * F / 3" :y2="Y0 + F" />
        </g>
        <text :x="X0 + F / 2" :y="Y0 + F + 24" class="cu-cap">layer i = {{ slab }}</text>
      </svg>
    </div>
    <p class="cu-msg" aria-live="polite">
      {{ msg }}
    </p>
  </div>
</template>

<style scoped>
.cu { display: flex; flex-direction: column; gap: 12px; }
.cu-top { display: grid; grid-template-columns: 1fr 170px; gap: 14px; align-items: start; }
.cu-layers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.cu-layer { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 6px 0; border-radius: 12px; border: 2px solid transparent; }
.cu-layer.act { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.cu-h { font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; color: var(--c-accent-2, #c2410c); }
.cu-grid { display: grid; grid-template-columns: repeat(3, 52px); gap: 4px; }
.cu-c { height: 50px; font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; background: var(--c-accent-soft, #eef2ff); color: var(--c-ink, #0f172a); cursor: pointer; padding: 0; }
.cu-c.on { background: #fff; border: 3px solid var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.cu-axes { font-size: 18px; color: var(--c-muted, #475569); }
.cu-cube { width: 170px; }
.cu-f { fill: var(--c-accent-soft, #eef2ff); stroke: var(--c-accent, #3730a3); stroke-width: 2; transition: fill 0.2s; }
.cu-f.side { fill: #c7d2fe; }
.cu-f.top { fill: #e0e7ff; }
.cu-f.hi { fill: #fdba74; stroke: var(--c-accent-2, #c2410c); }
.cu-f.side.hi { fill: #fb923c; }
.cu-f.top.hi { fill: #fed7aa; }
.cu-grid-lines line { stroke: var(--c-accent, #3730a3); stroke-width: 1; opacity: 0.45; }
.cu-cap { text-anchor: middle; font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; fill: var(--c-accent-2, #c2410c); }
.cu-msg { margin: 0; font-size: 22px; padding: 6px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; font-family: var(--slidev-font-mono, monospace); }
</style>
