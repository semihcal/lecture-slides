<script setup lang="ts">
// Regex tester: a pattern and a text; matches are highlighted and the panel
// shows what re.findall(), re.split() and re.sub() return in Python 3.13.
// JavaScript's RegExp behaves like Python's re for the syntax in this lecture
// (sets, special sequences, . ^ $ * + ? {} | and groups); patterns outside it
// are reported instead of guessed. Error messages are Python 3.13's (week10-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const TEXTS = [
  'we are the wombat combat warriors',
  'Email bob@example.com or call (404) 555-6789 before 12/03/2021.',
  'Call 404-555-6789 on 1/3/2022 or mail ann.lee@mail.otterbein.edu',
]
const PATTERNS = ['w[a-z]*', '\\d+', '[A-Z][a-z]*', 'com|ate']

const s = useSyncedState('regextester', { pat: 'w[a-z]*', text: TEXTS[0], repl: 'goat' })

function pyStr(x: string): string {
  const q = x.includes("'") && !x.includes('"') ? '"' : "'"
  let body = x.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t')
  if (q === "'") body = body.replace(/'/g, "\\'")
  return q + body + q
}
function pyRaw(x: string): string {
  return 'r' + (x.includes("'") && !x.includes('"') ? `"${x}"` : `'${x}'`)
}

// Python 3.13 error messages for the usual mistakes, with the position Python reports
function pythonError(p: string): string | null {
  let depth = 0
  let inSet = false
  let setStart = -1
  for (let i = 0; i < p.length; i++) {
    const c = p[i]
    if (c === '\\') {
      if (i === p.length - 1) return `bad escape (end of pattern) at position ${i}`
      const n = p[i + 1]
      if (/[a-zA-Z]/.test(n) && !/[dDsSwWbBAZntrfv]/.test(n)) return `bad escape \\${n} at position ${i}`
      i++
      continue
    }
    if (inSet) {
      if (c === ']' && i > setStart + 1 && !(i === setStart + 2 && p[setStart + 1] === '^')) inSet = false
      else if (c === '-' && i > setStart + 1 && p[i + 1] && p[i + 1] !== ']' && p[i - 1] !== '[' && !(p[i - 1] === '^' && i - 2 === setStart) && p[i + 1] < p[i - 1]) return `bad character range ${p[i - 1]}-${p[i + 1]} at position ${i - 1}`
      continue
    }
    if (c === '[') { inSet = true; setStart = i; continue }
    if (c === '(') depth++
    if (c === ')') { if (depth === 0) return `unbalanced parenthesis at position ${i}`; depth-- }
    if ('*+?'.includes(c)) {
      const prev = i === 0 ? '' : p[i - 1]
      if (i === 0 || prev === '|' || prev === '(') return `nothing to repeat at position ${i}`
      if (c === '*' && '*+?'.includes(prev) && p[i - 2] !== '\\') return `multiple repeat at position ${i}`
    }
    const rep = /^\{(\d+),(\d+)\}/.exec(p.slice(i))
    if (rep && Number(rep[1]) > Number(rep[2])) return `min repeat greater than max repeat at position ${i + 1}`
  }
  if (inSet) return `unterminated character set at position ${setStart}`
  if (depth > 0) return `missing ), unterminated subpattern at position ${p.lastIndexOf('(')}`
  return null
}

const result = computed(() => {
  const p = s.pat
  if (p === '') return { error: 'Type a pattern.' }
  const perr = pythonError(p)
  if (perr) return { error: `re.PatternError: ${perr}` }
  if (/\(\?/.test(p)) return { error: 'This tester only covers the syntax from today\'s lecture.' }
  let re: RegExp
  try { re = new RegExp(p, 'g') } catch { return { error: 'This tester only covers the syntax from today\'s lecture.' } }
  const ms = [...s.text.matchAll(re)]
  const groups = new RegExp(p + '|').exec('')!.length - 1
  // highlighted text
  const parts: { t: string; hit: boolean }[] = []
  let last = 0
  for (const m of ms) {
    const i = m.index ?? 0
    if (i > last) parts.push({ t: s.text.slice(last, i), hit: false })
    if (m[0] !== '') parts.push({ t: m[0], hit: true })
    last = i + m[0].length
  }
  if (last < s.text.length) parts.push({ t: s.text.slice(last), hit: false })
  // findall
  const item = (m: RegExpMatchArray) => {
    if (groups === 0) return pyStr(m[0])
    const g = m.slice(1).map(x => pyStr(x ?? ''))
    return groups === 1 ? g[0] : `(${g.join(', ')})`
  }
  const findall = `[${ms.map(item).join(', ')}]`
  // split
  const pieces: string[] = []
  last = 0
  for (const m of ms) {
    const i = m.index ?? 0
    pieces.push(pyStr(s.text.slice(last, i)))
    for (let g = 1; g <= groups; g++) pieces.push(m[g] === undefined ? 'None' : pyStr(m[g]))
    last = i + m[0].length
  }
  pieces.push(pyStr(s.text.slice(last)))
  const split = `[${pieces.join(', ')}]`
  // sub (replacement used as plain text)
  const sub = pyStr(s.text.replace(re, () => s.repl))
  return { parts, count: ms.filter(m => m[0] !== '').length, findall, split, sub }
})

function setRepl(v: string) { s.repl = v.replace(/\\/g, '') }
const message = computed(() => {
  const r = result.value
  if ('error' in r) return r.error
  return r.count === 0 ? 'No match in the text.' : r.count === 1 ? '1 match in the text.' : `${r.count} matches in the text.`
})
</script>

<template>
  <div class="rt" @keydown.stop>
    <div class="rt-row">
      <label for="rt-pat">Pattern</label>
      <span class="rt-r">r'</span><input id="rt-pat" v-model="s.pat" class="rt-in mono" spellcheck="false" autocomplete="off" /><span class="rt-r">'</span>
      <span class="rt-chips">
        <button v-for="p in PATTERNS" :key="p" type="button" :class="{ on: s.pat === p }" @click="s.pat = p"><code>{{ p }}</code></button>
      </span>
    </div>
    <div class="rt-row">
      <label for="rt-text">Text</label>
      <input id="rt-text" v-model="s.text" class="rt-in rt-wide" spellcheck="false" autocomplete="off" />
    </div>
    <div class="rt-row">
      <span class="rt-lab">Samples</span>
      <button v-for="(t, i) in TEXTS" :key="i" type="button" class="rt-s" :class="{ on: s.text === t }" @click="s.text = t">Text {{ i + 1 }}</button>
      <label for="rt-repl" class="rt-gap">sub() with</label>
      <input id="rt-repl" :value="s.repl" class="rt-in rt-short mono" spellcheck="false" autocomplete="off" @input="setRepl(($event.target as HTMLInputElement).value)" />
    </div>
    <div class="rt-hl mono" aria-hidden="true"><template v-if="!('error' in result)"><span v-for="(p, j) in result.parts" :key="j" :class="{ hit: p.hit }">{{ p.t }}</span></template><template v-else>{{ s.text }}</template></div>
    <table v-if="!('error' in result)" class="rt-t mono">
      <tbody>
        <tr><td>re.findall({{ pyRaw(s.pat) }}, text)</td><td>{{ result.findall }}</td></tr>
        <tr><td>re.split({{ pyRaw(s.pat) }}, text)</td><td>{{ result.split }}</td></tr>
        <tr><td>re.sub({{ pyRaw(s.pat) }}, {{ pyStr(s.repl) }}, text)</td><td>{{ result.sub }}</td></tr>
      </tbody>
    </table>
    <p class="rt-msg" :class="{ err: 'error' in result && result.error.startsWith('re.') }" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.rt { display: flex; flex-direction: column; gap: 8px; font-size: 18px; }
.mono { font-family: var(--slidev-font-mono, monospace); }
.rt-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.rt-row label, .rt-lab { font-weight: 700; color: var(--c-accent, #3730a3); min-width: 82px; }
.rt-row label.rt-gap { min-width: 0; margin-left: 18px; }
.rt-r { font-family: var(--slidev-font-mono, monospace); color: #64748b; }
.rt-in { font-size: 20px; padding: 2px 8px; border: 2px solid #cbd5e1; border-radius: 6px; width: 260px; }
.rt-wide { width: 760px; font-family: var(--slidev-font-mono, monospace); }
.rt-short { width: 120px; }
.rt-chips { display: inline-flex; gap: 6px; margin-left: 12px; flex-wrap: wrap; }
.rt-chips button, .rt-s { font-size: 18px; padding: 1px 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.rt-chips button code { background: none; padding: 0; font-size: 18px; }
.rt-chips button.on, .rt-s.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.rt-hl { font-size: 20px; white-space: pre-wrap; padding: 6px 10px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; min-height: 1.6em; }
.rt-hl .hit { background: #ffedd5; outline: 2px solid #c2410c; border-radius: 3px; }
.rt-t { border-collapse: collapse; font-size: 18px; }
.rt-t td { padding: 2px 14px 2px 0; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
.rt-t td:first-child { color: var(--c-accent, #3730a3); white-space: nowrap; }
.rt-t td:last-child { word-break: break-word; }
.rt-msg { margin: 0; min-height: 1.4em; }
.rt-msg.err { color: #b91c1c; font-weight: 700; }
</style>
