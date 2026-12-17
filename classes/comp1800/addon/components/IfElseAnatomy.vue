<script setup lang="ts">
// Interactive anatomy of an if-else statement. Click a part of the general
// form (if, condition, colon, A statements, else, colon, B statements) to
// highlight the same part in a small example program and read what it does.
// The temperature button switches between 30 and 18 to show that exactly one
// of the two blocks runs. For the colons and the indentation, "Leave it out"
// shows the error Python 3 gives without it (checked with Python 3.13).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Part = 'kw' | 'cond' | 'colon' | 'a' | 'else' | 'colon2' | 'b'
const ROWS: { id: Part, form: string, label: string, indent?: boolean }[][] = [
  [
    { id: 'kw', form: 'if', label: 'keyword' },
    { id: 'cond', form: 'condition', label: 'Boolean expression' },
    { id: 'colon', form: ':', label: 'required' },
  ],
  [{ id: 'a', form: 'A statements', label: 'run when True (indented)', indent: true }],
  [
    { id: 'else', form: 'else', label: 'keyword' },
    { id: 'colon2', form: ':', label: 'required' },
  ],
  [{ id: 'b', form: 'B statements', label: 'run when False (indented)', indent: true }],
]
const INFO: Record<Part, string> = {
  kw: 'The keyword if starts the statement, exactly as in a plain if statement.',
  cond: 'The condition temperature > 25 decides which block runs: True runs the A block, False runs the B block.',
  colon: 'The colon ends the if line and says that an indented block comes next.',
  a: 'The A block is indented under the if. It runs only when the condition is True.',
  else: 'The keyword else lines up with its if and has no condition: it covers every case the condition does not.',
  colon2: 'else also needs a colon, because an indented block follows it too.',
  b: 'The B block is indented under the else. It runs only when the condition is False.',
}
const ERRORS: Partial<Record<Part, string>> = {
  colon: "SyntaxError: expected ':'",
  colon2: "SyntaxError: expected ':'",
  a: "IndentationError: expected an indented block after 'if' statement on line 2",
  b: "IndentationError: expected an indented block after 'else' statement on line 4",
}
const BREAK_LABEL: Partial<Record<Part, string>> = {
  colon: 'Leave out the colon',
  colon2: 'Leave out the colon',
  a: 'Leave out the indentation',
  b: 'Leave out the indentation',
}

const s = useSyncedState('ifelseanatomy', { part: '' as Part | '', broken: false, temp: 30 })

function pick(p: Part) {
  s.part = s.part === p ? '' : p
  s.broken = false
}
const on = (p: Part) => s.part === p
const gone = (p: Part) => s.broken && s.part === p
const canBreak = computed(() => !!s.part && !!ERRORS[s.part as Part])
const hot = computed(() => s.temp > 25)
const output = computed(() => {
  if (s.broken && s.part) return ERRORS[s.part as Part]
  return hot.value ? 'It is hot!' : 'It is not hot.'
})
const message = computed(() => {
  if (s.broken) return 'Python checks the whole program before running it, so it stops with this error and no line runs, not even line 1.'
  if (!s.part) return `Exactly one block runs, never both: with temperature = ${s.temp}, the condition is ${hot.value ? 'True, so only line 3' : 'False, so only line 5'} prints. Click a part to see it in the example.`
  return INFO[s.part as Part]
})
</script>

