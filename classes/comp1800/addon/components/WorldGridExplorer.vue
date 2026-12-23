<script setup lang="ts">
// A 6 x 4 World from the ecosystem simulation (week13-1). Buttons run the
// World methods written in the lecture (addThing(), moveThing() through
// fish.move(), deleteThing(), live()); the drawing shows the turtle grid with
// (0, 0) at the bottom left, and the text shows grid as a list of lists
// (grid[y][x]) and thingList. Clicking a grid point runs lookAtLocation() and
// emptyLocation(). Results match the tested Python solution.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const MAX_X = 6
const MAX_Y = 4
const NAMES = ['fish1', 'fish2', 'fish3']
const COLORS: Record<string, string> = { fish1: '#2563eb', fish2: '#c2410c', fish3: '#15803d' }

type Act =
  | { kind: 'add'; name: string; x: number; y: number }
  | { kind: 'move'; name: string; x: number; y: number }
  | { kind: 'delete'; name: string }
  | { kind: 'life' }
const ACTS: Act[] = [
  { kind: 'add', name: 'fish1', x: 1, y: 2 },
  { kind: 'add', name: 'fish2', x: 4, y: 0 },
  { kind: 'add', name: 'fish3', x: 3, y: 3 },
  { kind: 'move', name: 'fish1', x: 2, y: 2 },
  { kind: 'move', name: 'fish3', x: 3, y: 2 },
  { kind: 'delete', name: 'fish2' },
  { kind: 'life' },
]
function label(a: Act) {
  if (a.kind === 'add') return `w.addThing(${a.name}, ${a.x}, ${a.y})`
  if (a.kind === 'move') return `${a.name}.move(${a.x}, ${a.y})`
  if (a.kind === 'delete') return `w.deleteThing(${a.name})`
  return 'w.live()'
}

const s = useSyncedState('worldgrid', {
  pos: { fish1: null, fish2: null, fish3: null } as Record<string, [number, number] | null>,
  list: [] as string[],
  msg: '',
  last: -1,
  look: null as [number, number] | null,
})

function at(x: number, y: number) {
  return NAMES.find(n => s.pos[n] && s.pos[n]![0] === x && s.pos[n]![1] === y) ?? null
}
function enabled(a: Act) {
  if (a.kind === 'add') return !s.pos[a.name] && !at(a.x, a.y)
  if (a.kind === 'move') {
    const p = s.pos[a.name]
    return !!p && !at(a.x, a.y)
  }
  if (a.kind === 'delete') return !!s.pos[a.name]
  return s.list.length > 0
}
function run(i: number) {
  const a = ACTS[i]
  if (!enabled(a)) return
  s.last = i
  s.look = null
  if (a.kind === 'add') {
    s.pos = { ...s.pos, [a.name]: [a.x, a.y] }
    s.list = [...s.list, a.name]
    s.msg = `addThing() set ${a.name}'s x and y to ${a.x} and ${a.y}, stored it in grid[${a.y}][${a.x}], set its world, appended it to thingList and told it to appear().`
  } else if (a.kind === 'move') {
    const [ox, oy] = s.pos[a.name]!
    s.pos = { ...s.pos, [a.name]: [a.x, a.y] }
    s.msg = `${a.name}.move(${a.x}, ${a.y}) called w.moveThing(${ox}, ${oy}, ${a.x}, ${a.y}): grid[${a.y}][${a.x}] now holds ${a.name} and grid[${oy}][${ox}] is None. Then the fish updated its own x, y and turtle.`
  } else if (a.kind === 'delete') {
    const [ox, oy] = s.pos[a.name]!
    s.pos = { ...s.pos, [a.name]: null }
    s.list = s.list.filter(n => n !== a.name)
    s.msg = `deleteThing() hid ${a.name}, set grid[${oy}][${ox}] to None and removed it from thingList.`
  } else {
    const k = Math.floor(Math.random() * s.list.length)
    const n = s.list[k]
    s.msg = `random.randint(0, ${s.list.length - 1}) gave ${k}, so thingList[${k}] is ${n} and live() calls ${n}.live() (Fish's live() method is written later).`
  }
}
function look(x: number, y: number) {
  s.look = [x, y]
  s.last = -1
  const n = at(x, y)
  s.msg = `w.lookAtLocation(${x}, ${y}) returns ${n ?? 'None'} and w.emptyLocation(${x}, ${y}) returns ${n ? 'False' : 'True'}: both read grid[${y}][${x}].`
}
function reset() {
  s.pos = { fish1: null, fish2: null, fish3: null }
  s.list = []
  s.msg = ''
  s.last = -1
  s.look = null
}

const rows = computed(() => {
  const out: string[][] = []
  for (let y = 0; y < MAX_Y; y++) {
    const r: string[] = []
    for (let x = 0; x < MAX_X; x++) r.push(at(x, y) ?? 'None')
    out.push(r)
  }
  return out
})
const message = computed(() => s.msg || 'w = World(6, 4) starts with every grid cell None and an empty thingList. Run the methods, or click a grid point to look at it.')

