<script setup lang="ts">
// Method lookup through inheritance (week13-3). A Car object is drawn with a
// Vehicle part inside it (a RocketCar has a Car part and a Vehicle part).
// Calling a method searches from the outside in: the first layer that has the
// method runs it; if no layer has it, Python raises AttributeError. Outputs and
// error messages come from running the lecture's classes in Python 3.13.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Layer = { cls: string; vars: string[]; methods: string[] }
const OBJECTS: Record<string, { make: string; layers: Layer[]; model: string }> = {
  car: {
    make: "car = Car('Camry')",
    model: 'Camry',
    layers: [
      { cls: 'Car', vars: ["model = 'Camry'"], methods: ['__init__()', 'getModel()', 'startEngine()'] },
      { cls: 'Vehicle', vars: [], methods: ['travel()'] },
    ],
  },
  rocket: {
    make: 'rocket = RocketCar()',
    model: 'Rocket Car',
    layers: [
      { cls: 'RocketCar', vars: [], methods: ['__init__()', 'fireRockets()'] },
      { cls: 'Car', vars: ["model = 'Rocket Car'"], methods: ['__init__()', 'getModel()', 'startEngine()'] },
      { cls: 'Vehicle', vars: [], methods: ['travel()'] },
    ],
  },
}
const CALLS = ['getModel()', 'startEngine()', 'travel()', 'fireRockets()']
const COLORS = ['#c2410c', '#3730a3', '#0f766e']

const s = useSyncedState('methodlookup', { obj: 'car', call: '' })
const o = computed(() => OBJECTS[s.obj])

function code(call: string) {
  const v = s.obj
  if (call === 'getModel()') return `print(${v}.getModel())`
  if (call === 'travel()') return `${v}.travel('New York City')`
  return `${v}.${call}`
}
function output(call: string) {
  if (call === 'getModel()') return o.value.model
  if (call === 'startEngine()') return 'Vrooooom!'
  if (call === 'travel()') return 'Traveling to New York City'
  return 'Rockets firing!'
}
// index of the layer that has the method, or -1
const found = computed(() => (s.call ? o.value.layers.findIndex(l => l.methods.includes(s.call)) : -2))
function state(k: number) {
  if (found.value === -2) return ''
  if (found.value === -1) return 'miss'
  if (k < found.value) return 'miss'
  if (k === found.value) return 'hit'
  return ''
}
const outerCls = computed(() => o.value.layers[0].cls)
const message = computed(() => {
  if (!s.call) return `${o.value.make}: the object is drawn from the outside in, one layer per class. Pick a method to call.`
  const f = found.value
  if (f === -1) return `${o.value.layers.map(l => l.cls).join(', then ')}: no layer has ${s.call}, so Python stops with AttributeError: '${outerCls.value}' object has no attribute '${s.call.replace('()', '')}'.`
  const skipped = o.value.layers.slice(0, f).map(l => l.cls)
  const where = o.value.layers[f].cls
  return `${skipped.length ? `Not in ${skipped.join(' or ')}; found` : 'Found'} in the ${where} layer${skipped.length ? `, ${f === 1 ? 'one layer' : 'two layers'} further in` : ', the outermost one'}, so ${where}'s ${s.call} runs. Output: ${output(s.call)}`
})
function pickObj(k: string) {
  s.obj = k
  s.call = ''
}
</script>

