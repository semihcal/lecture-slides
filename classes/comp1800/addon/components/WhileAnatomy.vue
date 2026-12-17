<script setup lang="ts">
// Interactive anatomy of a while loop. Click a part of the general form
// (keyword, condition, colon, indented statements) to highlight the same part
// in a small example and read what it does. For the colon and the indentation,
// "Leave it out" shows the error Python 3 gives without it.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Part = 'kw' | 'cond' | 'colon' | 'body'
const PARTS: { id: Part, form: string, label: string }[] = [
  { id: 'kw', form: 'while', label: 'keyword' },
  { id: 'cond', form: 'condition', label: 'Any Boolean expression' },
  { id: 'colon', form: ':', label: 'Required' },
  { id: 'body', form: 'statement1 … statementn', label: 'A whole bunch of statements (indented)' },
]
const INFO: Record<Part, string> = {
  kw: 'The keyword while starts the loop. Like if, it is always lower case.',
  cond: 'The condition n < 4 is checked before every pass: 1, 2 and 3 are less than 4, so the body runs three times; when n is 4 it is False and the loop ends.',
  colon: 'The colon ends the header line and says that an indented block comes next, as in an if.',
  body: 'The indented lines are the body. After the last one, Python jumps back to the while line and checks the condition again. n += 1 changes n, so the condition eventually becomes False.',
}
const ERRORS: Partial<Record<Part, string>> = {
  colon: "SyntaxError: expected ':'",
  body: "IndentationError: expected an indented block after 'while' statement on line 2",
}

const s = useSyncedState('whileanatomy', { part: '' as Part | '', broken: false })

function pick(p: Part) {
  s.part = s.part === p ? '' : p
  s.broken = false
}
const canBreak = computed(() => s.part === 'colon' || s.part === 'body')
const on = (p: Part) => s.part === p
const noIndent = computed(() => s.broken && s.part === 'body')
const output = computed(() => (s.broken && s.part ? ERRORS[s.part as Part] : '1\n2\n3'))
const message = computed(() => {
  if (!s.part) return 'Note: at the end of the body, Python jumps back to the top and checks the condition again. The loop repeats while it is True. Click a part to see it in the example.'
  if (s.broken) return s.part === 'colon'
    ? 'Without the colon, Python cannot tell where the header ends, so the program stops with a syntax error before running any line.'
    : 'Without the indentation, the loop has no body, and Python stops with an indentation error before running any line.'
  return INFO[s.part as Part]
})
</script>

<template>
  <div class="ia" @keydown.stop>
    <div class="ia-form" role="group" aria-label="Parts of a while loop">
      <button
        v-for="p in PARTS" :key="p.id" type="button" class="ia-tok" :class="[p.id, { on: on(p.id) }]"
        :aria-pressed="on(p.id)" @click="pick(p.id)"
      >
        <span class="ia-code">{{ p.id === 'body' ? '    ' + p.form : p.form }}</span>
        <span class="ia-lab">{{ p.label }}</span>
      </button>
    </div>

    <div class="ia-mid">
      <div class="ia-ex" aria-label="Example program">
        <div class="ia-line"><span class="no">1</span><span class="src">n = 1</span></div>
        <div class="ia-line">
          <span class="no">2</span><span class="src"><span class="seg kw" :class="{ on: on('kw') }">while</span> <span class="seg cond" :class="{ on: on('cond') }">n &lt; 4</span><span v-if="!(s.broken && s.part === 'colon')" class="seg colon" :class="{ on: on('colon') }">:</span><span v-else class="seg gone">␣</span></span>
        </div>
        <div class="ia-line"><span class="no">3</span><span class="src"><span class="seg body" :class="{ on: on('body') }">{{ noIndent ? '' : '    ' }}print(n)</span></span></div>
        <div class="ia-line"><span class="no">4</span><span class="src"><span class="seg body" :class="{ on: on('body') }">{{ noIndent ? '' : '    ' }}n += 1</span></span></div>
      </div>
      <div class="ia-out" :class="{ err: s.broken }">
        <span class="ia-olab">Output</span>
        <div class="ia-pre">{{ output }}</div>
      </div>
    </div>

    <div class="ia-bottom">
      <p class="ia-msg" aria-live="polite">{{ message }}</p>
      <button v-if="canBreak" type="button" class="ia-break" :aria-pressed="s.broken" @click="s.broken = !s.broken">
        {{ s.broken ? 'Put it back' : (s.part === 'colon' ? 'Leave out the colon' : 'Leave out the indentation') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.ia { display: flex; flex-direction: column; gap: 14px; }
.ia-form { display: flex; gap: 8px; align-items: stretch; }
.ia-tok { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 4px; padding: 6px 12px; border-radius: 10px; border: 2px solid #cbd5e1; background: #e2e8f0; cursor: pointer; font: inherit; }
.ia-tok.cond { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.ia-tok.body { background: #fff; }
.ia-tok.on { outline: 4px solid var(--c-accent-2, #c2410c); outline-offset: 2px; }
.ia-code { font-family: var(--slidev-font-mono, monospace); font-size: 26px; font-weight: 700; white-space: pre; color: var(--c-ink, #0f172a); }
.ia-tok.cond .ia-code { color: var(--c-accent, #3730a3); }
.ia-lab { font-size: 18px; color: var(--c-muted, #475569); max-width: 240px; line-height: 1.2; text-align: center; }
.ia-mid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px; align-items: stretch; }
.ia-ex { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 6px 14px; }
.ia-line { display: flex; font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 1.6; }
.ia-line .no { width: 30px; color: var(--c-muted, #475569); font-size: 18px; }
.ia-line .src { white-space: pre; color: var(--c-ink, #0f172a); }
.seg { border-radius: 4px; padding: 1px 0; }
.seg.on { background: var(--c-accent-2-soft, #fff7ed); outline: 3px solid var(--c-accent-2, #c2410c); }
.seg.gone { color: var(--c-accent-2, #c2410c); }
.ia-out { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 6px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.35; }
.ia-out.err { color: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); }
.ia-pre { white-space: pre-wrap; }
.ia-olab { font-family: var(--slidev-font-sans); font-size: 18px; color: var(--c-muted, #475569); }
.ia-bottom { display: flex; align-items: flex-start; gap: 16px; }
.ia-msg { flex: 1; margin: 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
.ia-break { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent-2, #c2410c); background: #fff; color: var(--c-accent-2, #c2410c); cursor: pointer; white-space: nowrap; }
</style>
