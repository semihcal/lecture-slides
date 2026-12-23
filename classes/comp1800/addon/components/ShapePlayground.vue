<script setup lang="ts">
// Shape drawing playground (week14-1). Make a Point, Line or Rectangle from the
// lecture's classes, choose its coordinates, line colour, line width and (for a
// Rectangle) fill colour, and see the Python lines that build it next to the
// drawing on a 500 x 500 Canvas, with (0, 0) in the middle like the turtle.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const KINDS = ['Line', 'Point', 'Rectangle'] as const
type Kind = typeof KINDS[number]
const COLORS = ['black', 'red', 'blue', 'green', 'orange']
const FILLS = ['None', 'orange', 'yellow', 'lightblue', 'pink']
const COORDS = [-200, -150, -100, -50, 0, 50, 100, 150, 200]
const WIDTHS = [1, 2, 4, 8, 16]

const s = useSyncedState('shapeplayground', {
  kind: 'Line' as Kind,
  x1: -100, y1: -100, x2: 100, y2: 100,
  color: 'red', width: 2, fill: 'None',
})

const v = computed(() => (s.kind === 'Line' ? 'line' : s.kind === 'Point' ? 'point' : 'rect'))
const code = computed(() => {
  const lines = ['canvas = Canvas(500, 500)']
  if (s.kind === 'Line') lines.push(`line = Line(Point(${s.x1}, ${s.y1}), Point(${s.x2}, ${s.y2}))`)
  else if (s.kind === 'Point') lines.push(`point = Point(${s.x1}, ${s.y1})`)
  else lines.push(`rect = Rectangle(Point(${s.x1}, ${s.y1}), Point(${s.x2}, ${s.y2}))`)
  if (s.width !== 1) lines.push(`${v.value}.setWidth(${s.width})`)
  if (s.color !== 'black') lines.push(`${v.value}.setColor('${s.color}')`)
  if (s.kind === 'Rectangle' && s.fill !== 'None') lines.push(`rect.setFillColor('${s.fill}')`)
  lines.push(`canvas.draw(${v.value})`)
  return lines
})
const message = computed(() => {
  if (s.kind === 'Point') return `Point's draw() goes to (${s.x1}, ${s.y1}) and calls dot(${s.width}, '${s.color}'): a dot ${s.width} pixel${s.width === 1 ? '' : 's'} across.`
  if (s.kind === 'Line') return `Line's draw() sets the colour and width, goes to the start point with the tail up, puts the tail down and goes to the end point.`
  const ok = s.x1 < s.x2 && s.y1 < s.y2
  const fill = s.fill === 'None' ? 'fillColor is None, so only the outline is drawn' : `the inside is filled with ${s.fill}`
  return ok ? `Rectangle's draw() visits the corners (${s.x1}, ${s.y1}), (${s.x2}, ${s.y1}), (${s.x2}, ${s.y2}), (${s.x1}, ${s.y2}) and back; ${fill}.` : 'The first point should be the lower left corner and the second the upper right one; with these values the corners are swapped, but the turtle still draws a rectangle through them.'
})
function setKind(k: Kind) {
  s.kind = k
}
const SC = 300 / 500
const px = (x: number) => 150 + x * SC
const py = (y: number) => 150 - y * SC
</script>

<template>
  <div class="sp" @keydown.stop>
    <div class="sp-tabs" role="group" aria-label="Kind of shape">
      <button v-for="k in KINDS" :key="k" type="button" :class="{ on: s.kind === k }" :aria-pressed="s.kind === k" @click="setKind(k)">{{ k }}</button>
    </div>
    <div class="sp-main">
      <div class="sp-ctrl">
        <label>{{ s.kind === 'Rectangle' ? 'lowerLeft' : s.kind === 'Line' ? 'start' : 'x, y' }}
          <select v-model.number="s.x1" aria-label="first x"><option v-for="c in COORDS" :key="c" :value="c">{{ c }}</option></select>
          <select v-model.number="s.y1" aria-label="first y"><option v-for="c in COORDS" :key="c" :value="c">{{ c }}</option></select>
        </label>
        <label v-if="s.kind !== 'Point'">{{ s.kind === 'Rectangle' ? 'upperRight' : 'end' }}
          <select v-model.number="s.x2" aria-label="second x"><option v-for="c in COORDS" :key="c" :value="c">{{ c }}</option></select>
          <select v-model.number="s.y2" aria-label="second y"><option v-for="c in COORDS" :key="c" :value="c">{{ c }}</option></select>
        </label>
        <label>color <select v-model="s.color" aria-label="line colour"><option v-for="c in COLORS" :key="c" :value="c">{{ c }}</option></select></label>
        <label>width <select v-model.number="s.width" aria-label="line width"><option v-for="w in WIDTHS" :key="w" :value="w">{{ w }}</option></select></label>
        <label v-if="s.kind === 'Rectangle'">fill <select v-model="s.fill" aria-label="fill colour"><option v-for="c in FILLS" :key="c" :value="c">{{ c }}</option></select></label>
        <pre class="sp-code"><code>{{ code.join('\n') }}</code></pre>
      </div>
      <svg viewBox="0 0 300 300" class="sp-svg" role="img" :aria-label="`Canvas showing the ${s.kind}`">
        <line x1="0" y1="150" x2="300" y2="150" stroke="#e2e8f0" stroke-width="1" />
        <line x1="150" y1="0" x2="150" y2="300" stroke="#e2e8f0" stroke-width="1" />
        <text x="154" y="146" class="sp-ax">(0, 0)</text>
        <line v-if="s.kind === 'Line'" :x1="px(s.x1)" :y1="py(s.y1)" :x2="px(s.x2)" :y2="py(s.y2)" :stroke="s.color" :stroke-width="s.width * SC" stroke-linecap="round" />
        <circle v-else-if="s.kind === 'Point'" :cx="px(s.x1)" :cy="py(s.y1)" :r="Math.max(s.width * SC / 2, 0.8)" :fill="s.color" />
        <polygon v-else :points="`${px(s.x1)},${py(s.y1)} ${px(s.x2)},${py(s.y1)} ${px(s.x2)},${py(s.y2)} ${px(s.x1)},${py(s.y2)}`" :fill="s.fill === 'None' ? 'none' : s.fill" :stroke="s.color" :stroke-width="s.width * SC" />
      </svg>
    </div>
    <p class="sp-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.sp { font-size: 19px; }
.sp-tabs { display: flex; gap: 8px; margin-bottom: 8px; }
.sp-tabs button { font-size: 18px; padding: 2px 14px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.sp-tabs button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.sp-main { display: grid; grid-template-columns: 1fr 300px; gap: 20px; align-items: start; }
.sp-ctrl { display: flex; flex-wrap: wrap; gap: 6px 16px; align-content: flex-start; }
.sp-ctrl label { font-size: 18px; color: #475569; display: flex; gap: 4px; align-items: center; }
.sp-ctrl select { font-size: 18px; padding: 0 2px; border: 2px solid #cbd5e1; border-radius: 6px; background: #fff; }
.sp-code { flex-basis: 100%; margin: 6px 0 0; padding: 8px 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 18px; line-height: 1.4; white-space: pre; }
.sp-code code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.sp-svg { width: 100%; background: #fff; border: 2px solid #cbd5e1; border-radius: 8px; }
.sp-ax { font-size: 16px; fill: #94a3b8; }
.sp-msg { margin: 8px 0 0; font-size: 18px; line-height: 1.3; min-height: 2.6em; }
</style>