// drawing: grid points 0..5 by 0..3, (0, 0) bottom left like setworldcoordinates
const G = 50
const OX = 30
const OY = 30
const sx = (x: number) => OX + x * G
const sy = (y: number) => OY + (MAX_Y - 1 - y) * G
const tri = (x: number, y: number) => {
  const cx = sx(x)
  const cy = sy(y)
  return `${cx + 14},${cy} ${cx - 10},${cy - 11} ${cx - 10},${cy + 11}`
}
</script>

<template>
  <div class="wg" @keydown.stop>
    <div class="wg-btns" role="group" aria-label="World methods">
      <button v-for="(a, i) in ACTS" :key="i" type="button" :disabled="!enabled(a)" :class="{ on: s.last === i }" @click="run(i)"><code>{{ label(a) }}</code></button>
      <button type="button" class="wg-reset" @click="reset">Start over</button>
    </div>
    <div class="wg-main">
      <svg :viewBox="`0 0 ${OX * 2 + (MAX_X - 1) * G} ${OY * 2 + (MAX_Y - 1) * G + 14}`" class="wg-svg" role="img" aria-label="The world's grid drawn by the turtle, with the fish on it">
        <g stroke="#94a3b8" stroke-width="2">
          <line v-for="y in MAX_Y" :key="'h' + y" :x1="sx(0)" :y1="sy(y - 1)" :x2="sx(MAX_X - 1)" :y2="sy(y - 1)" />
          <line v-for="x in MAX_X" :key="'v' + x" :x1="sx(x - 1)" :y1="sy(0)" :x2="sx(x - 1)" :y2="sy(MAX_Y - 1)" />
        </g>
        <g class="wg-axis">
          <text v-for="x in MAX_X" :key="'ax' + x" :x="sx(x - 1)" :y="sy(0) + 30" text-anchor="middle">{{ x - 1 }}</text>
          <text v-for="y in MAX_Y" :key="'ay' + y" :x="sx(0) - 16" :y="sy(y - 1) + 6" text-anchor="middle">{{ y - 1 }}</text>
        </g>
        <template v-for="y in MAX_Y" :key="'p' + y">
          <circle v-for="x in MAX_X" :key="'c' + x" :cx="sx(x - 1)" :cy="sy(y - 1)" r="15" :class="['wg-pt', { sel: s.look && s.look[0] === x - 1 && s.look[1] === y - 1 }]" tabindex="0" role="button" :aria-label="`Look at location ${x - 1}, ${y - 1}`" @click="look(x - 1, y - 1)" @keydown.enter="look(x - 1, y - 1)" />
        </template>
        <template v-for="n in NAMES" :key="n">
          <g v-if="s.pos[n]" pointer-events="none">
            <polygon :points="tri(s.pos[n]![0], s.pos[n]![1])" :fill="COLORS[n]" />
            <text :x="sx(s.pos[n]![0])" :y="sy(s.pos[n]![1]) - 16" text-anchor="middle" class="wg-name" :fill="COLORS[n]">{{ n }}</text>
          </g>
        </template>
      </svg>
      <div class="wg-text">
        <p class="wg-cap">grid (row y, column x):</p>
        <p v-for="(r, y) in rows" :key="y" class="wg-row"><code>grid[{{ y }}] = [<template v-for="(c, x) in r" :key="x"><span :class="{ fish: c !== 'None', sel: s.look && s.look[0] === x && s.look[1] === y }" :style="c !== 'None' ? { color: COLORS[c] } : {}">{{ c }}</span><template v-if="x < r.length - 1">, </template></template>]</code></p>
        <p class="wg-row wg-list"><code>thingList = [{{ s.list.join(', ') }}]</code></p>
        <p class="wg-note">grid[0] is printed first but is the bottom row of the drawing.</p>
      </div>
    </div>
    <p class="wg-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.wg { font-size: 19px; }
.wg-btns { display: flex; flex-wrap: wrap; gap: 6px 8px; margin-bottom: 8px; }
.wg-btns button { font-size: 18px; padding: 1px 10px; border: 2px solid #cbd5e1; border-radius: 8px; background: #fff; cursor: pointer; }
.wg-btns button code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.wg-btns button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.wg-btns button:disabled { opacity: 0.4; cursor: default; }
.wg-btns .wg-reset { border-radius: 999px; }
.wg-main { display: grid; grid-template-columns: 300px 1fr; gap: 18px; align-items: start; }
.wg-svg { width: 100%; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.wg-axis { font-size: 16px; fill: #64748b; }
.wg-pt { fill: transparent; cursor: pointer; }
.wg-pt:hover, .wg-pt:focus { fill: #e0e7ff; outline: none; }
.wg-pt.sel { fill: #fde68a; stroke: #b45309; stroke-width: 2; }
.wg-name { font-size: 18px; font-weight: 700; }
.wg-text p { margin: 0; }
.wg-cap { color: #475569; font-size: 18px; }
.wg-row code { background: transparent !important; padding: 0 !important; font-size: 18px; line-height: 1.55; }
.wg-row .fish { font-weight: 700; }
.wg-row .sel { background: #fde68a; outline: 2px solid #b45309; }
.wg-list { margin-top: 4px !important; }
.wg-note { font-size: 18px; color: #64748b; margin-top: 4px !important; }
.wg-msg { margin: 8px 0 0; font-size: 18px; line-height: 1.3; min-height: 2.6em; }
</style>
