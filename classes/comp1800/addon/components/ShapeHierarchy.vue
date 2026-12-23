<script setup lang="ts">
// The shapes inheritance hierarchy (week14-1) drawn as a UML diagram, with
// arrows from each child to its parent. Clicking a class lists every member an
// object of that class has, each tagged with the class it comes from; draw()
// methods that replace GeometricObject's are marked as overrides.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Cls = { name: string; parent: string | null; vars: string[]; methods: string[]; x: number; y: number; written: boolean }
const CLASSES: Cls[] = [
  { name: 'GeometricObject', parent: null, vars: ['lineColor', 'lineWidth'], methods: ['getColor()', 'getWidth()', 'setColor()', 'setWidth()', 'draw()'], x: 210, y: 16, written: true },
  { name: 'Line', parent: 'GeometricObject', vars: ['start', 'end'], methods: ['getStart()', 'getEnd()', 'draw()'], x: 0, y: 140, written: true },
  { name: 'Point', parent: 'GeometricObject', vars: ['x', 'y'], methods: ['getCoordinate()', 'getX()', 'getY()', 'draw()'], x: 200, y: 140, written: true },
  { name: 'Shape', parent: 'GeometricObject', vars: ['fillColor'], methods: ['getFillColor()', 'setFillColor()'], x: 420, y: 76, written: true },
  { name: 'Polygon', parent: 'Shape', vars: [], methods: [], x: 420, y: 166, written: false },
  { name: 'Rectangle', parent: 'Polygon', vars: ['lowerLeft', 'upperRight'], methods: ['getLowerLeft()', 'getUpperRight()', 'draw()'], x: 225, y: 262, written: true },
  { name: 'Triangle', parent: 'Polygon', vars: [], methods: [], x: 420, y: 262, written: false },
]
const W = 190
const H = 46
const byName = (n: string) => CLASSES.find(c => c.name === n)!

const s = useSyncedState('shapehierarchy', { pick: '' })

const chain = computed(() => {
  const out: Cls[] = []
  let c: Cls | null = s.pick ? byName(s.pick) : null
  while (c) {
    out.push(c)
    c = c.parent ? byName(c.parent) : null
  }
  return out
})
type Row = { m: string; from: string; note: string }
const rows = computed<Row[]>(() => {
  const seen = new Set<string>()
  const out: Row[] = []
  for (const c of chain.value) {
    for (const m of [...c.vars, ...c.methods]) {
      if (seen.has(m)) {
        const r = out.find(x => x.m === m)!
        r.note = `overrides ${c.name}'s`
        continue
      }
      seen.add(m)
      out.push({ m, from: c.name, note: '' })
    }
  }
  return out
})
// the same members grouped by the class they come from (one line or two each)
const groups = computed(() => chain.value
  .map(c => ({ from: c.name, own: c.name === s.pick, items: rows.value.filter(r => r.from === c.name) }))
  .filter(g => g.items.length))
const message = computed(() => {
  if (!s.pick) return 'Click a class. Each arrow points from a child class to its parent, as the UML standard draws inheritance.'
  const c = byName(s.pick)
  const path = chain.value.map(x => x.name).join(' → ')
  return `A ${c.name} object has everything along ${path}.`
})
// arrow from the top of the child to the bottom of the parent
function arrow(c: Cls) {
  const p = byName(c.parent!)
  const x1 = c.x + W / 2
  const y1 = c.y
  const x2 = p.x + W / 2
  const y2 = p.y + H
  return { x1, y1, x2, y2 }
}
const inChain = (n: string) => chain.value.some(c => c.name === n)
</script>

<template>
  <div class="sh" @keydown.stop>
    <svg viewBox="0 0 612 312" class="sh-svg" role="group" aria-label="Inheritance hierarchy of the shape classes">
      <defs>
        <marker id="sh-tri" viewBox="0 0 10 10" refX="10" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto">
          <path d="M0,0 L10,5 L0,10 Z" fill="#fff" stroke="#334155" stroke-width="1.2" />
        </marker>
      </defs>
      <line v-for="c in CLASSES.filter(x => x.parent)" :key="'a' + c.name" v-bind="arrow(c)" :stroke="inChain(c.name) && inChain(c.parent!) ? '#c2410c' : '#64748b'" stroke-width="2.5" marker-end="url(#sh-tri)" />
      <g v-for="c in CLASSES" :key="c.name" class="sh-node" :class="{ on: s.pick === c.name, chain: inChain(c.name)}" tabindex="0" role="button" :aria-pressed="s.pick === c.name" :aria-label="c.name" @click="s.pick = c.name" @keydown.enter="s.pick = c.name">
        <rect :x="c.x" :y="c.y" :width="W" :height="H" rx="6" />
        <text :x="c.x + W / 2" :y="c.y + 30" text-anchor="middle">{{ c.name }}</text>
      </g>
    </svg>
    <div class="sh-side">
      <p class="sh-msg" aria-live="polite">{{ message }}</p>
      <div v-for="g in groups" :key="g.from" class="sh-group" :class="{ own: g.own }">
        <div class="sh-from">{{ g.own ? `Own (written in ${g.from})` : `Inherited from ${g.from}` }}</div>
        <div class="sh-items"><span v-for="r in g.items" :key="r.m" class="sh-item"><code>{{ r.m }}</code><span v-if="r.note" class="sh-note"> ({{ r.note }})</span></span></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sh { display: grid; grid-template-columns: 470px 1fr; gap: 20px; align-items: start; font-size: 19px; }
.sh-svg { width: 100%; }
.sh-node { cursor: pointer; }
.sh-node rect { fill: #fff; stroke: #334155; stroke-width: 2; }
.sh-node text { font-family: var(--slidev-font-mono, monospace); font-size: 21px; fill: #0f172a; }
.sh-node.chain rect { fill: #fff7ed; stroke: #c2410c; }
.sh-node.on rect { fill: #fde68a; stroke: #b45309; stroke-width: 3; }
.sh-node:focus { outline: none; }
.sh-node:focus rect { stroke: #3730a3; stroke-width: 3; }
.sh-msg { margin: 0 0 8px; font-size: 18px; line-height: 1.3; }
.sh-group { border-left: 4px solid #94a3b8; padding: 2px 0 2px 10px; margin: 0 0 8px; }
.sh-group.own { border-left-color: #b45309; background: #fffbeb; }
.sh-from { font-size: 18px; font-weight: 700; color: #334155; }
.sh-items { display: flex; flex-wrap: wrap; gap: 0 16px; line-height: 1.35; }
.sh-item code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.sh-note { font-weight: 400; color: #9a3412; }
</style>