<template>
  <div class="ml" @keydown.stop>
    <div class="ml-btns" role="group" aria-label="Object">
      <button v-for="(v, k) in OBJECTS" :key="k" type="button" :class="{ on: s.obj === k }" :aria-pressed="s.obj === k" @click="pickObj(k)"><code>{{ v.make }}</code></button>
    </div>
    <div class="ml-main">
      <div class="ml-obj" role="img" :aria-label="`${o.make}, drawn as nested layers`">
        <div class="ml-layer" :style="{ '--lc': COLORS[0] }" :class="state(0)">
          <div class="ml-head"><span class="ml-cls">{{ o.layers[0].cls }}</span><span v-if="state(0) === 'miss'" class="ml-tag">not here</span><span v-else-if="state(0) === 'hit'" class="ml-tag hit">found</span></div>
          <div class="ml-mem"><code v-for="v in o.layers[0].vars" :key="v" class="var">{{ v }}</code><code v-for="m in o.layers[0].methods" :key="m" :class="{ run: state(0) === 'hit' && m === s.call }">{{ m }}</code></div>
          <div class="ml-layer" :style="{ '--lc': COLORS[1] }" :class="state(1)">
            <div class="ml-head"><span class="ml-cls">{{ o.layers[1].cls }}</span><span v-if="state(1) === 'miss'" class="ml-tag">not here</span><span v-else-if="state(1) === 'hit'" class="ml-tag hit">found</span></div>
            <div class="ml-mem"><code v-for="v in o.layers[1].vars" :key="v" class="var">{{ v }}</code><code v-for="m in o.layers[1].methods" :key="m" :class="{ run: state(1) === 'hit' && m === s.call }">{{ m }}</code></div>
            <div v-if="o.layers[2]" class="ml-layer" :style="{ '--lc': COLORS[2] }" :class="state(2)">
              <div class="ml-head"><span class="ml-cls">{{ o.layers[2].cls }}</span><span v-if="state(2) === 'miss'" class="ml-tag">not here</span><span v-else-if="state(2) === 'hit'" class="ml-tag hit">found</span></div>
              <div class="ml-mem"><code v-for="m in o.layers[2].methods" :key="m" :class="{ run: state(2) === 'hit' && m === s.call }">{{ m }}</code></div>
            </div>
          </div>
        </div>
      </div>
      <div class="ml-side">
        <div class="ml-calls" role="group" aria-label="Method to call">
          <button v-for="c in CALLS" :key="c" type="button" :class="{ on: s.call === c }" @click="s.call = c"><code>{{ code(c) }}</code></button>
        </div>
        <p v-if="s.call" class="ml-out" :class="{ err: found === -1 }">{{ found === -1 ? `AttributeError: '${outerCls}' object has no attribute '${s.call.replace('()', '')}'` : output(s.call) }}</p>
      </div>
    </div>
    <p class="ml-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.ml { font-size: 19px; }
.ml-btns { display: flex; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
.ml-btns button, .ml-calls button { white-space: nowrap; font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; text-align: left; }
.ml-btns button code, .ml-calls button code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.ml-btns button.on, .ml-calls button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.ml-main { display: grid; grid-template-columns: 1fr 390px; gap: 20px; align-items: start; }
.ml-obj { }
.ml-layer { border: 3px solid var(--lc); border-radius: 10px; padding: 4px 12px 8px; background: #fff; }
.ml-layer .ml-layer { margin-top: 6px; }
.ml-head { display: flex; gap: 10px; align-items: baseline; }
.ml-cls { font-weight: 700; color: var(--lc); font-size: 20px; }
.ml-tag { font-size: 18px; color: #64748b; }
.ml-tag.hit { color: #15803d; font-weight: 700; }
.ml-layer.miss { background: #f1f5f9; }
.ml-layer.miss > .ml-head, .ml-layer.miss > .ml-mem { opacity: 0.75; }
.ml-layer.hit { background: #f0fdf4; }
.ml-mem { display: flex; flex-wrap: wrap; gap: 2px 18px; }
.ml-mem code { background: transparent !important; padding: 0 4px !important; font-size: 18px; border-radius: 4px; }
.ml-mem code.var { color: #9a3412; }
.ml-mem code.run { background: #bbf7d0 !important; outline: 2px solid #15803d; font-weight: 700; }
.ml-calls { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.ml-out { margin: 10px 0 0; font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: #0f172a; }
.ml-out.err { color: #b91c1c; }
.ml-msg { margin: 10px 0 0; font-size: 18px; line-height: 1.3; min-height: 2.6em; }
</style>
