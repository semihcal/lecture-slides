<script setup lang="ts">
// Traces the if / elif / else chain from the lecture:
//   index = <value>
//   if index == 1:      print('First')
//   elif index == 2:    print('Second')
//   elif index == 3:    print('Third')
//   else:               print(str(index) + "th")
// Pick index; the demo shows which conditions Python checks (top to bottom,
// stopping at the first True one), which single print runs, and the output.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('eliftracer', { index: 1 })
function step(d: number) { s.index = Math.min(9, Math.max(0, s.index + d)) }

// Which branch is taken: 0, 1, 2 for the three conditions, 3 for else.
const branch = computed(() => (s.index >= 1 && s.index <= 3 ? s.index - 1 : 3))
const OUT = computed(() => ['First', 'Second', 'Third', `${s.index}th`][branch.value])

type Kind = 'cond' | 'body' | 'else'
const LINES: { kind: Kind, b: number, text: string, kw?: string, rest?: string }[] = [
  { kind: 'cond', b: 0, kw: 'if', rest: ' index == 1:', text: '' },
  { kind: 'body', b: 0, text: "    print('First')" },
  { kind: 'cond', b: 1, kw: 'elif', rest: ' index == 2:', text: '' },
  { kind: 'body', b: 1, text: "    print('Second')" },
  { kind: 'cond', b: 2, kw: 'elif', rest: ' index == 3:', text: '' },
  { kind: 'body', b: 2, text: "    print('Third')" },
  { kind: 'else', b: 3, kw: 'else', rest: ':', text: '' },
  { kind: 'body', b: 3, text: '    print(str(index) + "th")' },
]

// State of each line: 'true' / 'false' for a checked condition, 'run' for
// the body that runs, 'skip' for a body that does not, 'unchecked' for a
// condition Python never reaches because an earlier one was True.
function state(l: { kind: Kind, b: number }) {
  const t = branch.value
  if (l.kind === 'body') return l.b === t ? 'run' : 'skip'
  if (l.kind === 'else') return t === 3 ? 'true' : 'unchecked'
  if (l.b < t) return 'false'
  if (l.b === t) return 'true'
  return 'unchecked'
}
const mark = (st: string) => ({ true: '✓', run: '✓', false: '✗', skip: '✗', unchecked: '–' } as Record<string, string>)[st]
const ln = (i: number) => i + 2

const message = computed(() => {
  const t = branch.value
  if (t === 0) return `index is ${s.index}. The first condition, index == 1, is True, so 'First' prints and Python skips the rest of the chain without checking it.`
  if (t < 3) return `index is ${s.index}. Python checks the conditions from the top: ${t === 1 ? 'index == 1 is False, then index == 2 is True' : 'index == 1 and index == 2 are False, then index == 3 is True'}, so only that block runs and the rest is not checked.`
  return `index is ${s.index}. All three conditions are False, so the else block runs and prints str(${s.index}) + "th", which is ${s.index}th.`
})
</script>

<template>
  <div class="et" @keydown.stop>
    <div>
      <div class="et-code" role="group" aria-label="Program">
        <div class="et-line run"><span class="et-mark">✓</span><span class="et-no">1</span><span class="src">index = {{ s.index }}</span></div>
        <div v-for="(l, i) in LINES" :key="i" class="et-line" :class="state(l)">
          <span class="et-mark">{{ mark(state(l)) }}</span><span class="et-no">{{ ln(i) }}</span>
          <span class="src"><template v-if="l.kw"><b class="kw">{{ l.kw }}</b>{{ l.rest }}</template><template v-else>{{ '    ' }}<span class="body">{{ l.text.trimStart() }}</span></template></span>
          <span v-if="l.kind === 'cond' && state(l) !== 'unchecked'" class="et-badge" :class="state(l) === 'true' ? 't' : 'f'">{{ state(l) === 'true' ? 'True' : 'False' }}</span>
          <span v-if="l.kind !== 'body' && state(l) === 'unchecked'" class="et-nc">not checked</span>
        </div>
      </div>
      <p class="et-key">✓ runs / True · ✗ False or skipped · – not checked</p>
    </div>

    <div class="et-right">
      <div class="et-ctl">
        <span class="et-lab">index</span>
        <button type="button" aria-label="Decrease index" @click="step(-1)">−</button>
        <span class="et-val">{{ s.index }}</span>
        <button type="button" aria-label="Increase index" @click="step(1)">+</button>
      </div>
      <div class="et-out">
        <span class="et-olab">Output</span>
        <div>{{ OUT }}</div>
      </div>
      <p class="et-msg" aria-live="polite">{{ message }}</p>
    </div>
  </div>
</template>

<style scoped>
.et { display: grid; grid-template-columns: 1.2fr 1fr; gap: 10px 28px; align-items: start; }
.et-code { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 4px 0; }
.et-line { display: flex; align-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.5; padding: 0 12px; }
.et-line .src { white-space: pre; color: var(--c-ink, #0f172a); }
.et-line.run, .et-line.true { background: var(--c-accent-soft, #eef2ff); box-shadow: inset 4px 0 0 var(--c-accent, #3730a3); }
.et-line.skip .src, .et-line.unchecked .src { color: #94a3b8; }
.et-line.skip .body { text-decoration: line-through; }
.et-mark { width: 24px; font-family: var(--slidev-font-sans); }
.et-line.run .et-mark, .et-line.true .et-mark { color: var(--c-accent, #3730a3); }
.et-line.skip .et-mark, .et-line.false .et-mark { color: var(--c-accent-2, #c2410c); }
.et-line.unchecked .et-mark { color: #94a3b8; }
.et-no { width: 26px; color: var(--c-muted, #475569); font-size: 18px; }
.kw { color: var(--c-accent-2, #c2410c); font-weight: 700; }
.et-line.unchecked .kw { color: #94a3b8; }
.et-badge { margin-left: 12px; font-family: var(--slidev-font-sans); font-size: 18px; font-weight: 700; padding: 0 10px; border-radius: 999px; line-height: 1.4; }
.et-badge.t { background: var(--c-accent, #3730a3); color: #fff; }
.et-badge.f { background: #fff; color: var(--c-accent-2, #c2410c); border: 2px solid var(--c-accent-2, #c2410c); }
.et-nc { margin-left: 12px; font-family: var(--slidev-font-sans); font-size: 18px; color: var(--c-muted, #475569); font-style: italic; }
.et-key { margin: 4px 0 0; font-size: 18px; color: var(--c-muted, #475569); }
.et-right { display: flex; flex-direction: column; gap: 12px; }
.et-ctl { display: flex; align-items: center; gap: 10px; }
.et-lab { font-family: var(--slidev-font-mono, monospace); font-size: 20px; color: var(--c-muted, #475569); }
.et-val { font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; min-width: 40px; text-align: center; }
.et button { font-family: var(--slidev-font-mono, monospace); font-size: 20px; min-width: 44px; padding: 0 10px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.et-out { font-family: var(--slidev-font-mono, monospace); font-size: 22px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 4px 12px; }
.et-olab { font-family: var(--slidev-font-sans); font-size: 18px; color: var(--c-muted, #475569); }
.et-msg { margin: 0; font-size: 20px; line-height: 1.35; min-height: 110px; }
</style>
