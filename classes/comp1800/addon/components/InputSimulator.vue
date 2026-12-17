<script setup lang="ts">
// Simulates the "putting it all together" program with a fake console:
//   number = int(input('What number do you want? '))
//   result = number * number
//   print('Your number squared is', result)
// Choose the conversion around input() (none, int() or float()), type a
// response (or click a sample) and press Enter. The steps panel shows the
// string input() returns, what the conversion turns it into, the product and
// the output, or the exact error Python 3 gives (checked with Python 3.13).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Conv = 'none' | 'int' | 'float'
const SAMPLES = ['42', '3.5', 'goats', '-7']
const PROMPT = 'What number do you want? '

const s = useSyncedState('inputsim', { conv: 'int' as Conv, draft: '', entered: null as string | null })

function setConv(c: Conv) { s.conv = c; s.entered = null }
function enter() { s.entered = s.draft }
function sample(v: string) { s.draft = v; s.entered = v }
function onType(e: Event) { s.draft = (e.target as HTMLInputElement).value.slice(0, 12); s.entered = null }

const INT_RE = /^\s*[+-]?\d+(_\d+)*\s*$/
const FLOAT_RE = /^\s*[+-]?(\d+(_\d+)*(\.(\d+(_\d+)*)?)?|\.\d+(_\d+)*)([eE][+-]?\d+(_\d+)*)?\s*$/

// Python's repr() of a float
function pyFloat(x: number) {
  if (!Number.isFinite(x)) return Number.isNaN(x) ? 'nan' : (x > 0 ? 'inf' : '-inf')
  if (Number.isInteger(x) && Math.abs(x) < 1e16) return `${x}.0`
  let t = String(x)
  if (Math.abs(x) >= 1e16 && !t.includes('e')) t = x.toExponential().replace(/\.?0+e/, 'e')
  return t.replace(/e\+?(-?)(\d)$/, 'e+$10$2').replace('e+-', 'e-')
}
const lit = (t: string) => `'${t}'`

const result = computed(() => {
  const raw = s.entered
  if (raw === null) return null
  const conv = s.conv
  if (conv === 'none') {
    return { value: lit(raw), type: 'str', error: "TypeError: can't multiply sequence by non-int of type 'str'", errLine: 2 }
  }
  const clean = raw.replace(/_/g, '')
  if (conv === 'int') {
    if (!INT_RE.test(raw)) return { error: `ValueError: invalid literal for int() with base 10: ${lit(raw)}`, errLine: 1 }
    const n = BigInt(clean.trim())
    return { value: n.toString(), type: 'int', product: (n * n).toString() }
  }
  const special = /^\s*([+-]?)(inf|infinity|nan)\s*$/i.exec(raw)
  if (!FLOAT_RE.test(raw) && !special) return { error: `ValueError: could not convert string to float: ${lit(raw)}`, errLine: 1 }
  const x = special
    ? (special[2].toLowerCase() === 'nan' ? Number.NaN : (special[1] === '-' ? -Infinity : Infinity))
    : Number.parseFloat(clean.trim())
  return { value: pyFloat(x), type: 'float', product: pyFloat(x * x) }
})

const line1 = computed(() => s.conv === 'none'
  ? `number = input(${lit(PROMPT)})`
  : `number = ${s.conv}(input(${lit(PROMPT)}))`)

const message = computed(() => {
  const r = result.value
  if (!r) return 'Type a response and press Enter, or click one of the sample inputs.'
  const raw = lit(s.entered ?? '')
  if (s.conv === 'none') return `Without a conversion, number is the string ${raw}. Line 2 then tries to multiply a string by a string, which Python cannot do, so it stops with a TypeError.`
  if (r.errLine === 1) return `input() returned the string ${raw}, but ${s.conv}() cannot read it as ${s.conv === 'int' ? 'a whole number' : 'a number'}, so line 1 stops with a ValueError and lines 2 and 3 never run.`
  return `input() returned the string ${raw}; ${s.conv}() turned it into the ${s.conv} ${r.value}, so line 2 can multiply it.`
})
</script>

