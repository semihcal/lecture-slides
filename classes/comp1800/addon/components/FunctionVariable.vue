<script setup lang="ts">
// A function stored in a variable: action = math.sqrt / round / int (no
// parentheses), then print(action(x)) for x = 5, -3.7 or 16. A "put
// parentheses" toggle shows the mistake action = f(x), which stores a number
// and gives the real Python 3.13 TypeError (week08-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const FUNCS = ['math.sqrt', 'round', 'int']
const XS = ['5', '-3.7', '16']
// Outputs from Python 3.13; null = error.
const OUT: Record<string, (string | null)[]> = {
  'math.sqrt': ['2.23606797749979', null, '4.0'],
  'round': ['5', '-4', '16'],
  'int': ['5', '-3', '16'],
}
const RET_TYPE: Record<string, string> = { 'math.sqrt': 'float', 'round': 'int', 'int': 'int' }

const s = useSyncedState('functionvariable', { f: 0, x: 0, parens: false })
const fn = computed(() => FUNCS[s.f])
const x = computed(() => XS[s.x])
const lines = computed(() => [
  'import math',
  s.parens ? `action = ${fn.value}(${x.value})` : `action = ${fn.value}`,
  `print(action(${x.value}))`,
])
const result = computed(() => {
  const v = OUT[fn.value][s.x]
  if (v === null) return { ok: false, line: 2 + (s.parens ? 0 : 1), text: 'ValueError: math domain error' }
  if (s.parens) return { ok: false, line: 3, text: `TypeError: '${RET_TYPE[fn.value]}' object is not callable` }
  return { ok: true, line: 0, text: v }
})
const message = computed(() => {
  if (s.parens) {
    const v = OUT[fn.value][s.x]
    if (v === null) return `With parentheses, line 2 already calls ${fn.value}(${x.value}), and the square root of a negative number fails.`
    return `With parentheses, line 2 calls ${fn.value}(${x.value}) right away and stores its answer, ${v}, a number. A number cannot be called, so action(${x.value}) fails.`
  }
  if (!result.value.ok) return `action holds math.sqrt, so action(${x.value}) is math.sqrt(${x.value}), which has no answer for a negative number.`
  return `action holds the function ${fn.value}, so action(${x.value}) runs ${fn.value}(${x.value}) and gives ${result.value.text}.`
})
</script>

<template>
  <div class="fv" @keydown.stop>
    <div class="fv-row">
      <span class="fv-k">action =</span>
      <div class="fv-btns" role="group" aria-label="Function stored in action">
        <button v-for="(f, i) in FUNCS" :key="f" type="button" :class="{ on: s.f === i }" :aria-pressed="s.f === i" @click="s.f = i"><code>{{ f }}</code></button>
      </div>
    </div>
    <div class="fv-row">
      <span class="fv-k">x =</span>
      <div class="fv-btns" role="group" aria-label="Argument">
        <button v-for="(v, i) in XS" :key="v" type="button" :class="{ on: s.x === i }" :aria-pressed="s.x === i" @click="s.x = i"><code>{{ v }}</code></button>
      </div>
      <button type="button" class="fv-toggle" :aria-pressed="s.parens" @click="s.parens = !s.parens">
        {{ s.parens ? 'Take the parentheses out' : 'Put parentheses after the name' }}
      </button>
    </div>
    <div class="fv-main">
      <div class="fv-box">
        <div class="fv-cap">Program</div>
        <pre><code><span v-for="(l, i) in lines" :key="i" class="fv-line" :class="{ bad: result.line === i + 1 }">{{ l }}</span></code></pre>
      </div>
      <div class="fv-box" :class="result.ok ? 'ok' : 'err'">
        <div class="fv-cap">Output</div>
        <pre><code>{{ result.text }}</code></pre>
      </div>
    </div>
    <p class="fv-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.fv { display: flex; flex-direction: column; gap: 10px; font-size: 18px; }
.fv-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.fv-k { width: 90px; font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.fv-btns { display: flex; gap: 6px; }
.fv-btns button, .fv-toggle { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.fv-btns button code { background: none; padding: 0; font-size: 18px; }
.fv-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.fv-toggle { margin-left: auto; border-color: #c2410c; color: #c2410c; }
.fv-main { display: grid; grid-template-columns: 1.4fr 1fr; gap: 12px; }
.fv-box { border: 2px solid #e2e8f0; border-radius: 8px; padding: 6px 12px; }
.fv-box.ok { border-color: #059669; background: #ecfdf5; }
.fv-box.err { border-color: #c2410c; background: #fff7ed; }
.fv-cap { color: var(--c-muted, #475569); font-weight: 700; }
.fv-box pre { margin: 4px 0 0; font-size: 20px; line-height: 1.45; background: none; white-space: pre-wrap; }
.fv-line { display: block; }
.fv-line.bad { background: #ffedd5; outline: 2px solid #c2410c; border-radius: 4px; }
.fv-msg { margin: 0; min-height: 2.8em; }
</style>
