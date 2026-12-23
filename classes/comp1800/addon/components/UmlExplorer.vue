<script setup lang="ts">
// UML class diagrams for the ecosystem simulation's World, Bear and Fish
// classes (week13-1). Pick a class to see its three-section diagram; click a
// member to see what it stores or does, taken from the "knows" and "should be
// able to" lists in the lecture. Bear and Fish members the other class lacks
// are tagged.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

interface Cls { name: string; vars: [string, string][]; methods: [string, string][] }
const CLASSES: Cls[] = [
  {
    name: 'World',
    vars: [
      ['maxX', 'Its maximum x dimension: how many grid points across.'],
      ['maxY', 'Its maximum y dimension: how many grid points up.'],
      ['thingList', 'A list of all the lifeforms present inside it.'],
      ['grid', 'A grid (a list of lists) with the location of each lifeform; empty places hold None.'],
      ['turtle', 'The turtle that draws the grid lines.'],
      ['screen', 'The turtle screen, with world coordinates set to match maxX and maxY.'],
    ],
    methods: [
      ['draw()', 'Draws itself: the grid lines.'],
      ['getMaxX()', 'Returns its x dimension.'],
      ['getMaxY()', 'Returns its y dimension.'],
      ['addThing()', 'Adds a lifeform to a specific location.'],
      ['deleteThing()', 'Deletes a lifeform.'],
      ['moveThing()', 'Moves a lifeform to a new location in the grid.'],
      ['live()', 'Allows one randomly chosen lifeform to live for one time unit.'],
      ['emptyLocation()', 'Sees if a location is empty.'],
      ['lookAtLocation()', 'Returns the lifeform at a specific location (or None).'],
    ],
  },
  {
    name: 'Bear',
    vars: [
      ['x', 'Its x location in the world.'],
      ['y', 'Its y location in the world.'],
      ['world', 'The World it is inside of.'],
      ['breedTick', 'How long since it has bred.'],
      ['starveTick', 'How long since it has eaten.'],
      ['turtle', 'The turtle that shows the bear on the screen.'],
    ],
    methods: [
      ['getX()', 'Returns its x location.'],
      ['getY()', 'Returns its y location.'],
      ['setX()', 'Changes its x location (used by the World when it is added).'],
      ['setY()', 'Changes its y location (used by the World when it is added).'],
      ['setWorld()', 'Sets the World it belongs to.'],
      ['appear()', 'Shows up when it has been born.'],
      ['hide()', 'Hides when it has died.'],
      ['move()', 'Changes locations.'],
      ['live()', 'Lives for one time unit.'],
      ['tryToBreed()', 'A helper that live() uses to try to breed.'],
      ['tryToMove()', 'A helper that live() uses to try to move.'],
      ['tryToEat()', 'A helper that live() uses to try to eat.'],
    ],
  },
  {
    name: 'Fish',
    vars: [
      ['x', 'Its x location in the world.'],
      ['y', 'Its y location in the world.'],
      ['world', 'The World it is inside of.'],
      ['breedTick', 'How long since it has bred.'],
      ['turtle', 'The turtle that shows the fish on the screen.'],
    ],
    methods: [
      ['getX()', 'Returns its x location.'],
      ['getY()', 'Returns its y location.'],
      ['setX()', 'Changes its x location (used by the World when it is added).'],
      ['setY()', 'Changes its y location (used by the World when it is added).'],
      ['setWorld()', 'Sets the World it belongs to.'],
      ['appear()', 'Shows up when it has been born.'],
      ['hide()', 'Hides when it has died.'],
      ['move()', 'Changes locations.'],
      ['live()', 'Lives for one time unit.'],
      ['tryToMove()', 'A helper that live() uses to try to move.'],
    ],
  },
]

