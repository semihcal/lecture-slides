<script setup lang="ts">
// Interactive anatomy of pass (week14-1), in the style of IfAnatomy. Click a
// part of the general form (block header, indentation, pass) to highlight it
// in a small example and read what it does. "Leave out pass" shows the error
// Python 3.13 gives when the body is empty (a comment alone does not count).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Part = 'head' | 'indent' | 'pass'
const PARTS: { id: Part, form: string, label: string }[] = [
  { id: 'head', form: 'header:', label: 'def, if, for, while or class line' },
  { id: 'indent', form: '    ', label: 'Required indentation' },
  { id: 'pass', form: 'pass', label: 'keyword: do nothing' },
]
const INFO: Record<Part, string> = {
  head: 'The header def doNothing(): ends with a colon, so Python expects an indented block after it. The same is true after if, for, while and class headers.',
  indent: 'The body of the block must be indented and must hold at least one statement. Here the only statement is pass.',
  pass: 'pass is a statement that does nothing. It fills a block that needs a statement, so doNothing() runs and simply returns; the comment after it is ignored.',
}
const ERROR = 'IndentationError: expected an indented block after function definition on line 1'

const s = useSyncedState('passanatomy', { part: '' as Part | '', broken: false })

function pick(p: Part) {
  s.part = s.part === p ? '' : p
  s.broken = false
}
const on = (p: Part) => s.part === p
const output = computed(() => (s.broken ? ERROR : 'Done'))
const message = computed(() => {
  if (s.broken) return 'Without pass the block has no statement: the comment does not count, so Python reaches line 3 still waiting for the indented body and stops before running any line.'
  if (!s.part) return 'Note: a block can never be empty. pass is the statement to write when a block should do nothing. Click a part of the general form to see it in the example.'
  return INFO[s.part as Part]
})
</script>

<template>
  <div class="pa" @keydown.stop>
    <div class="pa-form" role="group" aria-label="Parts of a block that does nothing">
      <button
        v-for="p in PARTS" :key="p.id" type="button" class="pa-tok" :class="[p.id, { on: on(p.id) }]"
        :aria-pressed="on(p.id)" @click="pick(p.id)"
      >
        <span class="pa-code">{{ p.id === 'indent' ? '␣␣␣␣' : p.form }}</span>
        <span class="pa-lab">{{ p.label }}</span>
      </button>
    </div>

    <div class="pa-mid">
      <div class="pa-ex" aria-label="Example program">
        <div class="pa-line"><span class="no">1</span><span class="src"><span class="seg" :class="{ on: on('head') }">def doNothing():</span></span></div>
        <div class="pa-line"><span class="no">2</span><span class="src"><span class="seg" :class="{ on: on('indent') }">{{ '    ' }}</span><span v-if="!s.broken" class="seg kw" :class="{ on: on('pass') }">pass</span><span class="cm">{{ s.broken ? '' : ' ' }}# would have errors otherwise</span></span></div>
        <div class="pa-line"><span class="no">3</span><span class="src">doNothing()</span></div>
        <div class="pa-line"><span class="no">4</span><span class="src">print('Done')</span></div>
      </div>
      <div class="pa-out" :class="{ err: s.broken }">
        <span class="pa-olab">Output</span>
        <div>{{ output }}</div>
      </div>
    </div>

    <div class="pa-bottom">
      <p class="pa-msg" aria-live="polite">{{ message }}</p>
      <button type="button" class="pa-break" :aria-pressed="s.broken" @click="s.broken = !s.broken">
        {{ s.broken ? 'Put pass back' : 'Leave out pass' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.pa { display: flex; flex-direction: column; gap: 14px; }
.pa-form { display: flex; gap: 8px; align-items: stretch; }
.pa-tok { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 4px; padding: 6px 12px; border-radius: 10px; border: 2px solid #cbd5e1; background: #e2e8f0; cursor: pointer; font: inherit; }
.pa-tok.pass { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.pa-tok.indent { background: #fff; }
.pa-tok.on { outline: 4px solid var(--c-accent-2, #c2410c); outline-offset: 2px; }
.pa-code { font-family: var(--slidev-font-mono, monospace); font-size: 26px; font-weight: 700; white-space: pre; color: var(--c-ink, #0f172a); }
.pa-tok.pass .pa-code { color: var(--c-accent, #3730a3); }
.pa-tok.indent .pa-code { color: #94a3b8; }
.pa-lab { font-size: 18px; color: var(--c-muted, #475569); max-width: 220px; line-height: 1.2; text-align: center; }
.pa-mid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px; align-items: stretch; }
.pa-ex { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 8px 14px; }
.pa-line { display: flex; font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 1.6; }
.pa-line .no { width: 30px; color: var(--c-muted, #475569); font-size: 18px; }
.pa-line .src { white-space: pre; color: var(--c-ink, #0f172a); }
.pa-line .cm { color: #64748b; }
.seg { border-radius: 4px; padding: 1px 0; }
.seg.kw { color: var(--c-accent, #3730a3); font-weight: 700; }
.seg.on { background: var(--c-accent-2-soft, #fff7ed); outline: 3px solid var(--c-accent-2, #c2410c); }
.pa-out { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 6px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.35; }
.pa-out.err { color: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); }
.pa-olab { font-family: var(--slidev-font-sans); font-size: 18px; color: var(--c-muted, #475569); }
.pa-bottom { display: flex; align-items: flex-start; gap: 16px; }
.pa-msg { flex: 1; margin: 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
.pa-break { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent-2, #c2410c); background: #fff; color: var(--c-accent-2, #c2410c); cursor: pointer; white-space: nowrap; }
</style>
