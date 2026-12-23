<script setup lang="ts">
// Data hiding in Python: a Planet whose instance variables start with __.
// Shows what is really stored in the object (name mangling to _Planet__name),
// the AttributeError for planet.__name, and the trap where planet.__name = 'Zeus'
// makes a new, separate variable. Outputs checked with Python 3.13 (week12-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const CMDS = [
  { id: 'get', code: 'print(planet.getName())' },
  { id: 'dunder', code: 'print(planet.__name)' },
  { id: 'mangled', code: 'print(planet._Planet__name)' },
  { id: 'set', code: "planet.setName('Saturn')" },
  { id: 'zeus', code: "planet.__name = 'Zeus'" },
]
type Line = { code: string, out: string, err: boolean }
const s = useSyncedState('hidingdemo', { name: 'Jupiter', zeus: false, log: [] as Line[], last: '' as string })

function run(id: string) {
  const c = CMDS.find(x => x.id === id)!
  let out = ''
  let err = false
  if (id === 'get') out = s.name
  else if (id === 'dunder') {
    if (s.zeus) out = 'Zeus'
    else { out = "AttributeError: 'Planet' object has no attribute '__name'"; err = true }
  }
  else if (id === 'mangled') out = s.name
  else if (id === 'set') s.name = 'Saturn'
  else if (id === 'zeus') s.zeus = true
  s.log = [...s.log, { code: c.code, out, err }].slice(-4)
  s.last = id
}
function reset() { s.name = 'Jupiter'; s.zeus = false; s.log = []; s.last = '' }

const message = computed(() => {
  switch (s.last) {
    case 'get': return `getName() is inside the class, so self.__name works there: it returns ${s.name}. Methods are the way in.`
    case 'dunder': return s.zeus
      ? "This prints Zeus, but that is the new variable made from outside, not the planet's real name, which getName() still returns."
      : 'Outside the class, Python finds no variable called __name in the object, so it stops with an AttributeError. The variable is hidden.'
    case 'mangled': return `Inside a class, Python renames self.__name to _Planet__name. Using that name from outside still works, so the hiding is a convention, not a lock.`
    case 'set': return "setName() runs inside the class, so self.__name = name changes _Planet__name to 'Saturn'. Mutators are the intended way to change hidden data."
    case 'zeus': return "No error: outside the class nothing is renamed, so this adds a brand-new variable called __name. The hidden _Planet__name is unchanged."
    default: return "The Planet's variables start with __. Inside the class Python stores them under new names, shown in the object on the right."
  }
})
</script>

<template>
  <div class="hd" @keydown.stop>
    <div class="hd-btns">
      <button v-for="c in CMDS" :key="c.id" type="button" :class="{ on: s.last === c.id }" @click="run(c.id)"><code>{{ c.code }}</code></button>
      <button type="button" :disabled="!s.last" @click="reset">Start over</button>
    </div>
    <div class="hd-main">
      <div class="hd-console">
        <div class="hd-h">Code run and output</div>
        <code class="hd-line">planet = Planet('Jupiter', 69911, 1.9E27, 7.78E8)</code>
        <template v-for="(l, i) in s.log" :key="i">
          <code class="hd-line">{{ l.code }}</code>
          <code v-if="l.out" class="hd-out" :class="{ err: l.err }">{{ l.out }}</code>
        </template>
      </div>
      <div class="hd-obj">
        <div class="hd-ot"><code>planet</code> <span>what Python really stores</span></div>
        <code class="hd-row" :class="{ hot: s.last === 'mangled' || s.last === 'set' || s.last === 'get' }">_Planet__name = '{{ s.name }}'</code>
        <code class="hd-row">_Planet__radius = 69911</code>
        <code class="hd-row">_Planet__mass = 1.9e+27</code>
        <code class="hd-row">_Planet__distance = 778000000.0</code>
        <code v-if="s.zeus" class="hd-row new" :class="{ hot: s.last === 'zeus' || s.last === 'dunder' }">__name = 'Zeus' <span>(new)</span></code>
      </div>
    </div>
    <p class="hd-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.hd { display: flex; flex-direction: column; gap: 10px; font-size: 18px; line-height: 1.3; }
.hd code { background: transparent !important; font-size: 18px; white-space: pre; padding: 0 3px !important; border-radius: 4px; }
.hd-btns { display: flex; flex-wrap: wrap; gap: 5px; }
.hd-btns button { font-size: 18px; line-height: 1.4; padding: 0 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.hd-btns button.on { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.hd-btns button:disabled { opacity: 0.4; cursor: default; }
.hd-main { display: grid; grid-template-columns: minmax(0, 1fr) 350px; gap: 16px; }
.hd-console { display: flex; flex-direction: column; border: 2px solid #cbd5e1; border-radius: 10px; padding: 4px 10px; background: #fff; min-height: 236px; }
.hd-h { color: #475569; font-weight: 600; }
.hd-line { color: #1e293b; white-space: pre-wrap !important; }
.hd-out { color: #047857; padding-left: 18px !important; }
.hd-out.err { color: #b91c1c; white-space: normal; }
.hd-obj { display: flex; flex-direction: column; border: 2px solid #c2410c; border-radius: 10px; padding: 4px 10px; background: #fff7ed; align-self: start; }
.hd-ot { border-bottom: 1px solid #fdba74; margin-bottom: 2px; }
.hd-ot code { font-weight: 700; color: #9a3412; }
.hd-ot span { color: #64748b; }
.hd-row.hot { background: #fde68a !important; }
.hd-row.new { color: #b91c1c; }
.hd-row.new span { font-family: var(--slidev-font-sans, sans-serif); }
.hd-msg { margin: 0; min-height: 2.6em; font-size: 19px; }
</style>