<template>
  <div class="iea" @keydown.stop>
    <div class="iea-form" role="group" aria-label="Parts of an if-else statement">
      <div v-for="(row, i) in ROWS" :key="i" class="iea-row" :class="{ indent: row[0].indent }">
        <button
          v-for="p in row" :key="p.id" type="button" class="iea-tok" :class="[p.id, { on: on(p.id) }]"
          :aria-pressed="on(p.id)" @click="pick(p.id)"
        >
          <span class="iea-code">{{ p.form }}</span>
          <span class="iea-lab">{{ p.label }}</span>
        </button>
      </div>
    </div>

    <div class="iea-right">
      <div class="iea-ex" aria-label="Example program">
        <div class="iea-line"><span class="no">1</span><span class="src">temperature = {{ s.temp }}</span></div>
        <div class="iea-line" :class="{ run: !s.broken && hot }">
          <span class="no">2</span><span class="src"><span class="seg" :class="{ on: on('kw') }">if</span> <span class="seg" :class="{ on: on('cond') }">temperature &gt; 25</span><span v-if="!gone('colon')" class="seg" :class="{ on: on('colon') }">:</span><span v-else class="seg gone">␣</span></span>
        </div>
        <div class="iea-line" :class="{ run: !s.broken && hot }">
          <span class="no">3</span><span class="src"><span class="seg" :class="{ on: on('a') }">{{ gone('a') ? '' : '    ' }}print('It is hot!')</span></span>
        </div>
        <div class="iea-line" :class="{ run: !s.broken && !hot }">
          <span class="no">4</span><span class="src"><span class="seg" :class="{ on: on('else') }">else</span><span v-if="!gone('colon2')" class="seg" :class="{ on: on('colon2') }">:</span><span v-else class="seg gone">␣</span></span>
        </div>
        <div class="iea-line" :class="{ run: !s.broken && !hot }">
          <span class="no">5</span><span class="src"><span class="seg" :class="{ on: on('b') }">{{ gone('b') ? '' : '    ' }}print('It is not hot.')</span></span>
        </div>
      </div>
      <div class="iea-ctl">
        <button type="button" class="iea-temp" :aria-label="`Set temperature to ${s.temp === 30 ? 18 : 30}`" @click="s.temp = s.temp === 30 ? 18 : 30">
          temperature = {{ s.temp === 30 ? 18 : 30 }}
        </button>
        <span class="iea-key">shaded lines run</span>
      </div>
      <div class="iea-out" :class="{ err: s.broken }">
        <span class="iea-olab">Output</span>
        <div>{{ output }}</div>
      </div>
    </div>

    <div class="iea-bottom">
      <p class="iea-msg" aria-live="polite">{{ message }}</p>
      <button v-if="canBreak" type="button" class="iea-break" :aria-pressed="s.broken" @click="s.broken = !s.broken">
        {{ s.broken ? 'Put it back' : BREAK_LABEL[s.part as Part] }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.iea { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 10px 26px; align-items: start; }
.iea-form { display: flex; flex-direction: column; gap: 6px; }
.iea-row { display: flex; gap: 8px; }
.iea-row.indent { padding-left: 48px; }
.iea-tok { display: flex; flex-direction: column; align-items: center; gap: 0; padding: 2px 12px; border-radius: 10px; border: 2px solid #cbd5e1; background: #e2e8f0; cursor: pointer; font: inherit; }
.iea-tok.cond { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.iea-tok.a, .iea-tok.b { background: #fff; }
.iea-tok.on { outline: 4px solid var(--c-accent-2, #c2410c); outline-offset: 2px; }
.iea-code { font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; white-space: pre; color: var(--c-ink, #0f172a); }
.iea-tok.cond .iea-code { color: var(--c-accent, #3730a3); }
.iea-lab { font-size: 18px; color: var(--c-muted, #475569); line-height: 1.2; }
.iea-right { display: flex; flex-direction: column; gap: 8px; }
.iea-ex { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 6px 0; }
.iea-line { display: flex; font-family: var(--slidev-font-mono, monospace); font-size: 21px; line-height: 1.6; padding: 0 12px; }
.iea-line.run { background: var(--c-accent-soft, #eef2ff); box-shadow: inset 4px 0 0 var(--c-accent, #3730a3); }
.iea-line .no { width: 28px; color: var(--c-muted, #475569); font-size: 18px; }
.iea-line .src { white-space: pre; color: var(--c-ink, #0f172a); }
.seg { border-radius: 4px; padding: 1px 0; }
.seg.on { background: var(--c-accent-2-soft, #fff7ed); outline: 3px solid var(--c-accent-2, #c2410c); }
.seg.gone { color: var(--c-accent-2, #c2410c); }
.iea-ctl { display: flex; align-items: center; gap: 14px; }
.iea-temp { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 0 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.iea-key { font-size: 18px; color: var(--c-muted, #475569); }
.iea-out { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 2px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; line-height: 1.35; min-height: 56px; }
.iea-out.err { color: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); }
.iea-olab { font-family: var(--slidev-font-sans); font-size: 18px; color: var(--c-muted, #475569); }
.iea-bottom { grid-column: 1 / -1; display: flex; align-items: flex-start; gap: 16px; }
.iea-msg { flex: 1; margin: 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
.iea-break { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent-2, #c2410c); background: #fff; color: var(--c-accent-2, #c2410c); cursor: pointer; white-space: nowrap; }
</style>
