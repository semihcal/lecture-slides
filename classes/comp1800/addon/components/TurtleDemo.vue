<script setup lang="ts">
// A click-driven stand-in for Python's turtle module. The canvas uses turtle
// coordinates: (0, 0) in the center, x to the right, y up, heading 0 = east,
// angles counter-clockwise. Each button records the Python method call it
// stands for, so the list on the right reads like the code you would type.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

interface Seg { x1: number, y1: number, x2: number, y2: number }

const s = useSyncedState('turtledemo', {
  x: 0,
  y: 0,
  heading: 0,
  down: true,
  distance: 100,
  angle: 90,
  segs: [] as Seg[],
  calls: [] as string[],
  result: '',
})

const R = 200 // the canvas shows x and y from -200 to 200
const clean = (n: number) => Math.round(n * 100) / 100

function move(d: number) {
  const rad = (s.heading * Math.PI) / 180
  const nx = clean(s.x + d * Math.cos(rad))
  const ny = clean(s.y + d * Math.sin(rad))
  if (s.down)
    s.segs = [...s.segs, { x1: s.x, y1: s.y, x2: nx, y2: ny }]
  s.x = nx
  s.y = ny
}
function call(text: string, result = '') {
  s.calls = [...s.calls, text]
  s.result = result
}
function forward() { move(s.distance); call(`yertle.forward(${s.distance})`) }
function backward() { move(-s.distance); call(`yertle.backward(${s.distance})`) }
function left() { s.heading = (s.heading + s.angle) % 360; call(`yertle.left(${s.angle})`) }
function right() { s.heading = (s.heading - s.angle + 360) % 360; call(`yertle.right(${s.angle})`) }
function up() { s.down = false; call('yertle.up()') }
function down() { s.down = true; call('yertle.down()') }
const pos = computed(() => `(${s.x.toFixed(2)},${s.y.toFixed(2)})`)
function heading() { call('yertle.heading()', `${s.heading.toFixed(1)}`) }
function position() { call('yertle.position()', pos.value) }
function reset() {
  Object.assign(s, { x: 0, y: 0, heading: 0, down: true, segs: [], calls: [], result: '' })
}

const status = computed(() =>
  `The turtle is at ${pos.value}, pointing ${s.heading} degrees, tail ${s.down ? 'down (drawing)' : 'up (not drawing)'}. ${s.segs.length} line${s.segs.length === 1 ? '' : 's'} drawn.`)
</script>

<template>
  <div class="td" @keydown.stop>
    <svg :viewBox="`${-R} ${-R} ${2 * R} ${2 * R}`" class="td-svg" role="img" :aria-label="status">
      <rect :x="-R" :y="-R" :width="2 * R" :height="2 * R" fill="#fff" stroke="#94a3b8" stroke-width="2" />
      <line :x1="-R" y1="0" :x2="R" y2="0" class="td-axis" />
      <line x1="0" :y1="-R" x2="0" :y2="R" class="td-axis" />
      <text :x="R - 6" y="-8" class="td-lab" text-anchor="end">x</text>
      <text x="8" :y="-R + 22" class="td-lab">y</text>
      <line v-for="(g, k) in s.segs" :key="k" :x1="g.x1" :y1="-g.y1" :x2="g.x2" :y2="-g.y2" class="td-line" />
      <g :transform="`translate(${s.x} ${-s.y}) rotate(${-s.heading})`">
        <path d="M16 0 L-10 -10 L-5 0 L-10 10 Z" :class="s.down ? 'td-turtle' : 'td-turtle up'" />
      </g>
    </svg>

    <div class="td-side">
      <label class="td-sl"><span>distance = {{ s.distance }}</span>
        <input v-model.number="s.distance" type="range" min="10" max="200" step="10" aria-label="Distance">
      </label>
      <label class="td-sl"><span>angle = {{ s.angle }}</span>
        <input v-model.number="s.angle" type="range" min="15" max="180" step="15" aria-label="Angle">
      </label>
      <div class="td-btns">
        <button type="button" @click="forward">forward</button>
        <button type="button" @click="backward">backward</button>
        <button type="button" @click="left">left</button>
        <button type="button" @click="right">right</button>
        <button type="button" class="r" @click="up">up</button>
        <button type="button" class="r" @click="down">down</button>
        <button type="button" class="r" @click="heading">heading</button>
        <button type="button" class="r" @click="position">position</button>
        <button type="button" class="r" @click="reset">Reset</button>
      </div>
      <div class="td-code">
        <div v-if="!s.calls.length" class="td-none">
          No method calls yet.
        </div>
        <div v-for="(c, k) in s.calls.slice(-5)" :key="k">
          {{ c }}
        </div>
        <div v-if="s.result" class="td-out">
          {{ s.result }}
        </div>
      </div>
      <p class="td-status" aria-live="polite">
        {{ status }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.td { display: grid; grid-template-columns: 330px 1fr; gap: 20px; align-items: start; }
.td-svg { width: 330px; height: 330px; }
.td-axis { stroke: #e2e8f0; stroke-width: 2; }
.td-lab { font-size: 18px; fill: var(--c-muted, #475569); font-style: italic; }
.td-line { stroke: var(--c-accent, #3730a3); stroke-width: 4; stroke-linecap: round; }
.td-turtle { fill: var(--c-accent-2, #c2410c); stroke: #7c2d12; stroke-width: 2; }
.td-turtle.up { fill: #fff; stroke-dasharray: 4 3; }
.td-side { display: flex; flex-direction: column; gap: 6px; }
.td-sl { display: grid; grid-template-columns: 170px 1fr; align-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 18px; }
.td-sl input { accent-color: var(--c-accent, #3730a3); }
.td-btns { display: flex; flex-wrap: wrap; gap: 6px; }
.td-btns button { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.td-btns button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.td-code { font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.3; padding: 4px 12px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); min-height: 60px; }
.td-none { font-family: var(--slidev-font-sans); color: var(--c-muted, #475569); }
.td-out { color: var(--c-accent-2, #c2410c); font-weight: 700; }
.td-status { margin: 0; font-size: 18px; line-height: 1.3; color: var(--c-muted, #475569); }
</style>
