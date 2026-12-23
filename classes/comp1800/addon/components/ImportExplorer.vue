<script setup lang="ts">
// Import styles: pick how math is imported (nothing, import math, from math
// import pi, from math import *, import math as m) and an expression; shows
// the two-line program, the names the import adds, and what print() gives:
// the value or the exact Python 3.13 NameError (week07-3).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const IMPORTS = [
  { code: '', label: '(no import)', names: [] as string[] },
  { code: 'import math', label: 'import math', names: ['math'] },
  { code: 'from math import pi', label: 'from math import pi', names: ['pi'] },
  { code: 'from math import *', label: 'from math import *', names: ['pi', 'sqrt', 'cos', 'floor', 'e', '…about 60 names'] },
  { code: 'import math as m', label: 'import math as m', names: ['m'] },
]
const EXPRS = ['pi', 'math.pi', 'sqrt(5)', 'math.sqrt(5)', 'm.sqrt(5)']
const PI = '3.141592653589793'
const ROOT5 = '2.23606797749979'

const s = useSyncedState('importexplorer', { imp: 1, expr: 1 })

// Results from running each pair with Python 3.13.
function run(imp: number, expr: string): { ok: boolean, text: string } {
  const visible = IMPORTS[imp].names
  const first = expr.split(/[.(]/)[0]
  const star = imp === 3
  const has = (n: string) => visible.includes(n) || (star && (n === 'pi' || n === 'sqrt'))
  if (!has(first)) {
    const hint = first === 'math' ? `. Did you forget to import 'math'?` : ''
    return { ok: false, text: `NameError: name '${first}' is not defined${hint}` }
  }
  return { ok: true, text: expr.includes('sqrt') ? ROOT5 : PI }
}
const result = computed(() => run(s.imp, EXPRS[s.expr]))
const program = computed(() => [IMPORTS[s.imp].code, `print(${EXPRS[s.expr]})`].filter(Boolean))
const message = computed(() => {
  const e = EXPRS[s.expr]
  const first = e.split(/[.(]/)[0]
  if (result.value.ok) return `${e} works: the name ${first} is in the namespace after ${IMPORTS[s.imp].code}.`
  if (s.imp === 0) return `Nothing was imported, so the name ${first} is not in the namespace.`
  return `${IMPORTS[s.imp].code} does not add the name ${first}, so Python cannot find it.`
})
</script>

<template>
  <div class="ie" @keydown.stop>
    <div class="ie-row">
      <span class="ie-k">Import:</span>
      <div class="ie-btns" role="group" aria-label="Import statement">
        <button v-for="(im, i) in IMPORTS" :key="i" type="button" :class="{ on: s.imp === i }" :aria-pressed="s.imp === i" @click="s.imp = i">
          <code>{{ im.label }}</code>
        </button>
      </div>
    </div>
    <div class="ie-row">
      <span class="ie-k">Use:</span>
      <div class="ie-btns" role="group" aria-label="Expression">
        <button v-for="(e, i) in EXPRS" :key="e" type="button" :class="{ on: s.expr === i }" :aria-pressed="s.expr === i" @click="s.expr = i">
          <code>{{ e }}</code>
        </button>
      </div>
    </div>

    <div class="ie-main">
      <div class="ie-box">
        <div class="ie-cap">Program</div>
        <pre><code><template v-for="(l, i) in program" :key="i">{{ l }}
</template></code></pre>
      </div>
      <div class="ie-box">
        <div class="ie-cap">Names added by the import</div>
        <div class="ie-names">
          <span v-for="n in IMPORTS[s.imp].names" :key="n" class="ie-name">{{ n }}</span>
          <span v-if="!IMPORTS[s.imp].names.length" class="ie-none">none</span>
        </div>
      </div>
    </div>
    <div class="ie-out" :class="result.ok ? 'ok' : 'err'">
      <span class="ie-cap">Output</span>
      <code>{{ result.text }}</code>
    </div>
    <p class="ie-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.ie { display: flex; flex-direction: column; gap: 8px; font-size: 18px; }
.ie-row { display: flex; align-items: center; gap: 10px; }
.ie-k { width: 70px; font-weight: 700; flex: none; }
.ie-btns { display: flex; flex-wrap: wrap; gap: 6px; }
.ie-btns button { font-size: 18px; padding: 2px 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.ie-btns button code { background: none; padding: 0; font-size: 18px; }
.ie-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.ie-main { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.ie-box { border: 2px solid #e2e8f0; border-radius: 8px; padding: 6px 12px; min-height: 96px; }
.ie-cap { font-size: 18px; color: var(--c-muted, #475569); font-weight: 700; }
.ie-box pre { margin: 4px 0 0; font-size: 20px; line-height: 1.4; background: none; }
.ie-names { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.ie-name { font-family: var(--slidev-font-mono, monospace); border: 2px solid var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); border-radius: 6px; padding: 0 8px; }
.ie-none { color: var(--c-muted, #475569); font-style: italic; }
.ie-out { display: flex; gap: 12px; align-items: baseline; border-radius: 8px; padding: 6px 12px; border: 2px solid; }
.ie-out code { font-size: 20px; background: none; }
.ie-out.ok { border-color: #059669; background: #ecfdf5; }
.ie-out.err { border-color: #c2410c; background: #fff7ed; }
.ie-msg { margin: 0; min-height: 1.4em; }
</style>
