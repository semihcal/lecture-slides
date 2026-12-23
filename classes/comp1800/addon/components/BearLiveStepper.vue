<script setup lang="ts">
// Steps through one bear's live() on a small 7 x 5 world (week13-3), following
// the rules of the lecture: breedTick goes up by one; breedTick >= 8 ->
// tryToBreed(); tryToEat() (collect neighbouring fish as prey, eat one at
// random and move to its place, starveTick = 0; no prey -> starveTick + 1);
// starveTick == 10 -> the bear dies; otherwise tryToMove(). Random numbers
// come from a seed kept in synced state, so both windows show the same run.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const MAX_X = 7
const MAX_Y = 5
const OFFSETS: [number, number][] = [[-1, 1], [0, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [0, -1], [1, -1]]

type Thing = { name: string; kind: 'fish' | 'bear'; x: number; y: number; breedTick: number; starveTick: number; child?: boolean }
const START: Thing[] = [
  { name: 'bear1', kind: 'bear', x: 2, y: 2, breedTick: 7, starveTick: 3 },
  { name: 'fishA', kind: 'fish', x: 1, y: 3, breedTick: 0, starveTick: 0 },
  { name: 'fishB', kind: 'fish', x: 3, y: 1, breedTick: 0, starveTick: 0 },
  { name: 'fishC', kind: 'fish', x: 0, y: 0, breedTick: 0, starveTick: 0 },
  { name: 'bear2', kind: 'bear', x: 6, y: 0, breedTick: 2, starveTick: 9 },
  { name: 'bear3', kind: 'bear', x: 4, y: 4, breedTick: 1, starveTick: 2 },
]
const CHOICES = ['bear1', 'bear2', 'bear3']
const RULES = [
  'breedTick goes up by one',
  'breedTick is 8 or more: tryToBreed()',
  'tryToEat()',
  'starveTick is 10: it dies',
  'Otherwise: tryToMove()',
]

const s = useSyncedState('bearlive', { pick: 'bear1', stage: 0, seed: 11 })

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Ev = { rule: number; msg: string; things: Thing[]; mark: [number, number][] }
const inside = (x: number, y: number) => x >= 0 && x < MAX_X && y >= 0 && y < MAX_Y

const events = computed<Ev[]>(() => {
  const r = rng(s.seed)
  let things = START.map(t => ({ ...t }))
  const me = () => things.find(t => t.name === s.pick)!
  const at = (x: number, y: number) => things.find(t => t.x === x && t.y === y)
  const snap = () => things.map(t => ({ ...t }))
  const out: Ev[] = []
  const tryPick = () => {
    const tries: string[] = []
    for (;;) {
      const i = Math.floor(r() * 8)
      const [dx, dy] = OFFSETS[i]
      const nx = me().x + dx
      const ny = me().y + dy
      tries.push(`${i} → (${nx}, ${ny})${inside(nx, ny) ? '' : ' outside'}`)
      if (inside(nx, ny)) {
        const shown = tries.length > 4 ? [...tries.slice(0, 2), `… ${tries.length - 3} more outside`, tries[tries.length - 1]] : tries
        return { nx, ny, tries: shown }
      }
    }
  }
  const b = me()
  const old = b.breedTick
  b.breedTick += 1
  out.push({ rule: 0, msg: `breedTick goes from ${old} to ${b.breedTick}.`, things: snap(), mark: [] })
  if (b.breedTick >= 8) {
    const { nx, ny, tries } = tryPick()
    const head = `tryToBreed(): randrange(8) gave ${tries.join('; ')}.`
    if (!at(nx, ny)) {
      things = [...things, { name: 'cub', kind: 'bear', x: nx, y: ny, breedTick: 0, starveTick: 0, child: true }]
      me().breedTick = 0
      out.push({ rule: 1, msg: `${head} (${nx}, ${ny}) is empty, so a new Bear is added there and breedTick is set to 0.`, things: snap(), mark: [[nx, ny]] })
    } else {
      out.push({ rule: 1, msg: `${head} (${nx}, ${ny}) is not empty, so no new bear this time.`, things: snap(), mark: [[nx, ny]] })
    }
  } else {
    out.push({ rule: 1, msg: `breedTick is ${b.breedTick}, less than 8, so tryToBreed() is not called.`, things: snap(), mark: [] })
  }
  const nb = OFFSETS.map(([dx, dy]) => [me().x + dx, me().y + dy] as [number, number]).filter(([x, y]) => inside(x, y))
  const prey = nb.map(([x, y]) => at(x, y)).filter(t => t && t.kind === 'fish') as Thing[]
  if (prey.length) {
    const k = Math.floor(r() * prey.length)
    const p = prey[k]
    things = things.filter(t => t !== p)
    const ox = me().x
    const oy = me().y
    me().x = p.x
    me().y = p.y
    const oldS = me().starveTick
    me().starveTick = 0
    out.push({ rule: 2, msg: `tryToEat(): adjPrey = [${prey.map(t => t.name).join(', ')}]. randrange(${prey.length}) gave ${k}, so ${p.name} is deleted and ${s.pick} moves from (${ox}, ${oy}) to (${p.x}, ${p.y}); starveTick goes from ${oldS} to 0.`, things: snap(), mark: [[p.x, p.y]] })
  } else {
    const oldS = me().starveTick
    me().starveTick += 1
    out.push({ rule: 2, msg: `tryToEat(): no fish among the neighbours, so adjPrey = [] and starveTick goes from ${oldS} to ${me().starveTick}.`, things: snap(), mark: nb })
  }
  if (me().starveTick === 10) {
    things = things.filter(t => t.name !== s.pick)
    out.push({ rule: 3, msg: `starveTick is 10, so ${s.pick} calls self.world.deleteThing(self) and disappears. It does not move.`, things: snap(), mark: [] })
    return out
  }
  const { nx, ny, tries } = tryPick()
  const head = `starveTick is ${me().starveTick}, not 10, so tryToMove(): randrange(8) gave ${tries.join('; ')}.`
  if (!at(nx, ny)) {
    const ox = me().x
    const oy = me().y
    me().x = nx
    me().y = ny
    out.push({ rule: 4, msg: `${head} (${nx}, ${ny}) is empty, so ${s.pick} moves from (${ox}, ${oy}) to (${nx}, ${ny}).`, things: snap(), mark: [[nx, ny]] })
  } else {
    out.push({ rule: 4, msg: `${head} (${nx}, ${ny}) is not empty, so ${s.pick} stays where it is.`, things: snap(), mark: [[nx, ny]] })
  }
  return out
})

const cur = computed(() => (s.stage ? events.value[s.stage - 1] : null))
const thingsNow = computed(() => (cur.value ? cur.value.things : START))
const doneRules = computed(() => new Set(events.value.slice(0, s.stage).map(e => e.rule)))
const finished = computed(() => s.stage >= events.value.length)
const me = computed(() => thingsNow.value.find(t => t.name === s.pick))

function choose(n: string) {
  s.pick = n
  s.stage = 0
  s.seed = Math.floor(Math.random() * 1e9)
}
function step() {
  if (!finished.value) s.stage += 1
}
function again() {
  s.stage = 0
  s.seed = Math.floor(Math.random() * 1e9)
}
const message = computed(() => {
  if (cur.value) return cur.value.msg + (finished.value ? ' live() is finished.' : '')
  const b = START.find(x => x.name === s.pick)!
  return `${s.pick} is at (${b.x}, ${b.y}) with breedTick ${b.breedTick} and starveTick ${b.starveTick}. Step runs ${s.pick}.live() one rule at a time.`
})

// drawing
const G = 50
const OX = 34
const OY = 40
const sx = (x: number) => OX + x * G
const sy = (y: number) => OY + (MAX_Y - 1 - y) * G
const tri = (x: number, y: number) => `${sx(x) + 14},${sy(y)} ${sx(x) - 10},${sy(y) - 11} ${sx(x) - 10},${sy(y) + 11}`
const colour = (t: Thing) => (t.name === s.pick ? '#7c2d12' : t.child ? '#15803d' : t.kind === 'bear' ? '#a8a29e' : '#2563eb')
</script>

<template>
  <div class="bl" @keydown.stop>
    <div class="bl-btns" role="group" aria-label="Bear">
      <button v-for="n in CHOICES" :key="n" type="button" :class="{ on: s.pick === n }" :aria-pressed="s.pick === n" @click="choose(n)"><code>{{ n }}.live()</code></button>
      <button type="button" :disabled="finished" @click="step">Step</button>
      <button type="button" :disabled="s.stage === 0" @click="again">Start over</button>
    </div>
    <div class="bl-main">
      <svg :viewBox="`0 0 ${OX + (MAX_X - 0.4) * G} ${OY + MAX_Y * G - 10}`" class="bl-svg" role="img" :aria-label="`A 7 by 5 world with fish and bears`">
        <g stroke="#cbd5e1" stroke-width="2">
          <line v-for="y in MAX_Y" :key="'h' + y" :x1="sx(0)" :y1="sy(y - 1)" :x2="sx(MAX_X - 1)" :y2="sy(y - 1)" />
          <line v-for="x in MAX_X" :key="'v' + x" :x1="sx(x - 1)" :y1="sy(0)" :x2="sx(x - 1)" :y2="sy(MAX_Y - 1)" />
        </g>
        <g class="bl-axis">
          <text v-for="x in MAX_X" :key="'ax' + x" :x="sx(x - 1)" :y="sy(0) + 38" text-anchor="middle">{{ x - 1 }}</text>
          <text v-for="y in MAX_Y" :key="'ay' + y" :x="sx(0) - 24" :y="sy(y - 1) + 6" text-anchor="middle">{{ y - 1 }}</text>
        </g>
        <circle v-for="([x, y], i) in (cur ? cur.mark : [])" :key="'m' + i" :cx="sx(x)" :cy="sy(y)" r="19" class="bl-mark" />
        <g v-for="t in thingsNow" :key="t.name">
          <polygon v-if="t.kind === 'fish'" :points="tri(t.x, t.y)" :fill="colour(t)" />
          <rect v-else :x="sx(t.x) - 12" :y="sy(t.y) - 12" width="24" height="24" :fill="colour(t)" />
          <text v-if="t.name === s.pick || t.child || t.kind === 'fish'" :x="sx(t.x)" :y="sy(t.y) - 17" text-anchor="middle" class="bl-name" :fill="colour(t)">{{ t.child ? 'new' : t.name }}</text>
        </g>
      </svg>
      <div class="bl-side">
        <ol class="bl-rules">
          <li v-for="(r, i) in RULES" :key="i" :class="{ now: cur && cur.rule === i, done: doneRules.has(i) && !(cur && cur.rule === i) }">{{ r }}</li>
        </ol>
        <p class="bl-state"><code>{{ s.pick }}</code>: <template v-if="me">at ({{ me.x }}, {{ me.y }}), breedTick = {{ me.breedTick }}, starveTick = {{ me.starveTick }}</template><template v-else>removed from the world</template></p>
      </div>
    </div>
    <p class="bl-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.bl { font-size: 19px; }
.bl-btns { display: flex; flex-wrap: wrap; gap: 6px 8px; margin-bottom: 8px; }
.bl-btns button { font-size: 18px; padding: 1px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.bl-btns button code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.bl-btns button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.bl-btns button:disabled { opacity: 0.4; cursor: default; }
.bl-main { display: grid; grid-template-columns: 380px 1fr; gap: 20px; align-items: start; }
.bl-svg { width: 100%; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.bl-axis { font-size: 18px; fill: #64748b; }
.bl-mark { fill: #fde68a; stroke: #b45309; stroke-width: 2; }
.bl-name { font-size: 18px; font-weight: 700; }
.bl-rules { margin: 0; padding-left: 1.4em; font-size: 19px; line-height: 1.35; }
.bl-rules li { padding: 1px 6px; border-radius: 6px; }
.bl-rules li.now { background: #fde68a; font-weight: 700; }
.bl-rules li.done { color: #64748b; }
.bl-state { margin: 8px 0 0; font-size: 18px; }
.bl-state code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.bl-msg { margin: 8px 0 0; font-size: 18px; line-height: 1.3; min-height: 3.9em; }
</style>
