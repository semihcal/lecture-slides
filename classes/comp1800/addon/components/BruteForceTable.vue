<script setup lang="ts">
// Brute force on the rail fence cipher: for one of three ciphertexts, every
// rail count from 2 to len(ciphertext) with railDecrypt()'s output (a list of
// words, as in the lecture) and how many of them are in a small word list.
// "Run railAutomated()" steps through the rows, keeping the best so far, as
// the lecture's algorithm does (strictly more words replaces the best) (week09-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const WORDS = ['attack', 'at', 'dawn', 'we', 'are', 'discovered', 'flee', 'once', 'the', 'eagle',
  'has', 'landed', 'a', 'an', 'and', 'to', 'of', 'in', 'is', 'it']
const WORDSET = new Set(WORDS)
const CIPHERS = ['atc tdwtaka an', 'wa svefetnerdcedl  c eior eaoe', 'teesnha  deghle laad']

function railDecrypt(c: string, n: number): string[] {
  const length = Math.floor(c.length / n)
  let out = ''
  for (let col = 0; col < length; col++)
    for (let row = 0; row < n; row++) out += c[row * length + col]
  return out.split(/\s+/).filter(Boolean)
}

const s = useSyncedState('bruteforcetable', { c: 0, step: -1 })
const rows = computed(() => {
  const c = CIPHERS[s.c]
  const out = []
  for (let n = 2; n <= c.length; n++) {
    const d = railDecrypt(c, n)
    out.push({ n, d, count: d.filter(w => WORDSET.has(w)).length })
  }
  return out
})
// best so far after checking rows 0..step (strictly greater replaces)
const best = computed(() => {
  let highest = 0
  let at = -1
  const last = s.step < 0 ? -1 : Math.min(s.step, rows.value.length - 1)
  for (let i = 0; i <= last; i++) if (rows.value[i].count > highest) { highest = rows.value[i].count; at = i }
  return { highest, at }
})
const done = computed(() => s.step >= rows.value.length - 1)
const fmt = (d: string[]) => `[${d.map(w => `'${w}'`).join(', ')}]`

function pick(i: number) { s.c = i; s.step = -1 }
function next() { if (!done.value) s.step++ }
function all() { s.step = rows.value.length - 1 }
const message = computed(() => {
  if (s.step < 0) return `railBrute() prints all ${rows.value.length} decryptions. railAutomated() checks them one by one and keeps the one with the most real words.`
  const r = rows.value[s.step]
  const b = best.value
  const head = `${r.n} rails: ${r.count} real word${r.count === 1 ? '' : 's'}.`
  if (done.value) return `${head} Done: the best is ${rows.value[b.at]?.n ?? '?'} rails with ${b.highest} real words, ${fmt(rows.value[b.at]?.d ?? [])}.`
  return `${head} Best so far: ${b.at < 0 ? 'none yet' : `${rows.value[b.at].n} rails (${b.highest})`}.`
})
</script>

<template>
  <div class="bf" @keydown.stop>
    <div class="bf-row">
      <span class="bf-k">ciphertext</span>
      <div class="bf-btns" role="group" aria-label="Ciphertext">
        <button v-for="(c, i) in CIPHERS" :key="c" type="button" :class="{ on: s.c === i }" :aria-pressed="s.c === i" @click="pick(i)"><code>'{{ c }}'</code></button>
      </div>
    </div>
    <div class="bf-row">
      <button type="button" class="bf-go" :disabled="done" @click="next">Check next rail count</button>
      <button type="button" class="bf-go" :disabled="done" @click="all">Check all</button>
      <button type="button" class="bf-reset" :disabled="s.step < 0" @click="s.step = -1">Reset</button>
      <span class="bf-words">words.txt: {{ WORDS.length }} words</span>
    </div>
    <div class="bf-table">
      <table>
        <thead><tr><th>rails</th><th>railDecrypt(ciphertext, rails)</th><th>real words</th></tr></thead>
        <tbody>
          <tr v-for="(r, i) in rows" :key="r.n" :class="{ cur: i === s.step, best: i === best.at, later: i > s.step && s.step >= 0 }">
            <td>{{ r.n }}</td>
            <td><code>{{ fmt(r.d) }}</code></td>
            <td>{{ i <= s.step ? r.count : '' }}<span v-if="i === best.at" class="bf-star"> best</span></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="bf-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.bf { display: flex; flex-direction: column; gap: 6px; font-size: 18px; }
.bf-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.bf-k { font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.bf-btns { display: flex; gap: 4px; flex-wrap: wrap; }
.bf-btns button, .bf-go, .bf-reset { font-size: 18px; padding: 1px 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.bf-btns button code { background: none; padding: 0; font-size: 18px; white-space: pre; }
.bf-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.bf-go { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; }
.bf-go:disabled, .bf-reset:disabled { opacity: 0.45; cursor: default; }
.bf-words { margin-left: auto; color: var(--c-muted, #475569); }
.bf-table { max-height: 250px; overflow: auto; border: 2px solid #e2e8f0; border-radius: 8px; }
.bf-table table { border-collapse: collapse; width: 100%; font-size: 18px; }
.bf-table th { position: sticky; top: 0; background: #f8fafc; text-align: left; padding: 2px 10px; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.bf-table td { padding: 1px 10px; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }
.bf-table td code { background: none; padding: 0; font-size: 18px; white-space: pre; }
.bf-table tr.later td { color: #94a3b8; }
.bf-table tr.cur td { background: #fff7ed; }
.bf-table tr.best td { background: #ecfdf5; font-weight: 700; }
.bf-star { color: #047857; }
.bf-msg { margin: 0; min-height: 2.8em; }
</style>
