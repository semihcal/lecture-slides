<script setup lang="ts">
// What an object is: a Person object's state (instance variables name, age,
// job) and the methods that read or change it. Each button calls one method
// on the object and shows the result (week12-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const START = { name: 'Ada Park', age: 34, job: 'Engineer' }
const CALLS = [
  { code: 'person.getName()', kind: 'get', field: 'name' },
  { code: 'person.getJob()', kind: 'get', field: 'job' },
  { code: 'person.setAge(35)', kind: 'set', field: 'age', value: 35 },
  { code: 'person.setAge(40)', kind: 'set', field: 'age', value: 40 },
] as const
const s = useSyncedState('objectdiagram', { age: START.age, last: -1 })

const state = computed(() => ({ name: START.name, age: s.age, job: START.job }))
const show = (f: string) => (f === 'age' ? String(state.value.age) : `'${(state.value as Record<string, string | number>)[f]}'`)
function call(i: number) {
  const c = CALLS[i]
  if (c.kind === 'set') s.age = c.value
  s.last = i
}
const touched = computed(() => (s.last < 0 ? '' : CALLS[s.last].field))
const message = computed(() => {
  if (s.last < 0) return 'The object keeps its data (state) and the code that works with it (methods) together. Click a method to call it.'
  const c = CALLS[s.last]
  return c.kind === 'get'
    ? `${c.code} reads the instance variable ${c.field} and returns ${show(c.field)}. The state does not change.`
    : `${c.code} changes the instance variable age to ${c.value}. Only the method changed it; nothing outside the object touched age directly.`
})
</script>

<template>
  <div class="od" @keydown.stop>
    <div class="od-obj">
      <div class="od-title">Person object</div>
      <div class="od-inner">
        <div class="od-state">
          <div class="od-h">State <span>(Instance Variables)</span></div>
          <div v-for="f in ['name', 'age', 'job']" :key="f" class="od-var" :class="{ hit: touched === f }">
            <span class="od-name">{{ f }}</span><span class="od-val">{{ show(f) }}</span>
          </div>
        </div>
        <div class="od-methods">
          <div class="od-h">Code to Interact with the State <span>(Methods)</span></div>
          <button v-for="(c, i) in CALLS" :key="i" type="button" :class="{ on: s.last === i }" :aria-pressed="s.last === i" @click="call(i)"><code>{{ c.code.replace('person.', '') }}</code></button>
          <button type="button" class="od-reset" :disabled="s.last < 0 && s.age === 34" @click="s.age = 34; s.last = -1">Reset</button>
        </div>
      </div>
    </div>
    <p class="od-call"><code>{{ s.last < 0 ? 'person = Person(\'Ada Park\', 34, \'Engineer\')' : CALLS[s.last].code }}</code><span v-if="s.last >= 0 && CALLS[s.last].kind === 'get'" class="od-ret"> → returns {{ show(CALLS[s.last].field) }}</span></p>
    <p class="od-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.od { display: flex; flex-direction: column; gap: 8px; font-size: 20px; }
.od-obj { border: 3px solid #c2410c; border-radius: 14px; padding: 8px 14px 14px; background: #fff7ed; }
.od-title { font-weight: 700; color: #c2410c; margin-bottom: 6px; }
.od-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.od-h { font-weight: 700; margin-bottom: 6px; }
.od-h span { font-weight: 400; color: #64748b; font-size: 18px; }
.od-var { display: flex; gap: 12px; align-items: center; margin-bottom: 4px; padding: 2px 6px; border-radius: 8px; transition: background 0.3s; }
.od-var.hit { background: #fde68a; }
.od-name { width: 60px; font-family: var(--slidev-font-mono, monospace); color: #334155; }
.od-val { font-family: var(--slidev-font-mono, monospace); background: #fff; border: 2px solid var(--c-accent, #3730a3); border-radius: 6px; padding: 0 10px; min-width: 150px; }
.od-methods { display: flex; flex-wrap: wrap; gap: 6px; align-content: flex-start; }
.od-methods .od-h { width: 100%; }
.od-methods button { font-size: 18px; padding: 2px 14px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.od-methods button code { background: none; padding: 0; font-size: 18px; }
.od-methods button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.od-reset:disabled { opacity: 0.45; cursor: default; }
.od-call { margin: 0; }
.od-ret { color: #047857; font-weight: 700; }
.od-msg { margin: 0; min-height: 2.6em; }
</style>
