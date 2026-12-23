<script setup lang="ts">
// Draws the lecture's recursive turtle functions one call at a time:
// tree(yertle, trunkLength) and nestedSquares(yertle, side). The turtle moves
// are simulated exactly as the Python code makes them (forward, right(30),
// left(60), ...), so the drawing matches what the turtle draws (week11-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Seg = { x1: number; y1: number; x2: number; y2: number; depth: number }
type Call = { label: string; depth: number; segs: Seg[] }

const s = useSyncedState('treedrawer', { mode: 'tree' as 'tree' | 'squares', size: 100, shrink: 15, step: 0 })

const OPTIONS = {
  tree: { sizes: [40, 70, 100], shrinks: [10, 15, 20], name: 'trunkLength', base: 5 },
  squares: { sizes: [100, 200], shrinks: [5, 10, 20], name: 'side', base: 1 },
}

const calls = computed<Call[]>(() => {
  const out: Call[] = []
  let x = 0
  let y = 0
  let h = s.mode === 'tree' ? 90 : 0
  const fwd = (d: number, depth: number, segs: Seg[] | null) => {
    const nx = x + d * Math.cos((h * Math.PI) / 180)
    const ny = y + d * Math.sin((h * Math.PI) / 180)
    if (segs) segs.push({ x1: x, y1: -y, x2: nx, y2: -ny, depth })
    x = nx; y = ny
  }
  if (s.mode === 'tree') {
    const tree = (len: number, depth: number) => {
      if (len >= 5) {
        const c: Call = { label: `tree(yertle, ${len})`, depth, segs: [] }
        out.push(c)
        fwd(len, depth, c.segs)
        h -= 30; tree(len - s.shrink, depth + 1)
        h += 60; tree(len - s.shrink, depth + 1)
        h -= 30; fwd(-len, depth, null)
      }
    }
    tree(s.size, 0)
  } else {
    const nested = (side: number, depth: number) => {
      if (side >= 1) {
        const c: Call = { label: `nestedSquares(yertle, ${side})`, depth, segs: [] }
        out.push(c)
        for (let i = 0; i < 4; i++) { fwd(side, depth, c.segs); h -= 90 }
        nested(side - s.shrink, depth + 1)
      }
    }
    nested(s.size, 0)
  }
  return out
})
const view = computed(() => {
  const all = calls.value.flatMap(c => c.segs)
  const xs = all.flatMap(g => [g.x1, g.x2])
  const ys = all.flatMap(g => [g.y1, g.y2])
  const pad = 10
  const minX = Math.min(...xs) - pad
  const minY = Math.min(...ys) - pad
  return `${minX} ${minY} ${Math.max(...xs) - minX + pad} ${Math.max(...ys) - minY + pad}`
})
const shown = computed(() => calls.value.slice(0, s.step).flatMap(c => c.segs))
const current = computed(() => (s.step === 0 ? null : calls.value[s.step - 1]))
const turtle = computed(() => {
  const segs = shown.value
  if (!segs.length) return { x: 0, y: 0 }
  const g = segs[segs.length - 1]
  return { x: g.x2, y: g.y2 }
})
const width = computed(() => {
  const v = view.value.split(' ').map(Number)
  return Math.max(v[2], v[3]) / 160
})
function color(d: number) {
  if (s.mode === 'squares') return d % 2 ? '#c2410c' : '#3730a3'
  return d < 2 ? '#78350f' : d < 4 ? '#a16207' : '#15803d'
}
function setMode(m: 'tree' | 'squares') { s.mode = m; s.size = m === 'tree' ? 100 : 200; s.shrink = m === 'tree' ? 15 : 5; s.step = 0 }
function setSize(v: number) { s.size = v; s.step = 0 }
function setShrink(v: number) { s.shrink = v; s.step = 0 }
const maxDepth = computed(() => Math.max(...calls.value.map(c => c.depth)) + 1)
const message = computed(() => {
  const N = calls.value.length
  if (s.step === 0) return `${N} calls will draw something, ${maxDepth.value} levels deep. Click Next call to start.`
  const c = current.value!
  const what = s.mode === 'tree' ? 'draws its trunk' : 'draws its square'
  return `Call ${s.step} of ${N}: ${c.label}, at level ${c.depth + 1} of ${maxDepth.value}, ${what}.` + (s.step === N ? ' Every call has drawn; the rest reach the base case and do nothing.' : '')
})
</script>

<template>
  <div class="td" @keydown.stop>
    <div class="td-left">
      <svg :viewBox="view" class="td-svg" role="img" :aria-label="`Drawing after ${s.step} calls`">
        <line v-for="(g, i) in shown" :key="i" :x1="g.x1" :y1="g.y1" :x2="g.x2" :y2="g.y2" :stroke="color(g.depth)" :stroke-width="s.mode === 'tree' ? Math.max(width, (maxDepth - g.depth) * width * 0.7) : width" stroke-linecap="round" />
        <circle :cx="turtle.x" :cy="turtle.y" :r="width * 3" fill="#16a34a" stroke="#fff" :stroke-width="width" />
      </svg>
    </div>
    <div class="td-right">
      <div class="td-row" role="group" aria-label="Function">
        <button type="button" :class="{ on: s.mode === 'tree' }" @click="setMode('tree')"><code>tree()</code></button>
        <button type="button" :class="{ on: s.mode === 'squares' }" @click="setMode('squares')"><code>nestedSquares()</code></button>
      </div>
      <div class="td-row">
        <span class="td-lab"><code>{{ OPTIONS[s.mode].name }}</code></span>
        <button v-for="v in OPTIONS[s.mode].sizes" :key="v" type="button" :class="{ on: s.size === v }" @click="setSize(v)">{{ v }}</button>
      </div>
      <div class="td-row">
        <span class="td-lab">shorter by</span>
        <button v-for="v in OPTIONS[s.mode].shrinks" :key="v" type="button" :class="{ on: s.shrink === v }" @click="setShrink(v)">{{ v }}</button>
      </div>
      <div class="td-row">
        <button type="button" class="go" :disabled="s.step >= calls.length" @click="s.step++">Next call ▶</button>
        <button type="button" class="go" :disabled="s.step >= calls.length" @click="s.step = Math.min(calls.length, s.step + 10)">+10 calls</button>
      </div>
      <div class="td-row">
        <button type="button" class="go" :disabled="s.step >= calls.length" @click="s.step = calls.length">Draw all</button>
        <button type="button" class="go" :disabled="s.step === 0" @click="s.step = 0">Clear</button>
      </div>
      <p class="td-call"><code>{{ current ? current.label : s.mode === 'tree' ? `tree(yertle, ${s.size})` : `nestedSquares(yertle, ${s.size})` }}</code></p>
      <p class="td-msg" aria-live="polite">{{ message }}</p>
    </div>
  </div>
</template>

<style scoped>
.td { display: grid; grid-template-columns: 1fr 400px; gap: 22px; font-size: 18px; }
.td-svg { width: 100%; height: 400px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.td-right { display: flex; flex-direction: column; gap: 8px; }
.td-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.td-row button { font-size: 18px; padding: 1px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.td-row button code { background: none; padding: 0; font-size: 18px; }
.td-row button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.td-row button:disabled { opacity: 0.45; cursor: default; }
.td-row button.go { font-weight: 700; }
.td-lab { font-weight: 700; color: var(--c-accent, #3730a3); min-width: 120px; }
.td-lab code { background: none; padding: 0; color: inherit; font-size: 18px; }
.td-call { margin: 4px 0 0; }
.td-call code { font-size: 18px; }
.td-msg { margin: 0; min-height: 4em; }
</style>