<template>
  <div class="is" @keydown.stop>
    <div class="is-top">
      <div class="is-row" role="group" aria-label="Conversion around input()">
        <span class="is-lab">Convert with</span>
        <button v-for="c in (['none', 'int', 'float'] as const)" :key="c" type="button" class="is-pill" :class="{ on: s.conv === c }" :aria-pressed="s.conv === c" @click="setConv(c)">
          {{ c === 'none' ? 'nothing' : `${c}()` }}
        </button>
      </div>
      <div class="is-code" aria-label="Program">
        <div class="is-line" :class="{ err: result?.errLine === 1 }"><span class="no">1</span><span class="src">{{ line1 }}</span></div>
        <div class="is-line" :class="{ err: result?.errLine === 2, dim: result?.errLine === 1 }"><span class="no">2</span><span class="src">result = number * number</span></div>
        <div class="is-line" :class="{ dim: result?.error }"><span class="no">3</span><span class="src">print('Your number squared is', result)</span></div>
      </div>
    </div>

    <div class="is-left">
      <div class="is-console" aria-label="Console">
        <span class="is-clab">Console</span>
        <div class="is-prompt">
          <span>{{ PROMPT }}</span>
          <input :value="s.draft" type="text" maxlength="12" aria-label="Your response" spellcheck="false" @input="onType" @keydown.enter.prevent="enter">
          <button type="button" class="is-enter" @click="enter">Enter ↵</button>
        </div>
        <div v-if="result && !result.error">Your number squared is {{ result.product }}</div>
        <div v-if="result?.error" class="is-err">{{ result.error }}</div>
      </div>
      <div class="is-row">
        <span class="is-lab">Try</span>
        <button v-for="v in SAMPLES" :key="v" type="button" class="is-pill small" @click="sample(v)">{{ v }}</button>
      </div>
    </div>

    <div class="is-right">
      <table class="is-steps">
        <tbody>
          <tr><th>input() returns</th><td>{{ s.entered === null ? '—' : lit(s.entered) }}</td></tr>
          <tr><th>number</th><td :class="{ e: result?.errLine === 1 }">{{ !result ? '—' : result.errLine === 1 ? 'error' : result.value }}</td></tr>
          <tr><th>type</th><td>{{ !result || result.errLine === 1 ? '—' : result.type }}</td></tr>
          <tr><th>result</th><td :class="{ e: result?.errLine === 2 }">{{ !result || result.errLine === 1 ? '—' : result.error ? 'error' : result.product }}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="is-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.is { display: grid; grid-template-columns: 1.3fr 1fr; gap: 10px 24px; align-items: start; }
.is-top { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 8px; }
.is-left { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.is-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.is-lab { font-size: 18px; color: var(--c-muted, #475569); }
.is-pill { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.is-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.is-code { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 4px 0; }
.is-line { display: flex; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.6; padding: 0 10px; }
.is-line .no { width: 24px; color: var(--c-muted, #475569); flex: none; }
.is-line .src { white-space: pre; color: var(--c-ink, #0f172a); }
.is-line.err { background: var(--c-accent-2-soft, #fff7ed); box-shadow: inset 4px 0 0 var(--c-accent-2, #c2410c); }
.is-line.dim .src { color: #94a3b8; }
.is-console { font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.5; background: #0f172a; color: #f8fafc; border-radius: 10px; padding: 4px 12px; min-height: 96px; }
.is-clab { font-family: var(--slidev-font-sans); font-size: 18px; color: #94a3b8; }
.is-prompt { display: flex; align-items: center; white-space: pre; }
.is-prompt input { font: inherit; width: 110px; background: transparent; color: #fde68a; border: none; border-bottom: 2px solid #fde68a; outline: none; padding: 0 2px; }
.is-enter { margin-left: 10px; font-family: var(--slidev-font-sans); font-size: 18px; padding: 0 10px; border-radius: 999px; border: 2px solid #fde68a; background: transparent; color: #fde68a; cursor: pointer; }
.is-err { color: #fdba74; }
.is-steps { width: 100%; border-collapse: collapse; font-size: 19px; }
.is-steps th { text-align: left; font-weight: 600; color: var(--c-muted, #475569); padding: 6px 8px 6px 0; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }
.is-steps td { font-family: var(--slidev-font-mono, monospace); padding: 6px 0; border-bottom: 1px solid #e2e8f0; text-align: right; }
.is-steps td.e { color: var(--c-accent-2, #c2410c); font-weight: 700; }
.is-msg { grid-column: 1 / -1; margin: 0; font-size: 19px; line-height: 1.35; min-height: 52px; }
</style>