const s = useSyncedState('umlexplorer', { c: 0, m: '' })
const cls = computed(() => CLASSES[s.c])
const other = computed(() => (s.c === 1 ? CLASSES[2] : s.c === 2 ? CLASSES[1] : null))
function onlyHere(n: string) {
  const o = other.value
  if (!o) return false
  return ![...o.vars, ...o.methods].some(([k]) => k === n)
}
function pick(i: number) {
  s.c = i
  s.m = ''
}
const message = computed(() => {
  const c = cls.value
  if (!s.m) {
    const extra = s.c === 1 ? ' Members tagged "Bear only" are not in Fish.' : ''
    return `${c.name}: name on top, instance variables in the middle, methods at the bottom. Click a member to see what it is for.${extra}`
  }
  const isVar = c.vars.find(([k]) => k === s.m)
  const desc = (isVar ?? c.methods.find(([k]) => k === s.m))![1]
  return `${s.m} (${isVar ? 'instance variable' : 'method'}): ${desc}`
})
</script>

<template>
  <div class="ue" @keydown.stop>
    <div class="ue-tabs" role="group" aria-label="Class">
      <button v-for="(c, i) in CLASSES" :key="c.name" type="button" :class="{ on: s.c === i }" :aria-pressed="s.c === i" @click="pick(i)">{{ c.name }}</button>
    </div>
    <div class="ue-main">
      <div class="ue-box" role="group" :aria-label="`UML class diagram for ${cls.name}`">
        <div class="ue-name">{{ cls.name }}</div>
        <div class="ue-sec ue-vars">
          <button v-for="[k] in cls.vars" :key="k" type="button" :class="{ on: s.m === k }" @click="s.m = k">{{ k }}<span v-if="onlyHere(k)" class="ue-tag">{{ cls.name }} only</span></button>
        </div>
        <div class="ue-sec ue-methods">
          <button v-for="[k] in cls.methods" :key="k" type="button" :class="{ on: s.m === k }" @click="s.m = k">{{ k }}<span v-if="onlyHere(k)" class="ue-tag">{{ cls.name }} only</span></button>
        </div>
      </div>
      <div class="ue-side">
        <p class="ue-legend"><span class="ue-l1">top</span> class name<br><span class="ue-l2">middle</span> instance variables (what it knows)<br><span class="ue-l3">bottom</span> methods (what it can do)</p>
        <p class="ue-msg" aria-live="polite">{{ message }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ue { font-size: 20px; }
.ue-tabs { display: flex; gap: 8px; margin-bottom: 10px; }
.ue-tabs button { font-size: 18px; padding: 2px 14px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.ue-tabs button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.ue-main { display: grid; grid-template-columns: 470px 1fr; gap: 24px; align-items: start; }
.ue-box { border: 2px solid #334155; border-radius: 4px; background: #fff; }
.ue-name { text-align: center; font-weight: 700; padding: 4px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.ue-sec { padding: 4px 6px; }
.ue-sec button { display: block; }
.ue-methods { column-count: 2; column-gap: 8px; }
.ue-vars { border-bottom: 2px solid #334155; background: #fff7ed; }
.ue-sec button { text-align: left; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.2; padding: 0 6px; border: 2px solid transparent; border-radius: 6px; background: transparent; cursor: pointer; color: #0f172a; white-space: nowrap; }
.ue-sec button:hover, .ue-sec button:focus-visible { border-color: #cbd5e1; }
.ue-sec button.on { border-color: #b45309; background: #fde68a; font-weight: 700; }
.ue-tag { margin-left: 6px; font-family: var(--slidev-font-sans, sans-serif); font-size: 18px; color: #9a3412; font-weight: 400; }
.ue-side p { margin: 0 0 12px; }
.ue-legend { font-size: 18px; color: #475569; line-height: 1.5; }
.ue-l1, .ue-l2, .ue-l3 { display: inline-block; min-width: 70px; font-weight: 700; }
.ue-l1 { color: #3730a3; }
.ue-l2 { color: #9a3412; }
.ue-l3 { color: #0f172a; }
.ue-msg { font-size: 20px; line-height: 1.35; }
</style>
