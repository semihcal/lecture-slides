<script setup lang="ts">
// Steps through one fish's live() on a small 7 x 5 world (week13-2), following
// the rules of the lecture: count the fish in the eight neighbouring spaces;
// two or more -> the fish dies (deleteThing()); otherwise breedTick goes up by
// one, breedTick >= 12 -> tryToBreed(), then tryToMove(). tryToBreed() and
// tryToMove() pick random offsets (random.randrange(8)) until the location is
// inside the world, then act only if it is empty. The random numbers come from
// a seed kept in synced state, so both windows show the same run.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const MAX_X = 7
const MAX_Y = 5
const OFFSETS: [number, number][] = [[-1, 1], [0, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [0, -1], [1, -1]]

type Fish = { name: string; x: number; y: number; breedTick: number; child?: boolean }
const START: Fish[] = [
  { name: 'fish1', x: 1, y: 3, breedTick: 5 },
  { name: 'fish2', x: 2, y: 3, breedTick: 2 },
  { name: 'fish3', x: 1, y: 2, breedTick: 7 },
  { name: 'fish4', x: 4, y: 1, breedTick: 11 },
  { name: 'fish5', x: 6, y: 4, breedTick: 3 },
]
const CHOICES = ['fish1', 'fish4', 'fish5']
const RULES = [
  'Count the fish in the eight neighbouring spaces',
  'Two or more neighbouring fish: it dies',
  'Otherwise: breedTick goes up by one',
  'breedTick is 12 or more: tryToBreed()',
  'tryToMove()',
]

const s = useSyncedState('fishlive', { pick: 'fish4', stage: 0, seed: 7 })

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

type Ev = { rule: number; msg: string; fish: Fish[]; mark: [number, number][] }
const inside = (x: number, y: number) => x >= 0 && x < MAX_X && y >= 0 && y < MAX_Y

const events = computed<Ev[]>(() => {
  const r = rng(s.seed)
  let fish = START.map(f => ({ ...f }))
  const me = () => fish.find(f => f.name === s.pick)!
  const at = (x: number, y: number) => fish.find(f => f.x === x && f.y === y)
  const out: Ev[] = []
  const f0 = me()
  const nb = OFFSETS.map(([dx, dy]) => [f0.x + dx, f0.y + dy] as [number, number]).filter(([x, y]) => inside(x, y))
  const near = nb.filter(([x, y]) => at(x, y))
  const names = near.map(([x, y]) => at(x, y)!.name)
  out.push({ rule: 0, msg: `${s.pick} looks at its ${nb.length} neighbouring spaces inside the world: adjFish = ${near.length}${names.length ? ` (${names.join(', ')})` : ''}.`, fish: fish.map(f => ({ ...f })), mark: nb })
  if (near.length >= 2) {
    fish = fish.filter(f => f.name !== s.pick)
    out.push({ rule: 1, msg: `adjFish is ${near.length}, which is 2 or more, so ${s.pick} calls self.world.deleteThing(self) and disappears. Its live() ends here.`, fish: fish.map(f => ({ ...f })), mark: [] })
    return out
  }
  const old = f0.breedTick
  f0.breedTick += 1
  out.push({ rule: 2, msg: `adjFish is ${near.length}, less than 2, so the fish lives: breedTick goes from ${old} to ${f0.breedTick}.`, fish: fish.map(f => ({ ...f })), mark: [] })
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
  if (f0.breedTick >= 12) {
    const { nx, ny, tries } = tryPick()
    const head = `tryToBreed(): randrange(8) gave ${tries.join('; ')}.`
    if (!at(nx, ny)) {
      fish = [...fish, { name: 'child', x: nx, y: ny, breedTick: 0, child: true }]
      me().breedTick = 0
      out.push({ rule: 3, msg: `${head} (${nx}, ${ny}) is empty, so a new Fish is added there and breedTick is set to 0.`, fish: fish.map(f => ({ ...f })), mark: [[nx, ny]] })
    } else {
      out.push({ rule: 3, msg: `${head} (${nx}, ${ny}) is not empty, so no new fish this time; breedTick stays ${me().breedTick}.`, fish: fish.map(f => ({ ...f })), mark: [[nx, ny]] })
    }
  } else {
    out.push({ rule: 3, msg: `breedTick is ${f0.breedTick}, less than 12, so tryToBreed() is not called.`, fish: fish.map(f => ({ ...f })), mark: [] })
  }
  const { nx, ny, tries } = tryPick()
  const head = `tryToMove(): randrange(8) gave ${tries.join('; ')}.`
  if (!at(nx, ny)) {
    const ox = me().x
    const oy = me().y
    me().x = nx
    me().y = ny
    out.push({ rule: 4, msg: `${head} (${nx}, ${ny}) is empty, so ${s.pick} moves from (${ox}, ${oy}) to (${nx}, ${ny}).`, fish: fish.map(f => ({ ...f })), mark: [[nx, ny]] })
  } else {
    out.push({ rule: 4, msg: `${head} (${nx}, ${ny}) is not empty, so ${s.pick} stays where it is.`, fish: fish.map(f => ({ ...f })), mark: [[nx, ny]] })
  }
  return out
})

const cur = computed(() => (s.stage ? events.value[s.stage - 1] : null))
const fishNow = computed(() => (cur.value ? cur.value.fish : START))
const doneRules = computed(() => new Set(events.value.slice(0, s.stage).map(e => e.rule)))
const finished = computed(() => s.stage >= events.value.length)
const me = computed(() => fishNow.value.find(f => f.name === s.pick))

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
  const f = START.find(x => x.name === s.pick)!
  return `${s.pick} is at (${f.x}, ${f.y}) with breedTick ${f.breedTick}. Step runs ${s.pick}.live() one rule at a time.`
})

