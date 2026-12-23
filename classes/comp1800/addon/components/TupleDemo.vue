<script setup lang="ts">
// Tuples: things = (4, 'wombat', 2.9) with things[0..3] (the last one is the
// real IndexError) and things[0] = 5 (the real TypeError), then the sounds
// dictionary: for pair in sounds.items(), pair[0] / pair[1], and
// list(sounds.items()). Outputs from Python 3.13 (week09-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const ACTIONS = [
  { code: 'print(things[0])', out: '4', ok: true, msg: 'Index 0 is the first item, as in a list.' },
  { code: 'print(things[1])', out: 'wombat', ok: true, msg: 'A tuple can mix types: this item is a string.' },
  { code: 'print(things[2])', out: '2.9', ok: true, msg: 'Index 2 is the last of the three items.' },
  { code: 'print(things[3])', out: 'IndexError: tuple index out of range', ok: false, msg: 'There is no fourth item, exactly as with a list.' },
  { code: 'things[0] = 5', out: "TypeError: 'tuple' object does not support item assignment", ok: false, msg: 'This is the difference from a list: a tuple cannot be changed.' },
  { code: 'print(things)', out: "(4, 'wombat', 2.9)", ok: true, msg: 'Python prints a tuple in parentheses.' },
]
const PAIRS: [number, string][] = [[1, 'Do'], [2, 'Re'], [3, 'Mi']]
const s = useSyncedState('tupledemo', { a: -1, pair: -1, part: -1, asList: false })

const act = computed(() => (s.a >= 0 ? ACTIONS[s.a] : null))
function pickPair(i: number) { s.pair = i; s.part = -1; s.asList = false }
const fmt = (p: [number, string]) => `(${p[0]}, '${p[1]}')`
const pairOut = computed(() => {
  if (s.asList) return `[${PAIRS.map(fmt).join(', ')}]`
  if (s.pair < 0) return ''
  if (s.part < 0) return fmt(PAIRS[s.pair])
  return String(PAIRS[s.pair][s.part])
})
const pairCode = computed(() => {
  if (s.asList) return 'print(list(sounds.items()))'
  if (s.pair < 0) return ''
  return s.part < 0 ? 'print(pair)' : `print(pair[${s.part}])`
})
</script>

<template>
  <div class="td" @keydown.stop>
    <div class="td-box">
      <div class="td-cap"><code>things = (4, 'wombat', 2.9)</code></div>
      <div class="td-btns" role="group" aria-label="Statements using things">
        <button v-for="(x, i) in ACTIONS" :key="i" type="button" :class="{ on: s.a === i }" :aria-pressed="s.a === i" @click="s.a = i"><code>{{ x.code }}</code></button>
      </div>
      <div class="td-out" :class="act ? (act.ok ? 'ok' : 'err') : ''">
        <code>{{ act ? act.out : 'Pick a statement.' }}</code>
      </div>
      <p v-if="act" class="td-note">{{ act.msg }}</p>
    </div>

    <div class="td-box">
      <div class="td-cap"><code>sounds = {1: 'Do', 2: 'Re', 3: 'Mi'}</code> &nbsp; <code>for pair in sounds.items():</code></div>
      <div class="td-btns" role="group" aria-label="Pairs from sounds.items()">
        <span class="td-k">pair =</span>
        <button v-for="(p, i) in PAIRS" :key="i" type="button" :class="{ on: s.pair === i && !s.asList }" :aria-pressed="s.pair === i && !s.asList" @click="pickPair(i)"><code>{{ fmt(p) }}</code></button>
        <span class="td-sep" />
        <button type="button" :disabled="s.pair < 0 || s.asList" :class="{ on: s.part === 0 }" @click="s.part = 0"><code>pair[0]</code></button>
        <button type="button" :disabled="s.pair < 0 || s.asList" :class="{ on: s.part === 1 }" @click="s.part = 1"><code>pair[1]</code></button>
        <span class="td-sep" />
        <button type="button" :class="{ on: s.asList }" :aria-pressed="s.asList" @click="s.asList = true"><code>list(sounds.items())</code></button>
      </div>
      <div class="td-out" :class="pairOut ? 'ok' : ''">
        <code v-if="pairCode" class="td-code">{{ pairCode }}</code>
        <code>{{ pairOut || 'Pick a pair.' }}</code>
      </div>
    </div>
    <p class="td-msg" aria-live="polite">{{ act ? `${act.code}: ${act.out}` : '' }} {{ pairCode ? `${pairCode}: ${pairOut}` : '' }}</p>
  </div>
</template>

<style scoped>
.td { display: flex; flex-direction: column; gap: 10px; font-size: 18px; }
.td-box { border: 2px solid #e2e8f0; border-radius: 8px; padding: 6px 12px; display: flex; flex-direction: column; gap: 6px; }
.td-cap code { font-size: 20px; font-weight: 700; background: none; padding: 0; }
.td-btns { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
.td-btns button { font-size: 18px; padding: 1px 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.td-btns button code { background: none; padding: 0; font-size: 18px; }
.td-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.td-btns button:disabled { opacity: 0.4; cursor: default; }
.td-k { font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.td-sep { width: 10px; }
.td-out { border-radius: 6px; padding: 4px 10px; border: 2px solid #e2e8f0; display: flex; gap: 14px; flex-wrap: wrap; }
.td-out code { font-size: 20px; background: none; padding: 0; }
.td-out .td-code { color: #475569; }
.td-out.ok { border-color: #059669; background: #ecfdf5; }
.td-out.err { border-color: #c2410c; background: #fff7ed; }
.td-note { margin: 0; color: var(--c-muted, #475569); }
.td-msg { position: absolute; left: -9999px; }
</style>
