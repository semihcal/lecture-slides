<script setup lang="ts">
// The Planet class as a blueprint. Each constructor call makes a box named by
// its variable (planet1, …) that holds only that object's instance variables;
// the methods are stored once, in the class, and every object finds them there.
// Calling a method highlights the method in the class and the object that is self.
// Values print as in Python 3.13 (week12-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const MAKE = [
  { v: 'planet1', code: "planet1 = Planet('Jupiter', 69911, 1.9E27, 7.78E8)", name: 'Jupiter', radius: '69911', mass: '1.9e+27', distance: '778000000.0' },
  { v: 'planet2', code: "planet2 = Planet('Mars', 3390, 6.4e23, 2.27E8)", name: 'Mars', radius: '3390', mass: '6.4e+23', distance: '227000000.0' },
  { v: 'planet3', code: "planet3 = Planet('Earth', 6371, 6.0E24, 1.50E8)", name: 'Earth', radius: '6371', mass: '6e+24', distance: '150000000.0' },
]
const CALLS = [
  { code: "planet1.setName('Jove')", obj: 0, set: 'Jove', method: 'setName' },
  { code: 'print(planet1.getName())', obj: 0, method: 'getName' },
  { code: 'print(planet2.getName())', obj: 1, method: 'getName' },
  { code: "planet3.setName('Terra')", obj: 2, set: 'Terra', method: 'setName' },
  { code: 'print(planet3.getName())', obj: 2, method: 'getName' },
]
const METHODS = [
  { id: '__init__', text: '__init__(self, name, radius, mass, distance)' },
  { id: 'getName', text: 'getName(self)' },
  { id: 'setName', text: 'setName(self, name)' },
]
const s = useSyncedState('classbuilder', { made: 0, names: ['Jupiter', 'Mars', 'Earth'], out: [] as string[], last: '' as string, self: -1, method: '' as string })

function make(i: number) { s.made = i + 1; s.last = MAKE[i].code; s.self = i; s.method = '__init__' }
function run(i: number) {
  const c = CALLS[i]
  if (c.obj >= s.made) return
  if (c.set) s.names = s.names.map((n, k) => (k === c.obj ? c.set! : n))
  else s.out = [...s.out, s.names[c.obj]]
  s.last = c.code
  s.self = c.obj
  s.method = c.method
}
function reset() { s.made = 0; s.names = ['Jupiter', 'Mars', 'Earth']; s.out = []; s.last = ''; s.self = -1; s.method = '' }
const message = computed(() => {
  if (!s.last) return 'The class is only a blueprint: it stores the methods, but no planet exists yet. Run the constructor to make an object.'
  const m = MAKE.findIndex(x => x.code === s.last)
  if (m >= 0) return `Python ran __init__() from the class with self = the new object, so self.name = name and the other lines filled a new box, stored in ${MAKE[m].v}. The box holds only data; its methods stay in the class.`
  const c = CALLS.find(x => x.code === s.last)!
  const v = MAKE[c.obj].v
  return c.set
    ? `${v} has no setName() of its own, so Python found it in the Planet class and ran it with self = ${v}. Only ${v}'s name changed, to '${c.set}'.`
    : `Python found getName() in the Planet class and ran it with self = ${v}, so it returned ${v}'s name, ${s.names[c.obj]}.`
})
</script>