// drawing
const G = 50
const OX = 34
const OY = 40
const sx = (x: number) => OX + x * G
const sy = (y: number) => OY + (MAX_Y - 1 - y) * G
const tri = (x: number, y: number) => `${sx(x) + 14},${sy(y)} ${sx(x) - 10},${sy(y) - 11} ${sx(x) - 10},${sy(y) + 11}`
</script>

<template>
  <div class="fl" @keydown.stop>
    <div class="fl-btns" role="group" aria-label="Fish">
      <button v-for="n in CHOICES" :key="n" type="button" :class="{ on: s.pick === n }" :aria-pressed="s.pick === n" @click="choose(n)"><code>{{ n }}.live()</code></button>
      <button type="button" :disabled="finished" @click="step">Step</button>
      <button type="button" :disabled="s.stage === 0" @click="again">Start over</button>
    </div>
    <div class="fl-main">
      <svg :viewBox="`0 0 ${OX + (MAX_X - 0.4) * G} ${OY + MAX_Y * G - 10}`" class="fl-svg" role="img" :aria-label="`A 7 by 5 world with ${fishNow.length} fish`">
        <g stroke="#cbd5e1" stroke-width="2">
          <line v-for="y in MAX_Y" :key="'h' + y" :x1="sx(0)" :y1="sy(y - 1)" :x2="sx(MAX_X - 1)" :y2="sy(y - 1)" />
          <line v-for="x in MAX_X" :key="'v' + x" :x1="sx(x - 1)" :y1="sy(0)" :x2="sx(x - 1)" :y2="sy(MAX_Y - 1)" />
        </g>
        <g class="fl-axis">
          <text v-for="x in MAX_X" :key="'ax' + x" :x="sx(x - 1)" :y="sy(0) + 38" text-anchor="middle">{{ x - 1 }}</text>
          <text v-for="y in MAX_Y" :key="'ay' + y" :x="sx(0) - 24" :y="sy(y - 1) + 6" text-anchor="middle">{{ y - 1 }}</text>
        </g>
        <circle v-for="([x, y], i) in (cur ? cur.mark : [])" :key="'m' + i" :cx="sx(x)" :cy="sy(y)" r="19" class="fl-mark" />
        <g v-for="f in fishNow" :key="f.name">
          <polygon :points="tri(f.x, f.y)" :fill="f.name === s.pick ? '#2563eb' : f.child ? '#15803d' : '#94a3b8'" />
          <text v-if="f.name === s.pick || f.child" :x="sx(f.x)" :y="sy(f.y) - 16" text-anchor="middle" class="fl-name" :fill="f.child ? '#15803d' : '#2563eb'">{{ f.child ? 'new' : f.name }}</text>
        </g>
      </svg>
      <div class="fl-side">
        <ol class="fl-rules">
          <li v-for="(r, i) in RULES" :key="i" :class="{ now: cur && cur.rule === i, done: doneRules.has(i) && !(cur && cur.rule === i) }">{{ r }}</li>
        </ol>
        <p class="fl-state"><code>{{ s.pick }}</code>: <template v-if="me">at ({{ me.x }}, {{ me.y }}), breedTick = {{ me.breedTick }}</template><template v-else>removed from the world</template></p>
      </div>
    </div>
    <p class="fl-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.fl { font-size: 19px; }
.fl-btns { display: flex; flex-wrap: wrap; gap: 6px 8px; margin-bottom: 8px; }
.fl-btns button { font-size: 18px; padding: 1px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.fl-btns button code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.fl-btns button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.fl-btns button:disabled { opacity: 0.4; cursor: default; }
.fl-main { display: grid; grid-template-columns: 380px 1fr; gap: 20px; align-items: start; }
.fl-svg { width: 100%; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.fl-axis { font-size: 18px; fill: #64748b; }
.fl-mark { fill: #fde68a; stroke: #b45309; stroke-width: 2; }
.fl-name { font-size: 18px; font-weight: 700; }
.fl-rules { margin: 0; padding-left: 1.4em; font-size: 19px; line-height: 1.35; }
.fl-rules li { padding: 1px 6px; border-radius: 6px; }
.fl-rules li.now { background: #fde68a; font-weight: 700; }
.fl-rules li.done { color: #64748b; }
.fl-state { margin: 8px 0 0; font-size: 18px; }
.fl-state code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.fl-msg { margin: 8px 0 0; font-size: 18px; line-height: 1.3; min-height: 3.9em; }
</style>
