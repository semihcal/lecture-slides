<script setup lang="ts">
// Interactive anatomy of a list comprehension:
//   [ expression for i in iterable if condition ]
// Click a part to highlight it in the example
//   values = [i**2 for i in range(10) if i % 2 == 1]
// For the brackets, for and in (required), "Leave it out" shows the Python 3
// error; for the optional if condition it shows the list without the filter.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Part = 'br' | 'expr' | 'for' | 'var' | 'in' | 'iter' | 'cond'
const PARTS: { id: Part, form: string, label: string }[] = [
  { id: 'br', form: '[ ]', label: 'make a list' },
  { id: 'expr', form: 'expression', label: 'value for each item' },
  { id: 'for', form: 'for', label: 'keyword' },
  { id: 'var', form: 'i', label: 'any variable' },
  { id: 'in', form: 'in', label: 'keyword' },
  { id: 'iter', form: 'iterable', label: 'anything a for loop can loop over' },
  { id: 'cond', form: 'if condition', label: 'optional' },
]
const INFO: Record<Part, string> = {
  br: 'The square brackets make the result a list, just as they do around a list of values.',
  expr: 'The expression i**2 is any single expression; its value for each i goes into the list. It usually uses the loop variable.',
  for: 'The keyword for starts the loop part, exactly as in a for loop.',
  var: 'i is the loop variable. Any name works: [n**2 for n in range(10) if n % 2 == 1] gives the same list.',
  in: 'The keyword in separates the loop variable from what it loops over.',
  iter: 'range(10) is the iterable: 0 to 9. A string, a list or a file would work too.',
  cond: 'if i % 2 == 1 keeps only the odd values of i: 1, 3, 5, 7 and 9. Their squares go into the list.',
}
const ERRORS: Partial<Record<Part, string>> = {
  br: 'SyntaxError: invalid syntax',
  for: 'SyntaxError: invalid syntax. Perhaps you forgot a comma?',
  in: "SyntaxError: 'in' expected after for-loop variables",
}
const BREAKABLE: Part[] = ['br', 'for', 'in', 'cond']

const s = useSyncedState('companatomy', { part: '' as Part | '', broken: false })
function pick(p: Part) {
  s.part = s.part === p ? '' : p
  s.broken = false
}
const on = (p: Part) => s.part === p
const gone = (p: Part) => s.broken && s.part === p
const canBreak = computed(() => BREAKABLE.includes(s.part as Part))
const isError = computed(() => s.broken && s.part !== 'cond')
const output = computed(() => {
  if (!s.broken) return '[1, 9, 25, 49, 81]'
  if (s.part === 'cond') return '[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]'
  return ERRORS[s.part as Part]
})
const message = computed(() => {
  if (!s.part) return 'Note: the loop goes inside the brackets. Read it as "i squared, for each i in range(10), if i is odd". Click a part to see it in the example.'
  if (s.broken) {
    if (s.part === 'cond') return 'The if part is optional. Without it, every value of i is used, so the list has all ten squares.'
    return 'This part is required: without it the line is not valid Python, and the program stops before running.'
  }
  return INFO[s.part as Part]
})
const breakLabel = computed(() => (s.broken ? 'Put it back' : s.part === 'br' ? 'Leave out the brackets' : s.part === 'cond' ? 'Leave out the if part' : `Leave out ${s.part}`))
</script>

<template>
  <div class="ca" @keydown.stop>
    <div class="ca-form" role="group" aria-label="Parts of a list comprehension">
      <button
        v-for="p in PARTS" :key="p.id" type="button" class="ca-tok" :class="[p.id, { on: on(p.id) }]"
        :aria-pressed="on(p.id)" @click="pick(p.id)"
      >
        <span class="ca-code">{{ p.form }}</span>
        <span class="ca-lab">{{ p.label }}</span>
      </button>
    </div>

    <div class="ca-ex" aria-label="Example">
      <span>values = </span><span v-if="!gone('br')" class="seg" :class="{ on: on('br') }">[</span><span class="seg" :class="{ on: on('expr') }">i**2</span><template v-if="!gone('for')">{{ ' ' }}<span class="seg" :class="{ on: on('for') }">for</span></template>{{ ' ' }}<span class="seg" :class="{ on: on('var') }">i</span><template v-if="!gone('in')">{{ ' ' }}<span class="seg" :class="{ on: on('in') }">in</span></template>{{ ' ' }}<span class="seg" :class="{ on: on('iter') }">range(10)</span><template v-if="!gone('cond')">{{ ' ' }}<span class="seg" :class="{ on: on('cond') }">if i % 2 == 1</span></template><span v-if="!gone('br')" class="seg" :class="{ on: on('br') }">]</span>
      <div class="ca-line2">print(values)</div>
    </div>

    <div class="ca-out" :class="{ err: isError }">
      <span class="ca-olab">Output</span>
      <div>{{ output }}</div>
    </div>

    <div class="ca-bottom">
      <p class="ca-msg" aria-live="polite">{{ message }}</p>
      <button v-if="canBreak" type="button" class="ca-break" :aria-pressed="s.broken" @click="s.broken = !s.broken">{{ breakLabel }}</button>
    </div>
  </div>
</template>

<style scoped>
.ca { display: flex; flex-direction: column; gap: 12px; }
.ca-form { display: flex; gap: 6px; align-items: stretch; }
.ca-tok { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 10px; border-radius: 10px; border: 2px solid #cbd5e1; background: #e2e8f0; cursor: pointer; font: inherit; }
.ca-tok.expr, .ca-tok.iter { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.ca-tok.cond { background: #fff; border-style: dashed; }
.ca-tok.on { outline: 4px solid var(--c-accent-2, #c2410c); outline-offset: 2px; }
.ca-code { font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; white-space: pre; color: var(--c-ink, #0f172a); }
.ca-tok.expr .ca-code, .ca-tok.iter .ca-code { color: var(--c-accent, #3730a3); }
.ca-lab { font-size: 18px; color: var(--c-muted, #475569); max-width: 150px; line-height: 1.2; text-align: center; }
.ca-ex { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 8px 14px; font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 1.6; white-space: pre; }
.ca-line2 { color: var(--c-ink, #0f172a); }
.seg { border-radius: 4px; padding: 1px 0; }
.seg.on { background: var(--c-accent-2-soft, #fff7ed); outline: 3px solid var(--c-accent-2, #c2410c); }
.ca-out { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 6px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.35; }
.ca-out.err { color: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); }
.ca-olab { font-family: var(--slidev-font-sans); font-size: 18px; color: var(--c-muted, #475569); }
.ca-bottom { display: flex; align-items: flex-start; gap: 16px; }
.ca-msg { flex: 1; margin: 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
.ca-break { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent-2, #c2410c); background: #fff; color: var(--c-accent-2, #c2410c); cursor: pointer; white-space: nowrap; }
</style>
