<script setup lang="ts">
// The eight neighbours of a grid point (week13-2). Click a grid point to see
// its neighbours, each labelled with its offset (dx, dy) and its location
// (x + dx, y + dy); neighbours outside the 7 x 5 world are drawn dashed.
// "Pick a random offset" runs random.randrange(8) and shows whether the
// picked location is inside the world, as tryToMove() and tryToBreed() check.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const MAX_X = 7
const MAX_Y = 5
const OFFSETS: [number, number][] = [[-1, 1], [0, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [0, -1], [1, -1]]

const s = useSyncedState('neighbouroffsets', {
  x: 3,
  y: 2,
  picks: [] as number[],
})

const inside = (x: number, y: number) => x >= 0 && x < MAX_X && y >= 0 && y < MAX_Y
const neigh = computed(() => OFFSETS.map(([dx, dy], i) => ({ i, dx, dy, nx: s.x + dx, ny: s.y + dy, ok: inside(s.x + dx, s.y + dy) })))
const outCount = computed(() => neigh.value.filter(n => !n.ok).length)
const done = computed(() => s.picks.length > 0 && neigh.value[s.picks[s.picks.length - 1]].ok)

function choose(x: number, y: number) {
  s.x = x
  s.y = y
  s.picks = []
}
function pick() {
  if (done.value) s.picks = []
  s.picks = [...s.picks, Math.floor(Math.random() * 8)]
}
const lastPick = computed(() => (s.picks.length ? neigh.value[s.picks[s.picks.length - 1]] : null))
const message = computed(() => {
  const p = lastPick.value
  if (!p) return `(${s.x}, ${s.y}) has ${8 - outCount.value} neighbours inside the world${outCount.value ? ` and ${outCount.value} outside it (dashed)` : ''}. Click another grid point, or pick a random offset.`
  const head = `random.randrange(8) gave ${p.i}: offsets[${p.i}] is (${p.dx}, ${p.dy}), so the location is (${s.x} + ${p.dx}, ${s.y} + ${p.dy}) = (${p.nx}, ${p.ny}).`
  return p.ok ? `${head} It is inside the world, so the loop stops.` : `${head} It is outside the world, so the while loop picks again.`
})

// drawing
const G = 52
const OX = 34
const OY = 26
const sx = (x: number) => OX + x * G
const sy = (y: number) => OY + (MAX_Y - 1 - y) * G
</script>

<template>
  <div class="no" @keydown.stop>
    <div class="no-main">
      <svg :viewBox="`0 0 ${OX + (MAX_X + 0.6) * G} ${OY + (MAX_Y + 0.2) * G + 10}`" class="no-svg" role="img" :aria-label="`The eight neighbours of location ${s.x}, ${s.y}`">
        <g stroke="#cbd5e1" stroke-width="2">
          <line v-for="y in MAX_Y" :key="'h' + y" :x1="sx(0)" :y1="sy(y - 1)" :x2="sx(MAX_X - 1)" :y2="sy(y - 1)" />
          <line v-for="x in MAX_X" :key="'v' + x" :x1="sx(x - 1)" :y1="sy(0)" :x2="sx(x - 1)" :y2="sy(MAX_Y - 1)" />
        </g>
        <g class="no-axis">
          <text v-for="x in MAX_X" :key="'ax' + x" :x="sx(x - 1)" :y="sy(0) + 40" text-anchor="middle">{{ x - 1 }}</text>
          <text v-for="y in MAX_Y" :key="'ay' + y" :x="sx(0) - 26" :y="sy(y - 1) + 6" text-anchor="middle">{{ y - 1 }}</text>
        </g>
        <template v-for="n in neigh" :key="'n' + n.i">
          <circle :cx="sx(n.nx)" :cy="sy(n.ny)" r="20" :class="['no-nb', { out: !n.ok, picked: lastPick && lastPick.i === n.i }]" />
          <text :x="sx(n.nx)" :y="sy(n.ny) + 6" text-anchor="middle" class="no-off" :class="{ out: !n.ok }">{{ n.i }}</text>
        </template>
        <template v-for="y in MAX_Y" :key="'p' + y">
          <circle v-for="x in MAX_X" :key="'c' + x" :cx="sx(x - 1)" :cy="sy(y - 1)" r="20" class="no-pt" tabindex="0" role="button" :aria-label="`Choose location ${x - 1}, ${y - 1}`" @click="choose(x - 1, y - 1)" @keydown.enter="choose(x - 1, y - 1)" />
        </template>
        <rect :x="sx(s.x) - 13" :y="sy(s.y) - 13" width="26" height="26" fill="#2563eb" pointer-events="none" />
      </svg>
      <div class="no-side">
        <table class="no-table">
          <thead><tr><th>index</th><th>offset</th><th>location</th></tr></thead>
          <tbody>
            <tr v-for="n in neigh" :key="n.i" :class="{ out: !n.ok, picked: lastPick && lastPick.i === n.i }">
              <td>{{ n.i }}</td><td><code>({{ n.dx }}, {{ n.dy }})</code></td><td><code>({{ n.nx }}, {{ n.ny }})</code><span v-if="!n.ok" class="no-tag"> outside</span></td>
            </tr>
          </tbody>
        </table>
        <div class="no-btns">
          <button type="button" @click="pick">Pick a random offset</button>
          <span v-if="s.picks.length" class="no-picks">picks: {{ s.picks.join(', ') }}</span>
        </div>
      </div>
    </div>
    <p class="no-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.no { font-size: 19px; }
.no-main { display: grid; grid-template-columns: 430px 1fr; gap: 20px; align-items: start; }
.no-svg { width: 100%; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.no-axis { font-size: 18px; fill: #64748b; }
.no-pt { fill: transparent; cursor: pointer; }
.no-pt:hover, .no-pt:focus { stroke: #3730a3; stroke-width: 2; outline: none; }
.no-nb { fill: #fef3c7; stroke: #b45309; stroke-width: 2; }
.no-nb.out { fill: #fff; stroke: #94a3b8; stroke-dasharray: 5 4; }
.no-nb.picked { fill: #fde68a; stroke: #3730a3; stroke-width: 4; }
.no-off { font-size: 18px; font-weight: 700; fill: #92400e; pointer-events: none; }
.no-off.out { fill: #94a3b8; }
.no-table { border-collapse: collapse; font-size: 18px; margin: 0; }
.no-table th, .no-table td { padding: 0 10px; border-bottom: 1px solid #e2e8f0; text-align: left; line-height: 1.3; }
.no-table th { color: #475569; font-weight: 600; }
.no-table code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.no-table tr.out td { color: #94a3b8; }
.no-table tr.picked td { background: #fde68a; }
.no-tag { font-size: 18px; }
.no-btns { display: flex; gap: 10px; align-items: center; margin-top: 8px; flex-wrap: wrap; }
.no-btns button { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.no-picks { font-size: 18px; color: #475569; }
.no-msg { margin: 8px 0 0; font-size: 18px; line-height: 1.3; min-height: 2.6em; }
</style>