<template>
  <div class="cb" @keydown.stop>
    <div class="cb-grid">
      <div class="cb-btns col">
        <button v-for="(m, i) in MAKE" :key="m.v" type="button" :disabled="s.made !== i" @click="make(i)"><code>{{ m.code }}</code></button>
      </div>
      <div class="cb-btns col">
        <button v-for="(c, i) in CALLS.slice(0, 3)" :key="c.code" type="button" :disabled="c.obj >= s.made" :class="{ on: s.last === c.code }" @click="run(i)"><code>{{ c.code }}</code></button>
      </div>
    </div>
    <div class="cb-btns">
      <button v-for="(c, i) in CALLS.slice(3)" :key="c.code" type="button" :disabled="c.obj >= s.made" :class="{ on: s.last === c.code }" @click="run(i + 3)"><code>{{ c.code }}</code></button>
      <button type="button" class="cb-reset" :disabled="!s.last" @click="reset">Start over</button>
      <span class="cb-out"><b>Output:</b> <code v-for="(o, i) in s.out" :key="i">{{ o }}</code></span>
    </div>

    <div class="cb-class">
      <div class="cb-ct">Planet class <span>(blueprint): methods are stored once, here</span></div>
      <div class="cb-cols">
        <div>
          <code v-for="mt in METHODS" :key="mt.id" class="cb-m" :class="{ on: s.method === mt.id }">{{ mt.text }}<span v-if="s.method === mt.id" class="cb-run"> ← running</span></code>
        </div>
        <div>
          <span class="cb-h">Each object gets its own:</span>
          <code>self.name, self.radius,</code>
          <code>self.mass, self.distance</code>
        </div>
      </div>
    </div>

    <div class="cb-objs">
      <div v-for="(m, i) in MAKE.slice(0, s.made)" :key="m.v" class="cb-obj" :class="{ self: s.self === i }">
        <div class="cb-ot"><code>{{ m.v }}</code><span v-if="s.self === i" class="cb-self">self</span><span class="cb-link" :class="{ on: s.self === i }">methods ↑</span></div>
        <code class="cb-row" :class="{ changed: s.names[i] !== m.name }">name = '{{ s.names[i] }}'</code>
        <code class="cb-row">radius = {{ m.radius }}</code>
        <code class="cb-row">mass = {{ m.mass }}</code>
        <code class="cb-row">distance = {{ m.distance }}</code>
      </div>
      <p v-if="!s.made" class="cb-none">No Planet objects yet. Each constructor call makes a box named by its variable.</p>
    </div>

    <p class="cb-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.cb { display: flex; flex-direction: column; gap: 6px; font-size: 18px; line-height: 1.27; margin-top: -10px; }
.cb code { background: transparent !important; font-size: 18px; white-space: pre; border-radius: 4px; padding: 0 2px !important; }
.cb-grid { display: flex; gap: 5px; }
.cb-btns.col { flex-direction: column; align-items: flex-start; flex-wrap: nowrap; }
.cb-btns { display: flex; flex-wrap: wrap; gap: 4px 5px; align-items: center; }
.cb-btns button { font-size: 18px; line-height: 1.35; padding: 0 9px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.cb-btns button code { padding: 0; }
.cb-btns button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.cb-btns button:disabled { opacity: 0.4; cursor: default; }
.cb-out { margin-left: 6px; }
.cb-out code { margin-right: 4px; font-weight: 700; }
.cb-class { position: relative; margin-top: 12px; border: 3px dashed var(--c-accent, #3730a3); border-radius: 12px; padding: 8px 12px 3px; background: #eef2ff; }
.cb-ct { position: absolute; top: -14px; left: 14px; padding: 0 6px; background: #f8fafc; line-height: 1.3; font-weight: 700; color: var(--c-accent, #3730a3); }
.cb-ct span, .cb-none, .cb-h { font-weight: 400; color: #475569; margin: 0; }
.cb-cols { display: grid; grid-template-columns: 545px 1fr; gap: 12px; }
.cb-cols > div { display: flex; flex-direction: column; }
.cb-class code { padding: 0 4px; }
.cb-class code.cb-m.on { background: #c7d2fe !important; font-weight: 700; }
.cb-run { color: var(--c-accent, #3730a3); }
.cb-objs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; min-height: 122px; }
.cb-none { grid-column: 1 / -1; }
.cb-obj { display: flex; flex-direction: column; border: 2px solid #c2410c; border-radius: 10px; padding: 1px 10px 3px; background: #fff7ed; }
.cb-obj.self { outline: 3px solid #d97706; background: #fef3c7; }
.cb-ot { display: flex; align-items: baseline; gap: 8px; border-bottom: 1px solid #fdba74; }
.cb-ot code { font-weight: 700; padding: 0; color: #9a3412; }
.cb-self { font-weight: 700; color: #b45309; }
.cb-link { margin-left: auto; color: #64748b; }
.cb-link.on { color: var(--c-accent, #3730a3); font-weight: 700; }
.cb-row { padding: 0 4px; }
.cb-row.changed { background: #fde68a !important; }
.cb-msg { margin: 0; min-height: 2.6em; font-size: 18px; }
</style>
