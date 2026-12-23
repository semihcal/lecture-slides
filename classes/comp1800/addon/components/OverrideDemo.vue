<script setup lang="ts">
// Overriding makeNoise() (week13-3). Mammal has makeNoise() printing 'Grunt!';
// Dog, Cat and Human override it. Calling makeNoise() on an object runs the
// version in its own class if there is one, otherwise the Mammal version.
// "Remove Dog's makeNoise()" shows what happens without the override.
// Outputs come from running the lecture's classes in Python 3.13.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const CLASSES = [
  { name: 'Dog', noise: 'Woof' },
  { name: 'Cat', noise: 'Meow' },
  { name: 'Human', noise: 'Hello' },
]
const OBJECTS = ['Mammal', 'Dog', 'Cat', 'Human']

const s = useSyncedState('overridedemo', { obj: '', dogOverride: true })

const has = (c: string) => c !== 'Dog' || s.dogOverride
// which class's makeNoise() runs
const ran = computed(() => {
  if (!s.obj) return ''
  if (s.obj === 'Mammal') return 'Mammal'
  return has(s.obj) ? s.obj : 'Mammal'
})
const out = computed(() => {
  if (!ran.value) return ''
  return ran.value === 'Mammal' ? 'Grunt!' : CLASSES.find(c => c.name === ran.value)!.noise
})
const message = computed(() => {
  if (!s.obj) return 'Pick an object and call its makeNoise(). Each class box shows the methods written in that class.'
  if (s.obj === 'Mammal') return 'A Mammal object uses the makeNoise() written in Mammal.'
  if (ran.value === s.obj) return `${s.obj} has its own makeNoise(), so it overrides Mammal's: Python finds ${s.obj}'s version first and never looks in Mammal.`
  return `${s.obj} has no makeNoise() of its own now, so Python looks in its parent class, Mammal, and runs that version.`
})
function toggleDog() {
  s.dogOverride = !s.dogOverride
  s.obj = ''
}
</script>

<template>
  <div class="od" @keydown.stop>
    <div class="od-tree" role="img" aria-label="The Mammal class and its subclasses Dog, Cat and Human">
      <div class="od-box parent" :class="{ ran: ran === 'Mammal' }">
        <code class="od-h">class Mammal:</code>
        <code class="od-m">def makeNoise(self):<br>&nbsp;&nbsp;&nbsp;&nbsp;print('Grunt!')</code>
      </div>
      <svg class="od-lines" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
        <line x1="300" y1="0" x2="300" y2="18" /><line x1="100" y1="18" x2="500" y2="18" />
        <line x1="100" y1="18" x2="100" y2="40" /><line x1="300" y1="18" x2="300" y2="40" /><line x1="500" y1="18" x2="500" y2="40" />
      </svg>
      <div class="od-kids">
        <div v-for="c in CLASSES" :key="c.name" class="od-box" :class="{ ran: ran === c.name, picked: s.obj === c.name }">
          <code class="od-h">class {{ c.name }}(Mammal):</code>
          <code v-if="has(c.name)" class="od-m">def makeNoise(self):<br>&nbsp;&nbsp;&nbsp;&nbsp;print('{{ c.noise }}')</code>
          <span v-else class="od-none">no makeNoise() of its own</span>
        </div>
      </div>
    </div>
    <div class="od-btns" role="group" aria-label="Object">
      <button v-for="n in OBJECTS" :key="n" type="button" :class="{ on: s.obj === n }" @click="s.obj = n"><code>{{ n }}().makeNoise()</code></button>
      <button type="button" class="od-toggle" @click="toggleDog">{{ s.dogOverride ? "Remove Dog's makeNoise()" : "Put Dog's makeNoise() back" }}</button>
    </div>
    <p class="od-msg" aria-live="polite"><strong v-if="out" class="od-out">{{ out }}</strong>{{ message }}</p>
  </div>
</template>

<style scoped>
.od { font-size: 19px; }
.od-tree { display: flex; flex-direction: column; align-items: center; }
.od-box { border: 2px solid #94a3b8; border-radius: 8px; background: #fff; padding: 6px 12px; display: flex; flex-direction: column; min-height: 96px; }
.od-box.parent { width: 300px; min-height: 0; }
.od-box.ran { border-color: #15803d; background: #f0fdf4; box-shadow: 0 0 0 2px #15803d; }
.od-box.picked:not(.ran) { border-color: #3730a3; border-style: dashed; }
.od-h { background: transparent !important; padding: 0 !important; font-size: 18px; font-weight: 700; color: #3730a3; }
.od-m { background: transparent !important; padding: 0 !important; font-size: 18px; margin-top: 4px; }
.od-none { font-size: 18px; color: #64748b; font-style: italic; margin-top: 4px; }
.od-lines { width: 600px; height: 30px; }
.od-lines line { stroke: #94a3b8; stroke-width: 2; }
.od-kids { display: grid; grid-template-columns: repeat(3, 270px); gap: 24px; }
.od-btns { display: flex; flex-wrap: wrap; gap: 6px 8px; margin-top: 14px; }
.od-btns button { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.od-btns button code { background: transparent !important; padding: 0 !important; font-size: 18px; }
.od-btns button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.od-btns .od-toggle { border-style: dashed; }
.od-msg { margin: 10px 0 0; font-size: 18px; line-height: 1.3; min-height: 2.6em; }
.od-out { font-family: var(--slidev-font-mono, monospace); margin-right: 10px; color: #15803d; }
</style>
