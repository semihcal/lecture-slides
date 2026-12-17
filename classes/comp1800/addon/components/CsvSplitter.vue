<script setup lang="ts">
// split() on one line of text, as in the lecture: choose a line (a CSV line
// read from a file, still ending in '\n', two lines from the slides, or your
// own), choose split() / split(',') / split(':') / split(' '), and see the
// list with its indexes. float() is then tried on values[0] and values[1],
// with Python 3's exact ValueError when a field is not a number.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const SAMPLES = [
  { label: 'CSV line', text: '-104.99,39.74,"Store 1","100 Main St, Denver CO"\n' },
  { label: 'colons', text: 'potatoes:tomatoes:Barbados' },
  { label: 'words', text: 'It was a stark and dormy night' },
]
const SEPS = [
  { key: 'none', code: 'split()' },
  { key: ',', code: "split(',')" },
  { key: ':', code: "split(':')" },
  { key: ' ', code: "split(' ')" },
]

const s = useSyncedState('csvsplitter', { sample: 0, custom: '12.5,7,hello', sep: ',' })

const line = computed(() => (s.sample < SAMPLES.length ? SAMPLES[s.sample].text : s.custom))
function onCustom(e: Event) { s.custom = (e.target as HTMLInputElement).value.slice(0, 60); s.sample = SAMPLES.length }

function repr(t: string) {
  const q = t.includes("'") && !t.includes('"') ? '"' : "'"
  let body = t.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t')
  if (q === "'") body = body.replace(/'/g, "\\'")
  return q + body + q
}

const parts = computed<string[]>(() => {
  const t = line.value
  if (s.sep === 'none') { const x = t.trim(); return x === '' ? [] : x.split(/\s+/) }
  return t.split(s.sep)
})
const sepCode = computed(() => SEPS.find(x => x.key === s.sep)!.code)

// Python float(): surrounding whitespace is ignored.
function pyFloat(t: string): { ok: boolean, text: string } {
  const x = t.trim()
  if (/^[+-]?(\d+(_\d+)*\.?(\d+(_\d+)*)?|\.\d+(_\d+)*)([eE][+-]?\d+)?$/.test(x)) {
    const v = Number(x.replace(/_/g, ''))
    let r = String(v)
    if (Number.isInteger(v) && !/e/i.test(r)) r += '.0'
    return { ok: true, text: r }
  }
  if (/^[+-]?(inf|infinity)$/i.test(x)) return { ok: true, text: x.startsWith('-') ? '-inf' : 'inf' }
  if (/^[+-]?nan$/i.test(x)) return { ok: true, text: 'nan' }
  return { ok: false, text: `ValueError: could not convert string to float: ${repr(t)}` }
}
const floats = computed(() => [0, 1].map(i => i < parts.value.length
  ? { i, ...pyFloat(parts.value[i]) }
  : { i, ok: false, text: 'IndexError: list index out of range' }))

const message = computed(() => {
  const n = parts.value.length
  const hasNl = parts.value.length > 0 && parts.value[n - 1].endsWith('\n')
  const quoted = s.sample === 0 && s.sep === ','
  let m = `${sepCode.value} gives a list of ${n} string${n === 1 ? '' : 's'}.`
  if (quoted) m += ' The address had a comma inside its quotes, so it was split into two pieces.'
  else if (s.sep === 'none') m += ' With no argument, any run of spaces, tabs or newlines separates the pieces, and none are kept.'
  if (hasNl) m += " The last piece still ends in '\\n', the end of the line from the file."
  if (s.sep === ' ' && parts.value.some(p => p === '')) m += ' Two spaces in a row give an empty string between them.'
  return m
})
</script>

<template>
  <div class="cs" @keydown.stop>
    <div class="cs-row">
      <span class="cs-lab">line</span>
      <button v-for="(smp, i) in SAMPLES" :key="i" type="button" class="cs-pill" :class="{ on: s.sample === i }" :aria-pressed="s.sample === i" @click="s.sample = i">{{ smp.label }}</button>
      <input :value="s.custom" type="text" spellcheck="false" aria-label="Your own line" :class="{ on: s.sample === SAMPLES.length }" @input="onCustom" @focus="s.sample = SAMPLES.length">
    </div>
    <div class="cs-row">
      <span class="cs-lab">split</span>
      <button v-for="x in SEPS" :key="x.key" type="button" class="cs-pill mono" :class="{ on: s.sep === x.key }" :aria-pressed="s.sep === x.key" @click="s.sep = x.key">{{ x.code }}</button>
    </div>

    <div class="cs-code">
      <div>line = {{ repr(line) }}</div>
      <div>values = line.{{ sepCode }}</div>
    </div>

    <div class="cs-list" role="list" aria-label="values">
      <span class="cs-br">[</span>
      <div v-for="(p, i) in parts" :key="i" role="listitem" class="cs-item">
        <span class="cs-box">{{ repr(p) }}</span>
        <span class="cs-idx">{{ i }}</span>
      </div>
      <span class="cs-br">]</span>
    </div>

    <div class="cs-floats">
      <div v-for="f in floats" :key="f.i" :class="{ err: !f.ok }"><code>float(values[{{ f.i }}])</code> → {{ f.text }}</div>
    </div>
    <p class="cs-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.cs { display: flex; flex-direction: column; gap: 10px; }
.cs-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.cs-lab { font-size: 18px; color: var(--c-muted, #475569); min-width: 44px; }
.cs-pill { font-family: inherit; font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.cs-pill.mono { font-family: var(--slidev-font-mono, monospace); }
.cs-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.cs-row input { font-family: var(--slidev-font-mono, monospace); font-size: 18px; width: 260px; padding: 2px 8px; border: 2px solid #cbd5e1; border-radius: 8px; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); }
.cs-row input.on { border-color: var(--c-accent, #3730a3); }
.cs-code { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; line-height: 1.4; white-space: pre; overflow: hidden; }
.cs-list { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px; font-family: var(--slidev-font-mono, monospace); }
.cs-br { font-size: 28px; color: var(--c-muted, #475569); line-height: 40px; }
.cs-item { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.cs-box { padding: 6px 10px; border: 2px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); font-size: 19px; white-space: pre; }
.cs-idx { font-size: 18px; color: var(--c-muted, #475569); }
.cs-floats { display: flex; flex-direction: column; gap: 2px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; }
.cs-floats code { color: var(--c-accent, #3730a3); font-weight: 700; }
.cs-floats .err { color: #b91c1c; }
.cs-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 26px; }
</style>
