<script setup lang="ts">
// The lecture's superheroes dictionary as a key / value table.
// Type a key (and a value), then run one dictionary operation; the demo shows
// the Python line, what it prints (or the KeyError), and the updated table.
// Keys stay in insertion order, as in Python 3.7+.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const START: [string, string][] = [
  ['Spiderman', 'Climbing and webs'],
  ['Wolverine', 'Super healing'],
  ['Professor X', 'Telepathy'],
  ['Human Torch', 'Flames and flying'],
  ['Deadpool', 'Super healing'],
  ['Mr. Fantastic', 'Stretchiness'],
]

const s = useSyncedState('dictplayground', {
  entries: START.map(e => [...e]) as [string, string][],
  key: 'Spiderman',
  value: 'Science stuff',
  code: '',
  out: '',
  err: false,
  hl: '',
  note: 'Click a row to copy its key, or type a key, then choose an operation.',
})

const q = (t: string) => `'${t.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
const find = (k: string) => s.entries.findIndex(e => e[0] === k)
const listRepr = (xs: string[]) => `[${xs.map(q).join(', ')}]`

function pick(k: string, v: string) { s.key = k; s.value = v }
function onKey(e: Event) { s.key = (e.target as HTMLInputElement).value.slice(0, 20) }
function onValue(e: Event) { s.value = (e.target as HTMLInputElement).value.slice(0, 24) }

function needKey() {
  if (s.key === '') { s.code = ''; s.out = ''; s.err = false; s.hl = ''; s.note = 'Type a key first.'; return true }
  return false
}
function lookup() {
  if (needKey()) return
  s.code = `print(superheroes[${q(s.key)}])`
  const i = find(s.key)
  if (i < 0) { s.out = `KeyError: ${q(s.key)}`; s.err = true; s.hl = ''; s.note = `There is no key ${q(s.key)}, so looking it up with square brackets is an error. Check with in first.` }
  else { s.out = s.entries[i][1]; s.err = false; s.hl = s.key; s.note = `The key ${q(s.key)} is found, and its value is printed.` }
}
function assign() {
  if (needKey()) return
  s.code = `superheroes[${q(s.key)}] = ${q(s.value)}`
  s.out = ''; s.err = false; s.hl = s.key
  const i = find(s.key)
  if (i < 0) { s.entries.push([s.key, s.value]); s.note = `${q(s.key)} was not a key, so assignment adds a new key-value pair at the end.` }
  else { s.entries[i][1] = s.value; s.note = `${q(s.key)} was already a key, so assignment changes its value. Keys are unique: there is still only one ${q(s.key)}.` }
}
function remove() {
  if (needKey()) return
  s.code = `del superheroes[${q(s.key)}]`
  const i = find(s.key)
  s.hl = ''
  if (i < 0) { s.out = `KeyError: ${q(s.key)}`; s.err = true; s.note = `There is no key ${q(s.key)} to delete.` }
  else { s.entries.splice(i, 1); s.out = ''; s.err = false; s.note = `The key ${q(s.key)} and its value are removed.` }
}
function contains() {
  if (needKey()) return
  s.code = `print(${q(s.key)} in superheroes)`
  const yes = find(s.key) >= 0
  s.out = yes ? 'True' : 'False'; s.err = false; s.hl = yes ? s.key : ''
  s.note = `in checks the keys only${yes ? '' : `: ${q(s.key)} is not one of them`}.`
}
function keys() {
  s.code = 'print(superheroes.keys())'
  s.out = `dict_keys(${listRepr(s.entries.map(e => e[0]))})`; s.err = false; s.hl = ''
  s.note = 'keys() gives every key, in the order the keys were added. It is not a list, but a for loop can visit it.'
}
function values() {
  s.code = 'print(superheroes.values())'
  s.out = `dict_values(${listRepr(s.entries.map(e => e[1]))})`; s.err = false; s.hl = ''
  s.note = 'values() gives every value, in the same order as the keys. Values do not have to be unique.'
}
function reset() {
  s.entries = START.map(e => [...e]) as [string, string][]
  s.code = ''; s.out = ''; s.err = false; s.hl = ''; s.key = 'Spiderman'; s.value = 'Science stuff'
  s.note = 'Back to the dictionary from the lecture.'
}
const count = computed(() => s.entries.length)
</script>

<template>
  <div class="dp" @keydown.stop>
    <div class="dp-left">
      <table class="dp-table">
        <thead><tr><th>Key</th><th>Value</th></tr></thead>
        <tbody>
          <tr v-for="e in s.entries" :key="e[0]" :class="{ hl: s.hl === e[0] }" @click="pick(e[0], e[1])">
            <td><button type="button" class="dp-row" :aria-label="`Use key ${e[0]}`">{{ q(e[0]) }}</button></td>
            <td>{{ q(e[1]) }}</td>
          </tr>
          <tr v-if="count === 0"><td colspan="2" class="dp-empty">{}  (empty dictionary)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="dp-right">
      <div class="dp-in">
        <label>key <input :value="s.key" type="text" spellcheck="false" aria-label="Key" @input="onKey"></label>
        <label>value <input :value="s.value" type="text" spellcheck="false" aria-label="Value" @input="onValue"></label>
      </div>
      <div class="dp-btns">
        <button type="button" @click="lookup">d[key]</button>
        <button type="button" @click="assign">d[key] = value</button>
        <button type="button" @click="remove">del d[key]</button>
        <button type="button" @click="contains">key in d</button>
        <button type="button" @click="keys">keys()</button>
        <button type="button" @click="values">values()</button>
        <button type="button" class="dp-reset" @click="reset">Reset</button>
      </div>
      <div class="dp-console">
        <div class="dp-code">{{ s.code || ' ' }}</div>
        <div class="dp-out" :class="{ err: s.err }">{{ s.out || ' ' }}</div>
      </div>
      <p class="dp-msg" aria-live="polite">{{ s.note }}</p>
    </div>
  </div>
</template>

<style scoped>
.dp { display: grid; grid-template-columns: 470px 1fr; gap: 24px; align-items: start; }
.dp-table { border-collapse: collapse; width: 100%; font-family: var(--slidev-font-mono, monospace); font-size: 18px; }
.dp-table th { text-align: left; font-family: var(--slidev-font-sans, sans-serif); font-size: 18px; padding: 2px 8px; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.dp-table th:last-child { color: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); }
.dp-table td { padding: 2px 8px; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }
.dp-table tr { cursor: pointer; }
.dp-table tr.hl td { background: var(--c-accent-soft, #eef2ff); outline: 2px solid var(--c-accent, #3730a3); outline-offset: -2px; }
.dp-row { font: inherit; border: none; background: none; padding: 0; color: var(--c-accent, #3730a3); cursor: pointer; text-align: left; }
.dp-empty { color: var(--c-muted, #475569); }
.dp-right { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.dp-in { display: flex; gap: 12px; flex-wrap: wrap; font-size: 18px; color: var(--c-muted, #475569); }
.dp-in input { font-family: var(--slidev-font-mono, monospace); font-size: 18px; width: 170px; padding: 2px 6px; border: 2px solid #cbd5e1; border-radius: 6px; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); }
.dp-btns { display: flex; gap: 6px; flex-wrap: wrap; }
.dp-btns button { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 2px 10px; border-radius: 8px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.dp-btns .dp-reset { font-family: inherit; border-color: #94a3b8; color: var(--c-muted, #475569); }
.dp-console { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 10px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.35; }
.dp-code { color: var(--c-accent, #3730a3); font-weight: 700; white-space: pre-wrap; }
.dp-out { white-space: pre-wrap; word-break: break-word; }
.dp-out.err { color: #b91c1c; font-weight: 700; }
.dp-msg { margin: 0; font-size: 19px; line-height: 1.35; }
</style>
