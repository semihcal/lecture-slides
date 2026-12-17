<script setup lang="ts">
// Traces a four-line program:
//   x = <value>
//   if x <op> <n>:
//       print('Yes!')
//   print('Done')
// Pick x, the relational operator and n; the demo shows whether the
// condition is True or False, which lines run, and the output.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const OPS = ['<', '<=', '==', '!=', '>', '>='] as const
type Op = typeof OPS[number]
const NAMES: Record<Op, string> = {
  '<': 'less than', '<=': 'less than or equal to', '==': 'equal to',
  '!=': 'not equal to', '>': 'greater than', '>=': 'greater than or equal to',
}

const s = useSyncedState('iftracer', { x: 4, op: '<' as Op, n: 5 })

const result = computed(() => {
  const { x, n } = s
  switch (s.op) {
    case '<': return x < n
    case '<=': return x <= n
    case '==': return x === n
    case '!=': return x !== n
    case '>': return x > n
    default: return x >= n
  }
})
const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1))
function stepX(d: number) { s.x = Math.min(9, Math.max(0, Math.round((s.x + d) * 2) / 2)) }
function stepN(d: number) { s.n = Math.min(9, Math.max(0, s.n + d)) }

const message = computed(() =>
  `x is ${fmt(s.x)}. Is ${fmt(s.x)} ${NAMES[s.op]} ${s.n}? ${result.value ? 'Yes, so the condition is True and the indented line runs.' : 'No, so the condition is False and Python skips the indented line.'} The last line runs either way.`)
</script>

<template>
  <div class="it" @keydown.stop>
    <div class="it-left">
      <div class="it-code" role="group" aria-label="Program">
        <div class="it-line run"><span class="it-mark">✓</span><span class="it-no">1</span><span class="src">x = {{ fmt(s.x) }}</span></div>
        <div class="it-line run"><span class="it-mark">✓</span><span class="it-no">2</span><span class="src"><b class="kw">if</b> x <b class="op">{{ s.op }}</b> {{ s.n }}:</span>
          <span class="it-badge" :class="result ? 't' : 'f'">{{ result ? 'True' : 'False' }}</span>
        </div>
        <div class="it-line" :class="result ? 'run' : 'skip'"><span class="it-mark">{{ result ? '✓' : '✗' }}</span><span class="it-no">3</span><span class="src">{{ '    ' }}print('Yes!')</span></div>
        <div class="it-line run"><span class="it-mark">✓</span><span class="it-no">4</span><span class="src">print('Done')</span></div>
      </div>
      <p class="it-key">✓ runs · ✗ skipped</p>
    </div>

    <div class="it-right">
      <div class="it-ctl">
        <span class="it-lab">x</span>
        <button type="button" aria-label="Decrease x by 0.5" @click="stepX(-0.5)">−</button>
        <span class="it-val">{{ fmt(s.x) }}</span>
        <button type="button" aria-label="Increase x by 0.5" @click="stepX(0.5)">+</button>
      </div>
      <div class="it-ops" role="group" aria-label="Relational operator">
        <button v-for="o in OPS" :key="o" type="button" :class="{ on: s.op === o }" :aria-pressed="s.op === o" @click="s.op = o">{{ o }}</button>
      </div>
      <div class="it-ctl">
        <span class="it-lab">n</span>
        <button type="button" aria-label="Decrease n" @click="stepN(-1)">−</button>
        <span class="it-val">{{ s.n }}</span>
        <button type="button" aria-label="Increase n" @click="stepN(1)">+</button>
      </div>
      <div class="it-out">
        <span class="it-lab">Output</span>
        <div v-if="result">Yes!</div>
        <div>Done</div>
      </div>
    </div>

    <p class="it-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.it { display: grid; grid-template-columns: 1.15fr 1fr; gap: 10px 28px; align-items: start; }
.it-code { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 8px 0; }
.it-line { display: flex; align-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 1.7; padding: 0 12px; }
.it-line .src { white-space: pre; color: var(--c-ink, #0f172a); }
.it-line.skip .src { color: #94a3b8; text-decoration: line-through; }
.it-line.run { background: var(--c-accent-soft, #eef2ff); box-shadow: inset 4px 0 0 var(--c-accent, #3730a3); }
.it-mark { width: 26px; font-family: var(--slidev-font-sans); }
.it-line.run .it-mark { color: var(--c-accent, #3730a3); }
.it-line.skip .it-mark { color: var(--c-accent-2, #c2410c); }
.it-no { width: 28px; color: var(--c-muted, #475569); font-size: 18px; }
.kw { color: var(--c-accent-2, #c2410c); font-weight: 700; }
.op { color: var(--c-accent, #3730a3); }
.it-badge { margin-left: 14px; font-family: var(--slidev-font-sans); font-size: 18px; font-weight: 700; padding: 0 10px; border-radius: 999px; line-height: 1.5; }
.it-badge.t { background: var(--c-accent, #3730a3); color: #fff; }
.it-badge.f { background: #fff; color: var(--c-accent-2, #c2410c); border: 2px solid var(--c-accent-2, #c2410c); }
.it-key { margin: 6px 0 0; font-size: 18px; color: var(--c-muted, #475569); }
.it-right { display: flex; flex-direction: column; gap: 10px; }
.it-ctl { display: flex; align-items: center; gap: 10px; }
.it-lab { font-family: var(--slidev-font-mono, monospace); font-size: 20px; min-width: 24px; color: var(--c-muted, #475569); }
.it-val { font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; min-width: 48px; text-align: center; }
.it button { font-family: var(--slidev-font-mono, monospace); font-size: 20px; min-width: 44px; padding: 0 10px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.it-ops { display: flex; flex-wrap: wrap; gap: 6px; }
.it-ops button.on { background: var(--c-accent, #3730a3); color: #fff; }
.it-out { font-family: var(--slidev-font-mono, monospace); font-size: 20px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 4px 12px; min-height: 92px; }
.it-out .it-lab { font-family: var(--slidev-font-sans); font-size: 18px; }
.it-msg { grid-column: 1 / -1; margin: 4px 0 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
</style>
