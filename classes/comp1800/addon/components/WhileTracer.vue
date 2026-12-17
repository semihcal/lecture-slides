<script setup lang="ts">
// Traces the lecture's squareRoot(n) one step at a time:
//   def squareRoot(n):
//       counter = 1
//       while counter * counter <= n:
//           counter += 1
//       return counter - 1
// Each step runs one line: the current line is outlined, the while check shows
// its arithmetic and True/False, and after the body Python jumps back to the
// while line. n can be 0 to 50.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('whiletracer', { n: 10, step: 0 })

type Ev = { line: number, counter: number, check?: boolean }
const events = computed<Ev[]>(() => {
  const out: Ev[] = [{ line: 2, counter: 1 }]
  let c = 1
  for (;;) {
    const ok = c * c <= s.n
    out.push({ line: 3, counter: c, check: ok })
    if (!ok) break
    c += 1
    out.push({ line: 4, counter: c })
  }
  out.push({ line: 5, counter: c })
  return out
})
const cur = computed(() => (s.step > 0 ? events.value[s.step - 1] : null))
const done = computed(() => s.step >= events.value.length)
const checks = computed(() => events.value.slice(0, s.step).filter(e => e.line === 3).length)
const answer = computed(() => events.value[events.value.length - 1].counter - 1)

function next() { if (!done.value) s.step++ }
function finish() { s.step = events.value.length }
function restart() { s.step = 0 }
function setN(d: number) { const n = Math.min(50, Math.max(0, s.n + d)); if (n !== s.n) { s.n = n; s.step = 0 } }

const LINES = [
  'def squareRoot(n):',
  '    counter = 1',
  '    while counter * counter <= n:',
  '        counter += 1',
  '    return counter - 1',
]
const message = computed(() => {
  const e = cur.value
  if (!e) return `Call squareRoot(${s.n}). Next step runs the first line of the body.`
  if (e.line === 2) return 'counter starts at 1.'
  if (e.line === 3) return e.check
    ? `${e.counter} * ${e.counter} = ${e.counter * e.counter}, which is <= ${s.n}: True, so the body runs.`
    : `${e.counter} * ${e.counter} = ${e.counter * e.counter}, which is more than ${s.n}: False, so the loop ends and Python goes to the line after it.`
  if (e.line === 4) return `counter becomes ${e.counter}. That is the end of the body, so Python jumps back to the while line.`
  return `return ${e.counter} - 1, which is ${e.counter - 1}: counter overshot by 1. The condition was checked ${checks.value} time${checks.value === 1 ? "" : "s"}. math.isqrt(${s.n}) gives ${answer.value} too.`
})
</script>

<template>
  <div class="wt" @keydown.stop>
    <div class="wt-ctl">
      <span class="wt-lab">n</span>
      <button type="button" aria-label="Decrease n" :disabled="s.n <= 0" @click="setN(-1)">−</button>
      <span class="wt-val">{{ s.n }}</span>
      <button type="button" aria-label="Increase n" :disabled="s.n >= 50" @click="setN(1)">+</button>
      <span class="wt-gap" />
      <button type="button" :disabled="done" @click="next">Next step</button>
      <button type="button" :disabled="done" @click="finish">Finish</button>
      <button type="button" :disabled="s.step === 0" @click="restart">Start over</button>
    </div>

    <div class="wt-main">
      <div class="wt-code" role="group" :aria-label="`squareRoot(${s.n})`">
        <div v-for="(l, i) in LINES" :key="i" class="wt-line" :class="{ cur: cur && cur.line === i + 1 }">
          <span class="no">{{ i + 1 }}</span><span class="src">{{ l }}</span>
          <span v-if="cur && cur.line === 3 && i === 2" class="wt-badge" :class="cur.check ? 't' : 'f'">{{ cur.check ? 'True' : 'False' }}</span>
        </div>
      </div>
      <div class="wt-vars">
        <div><span>counter</span><b>{{ cur ? cur.counter : '–' }}</b></div>
        <div><span>checks</span><b>{{ checks }}</b></div>
        <div><span>returns</span><b>{{ done ? answer : '–' }}</b></div>
      </div>
    </div>
    <p class="wt-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.wt { display: flex; flex-direction: column; gap: 12px; }
.wt-ctl { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.wt-lab { font-family: var(--slidev-font-mono, monospace); font-size: 20px; color: var(--c-muted, #475569); }
.wt-val { font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; min-width: 30px; text-align: center; }
.wt-gap { width: 16px; }
.wt-ctl button { font-family: inherit; font-size: 18px; padding: 2px 12px; border-radius: 8px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.wt-ctl button:disabled { opacity: .4; cursor: default; }
.wt-main { display: flex; gap: 24px; align-items: flex-start; }
.wt-code { flex: 1; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 6px 12px; }
.wt-line { display: flex; align-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 1.7; border-radius: 6px; }
.wt-line.cur { background: var(--c-accent-soft, #eef2ff); outline: 3px solid var(--c-accent, #3730a3); }
.wt-line .no { width: 30px; color: var(--c-muted, #475569); font-size: 18px; }
.wt-line .src { white-space: pre; }
.wt-badge { margin-left: 12px; font-size: 18px; font-weight: 700; padding: 0 8px; border-radius: 999px; color: #fff; }
.wt-badge.t { background: var(--c-accent, #3730a3); }
.wt-badge.f { background: var(--c-accent-2, #c2410c); }
.wt-vars { display: flex; flex-direction: column; gap: 8px; min-width: 150px; }
.wt-vars div { display: flex; justify-content: space-between; gap: 12px; padding: 4px 10px; border: 2px solid #cbd5e1; border-radius: 8px; font-size: 19px; }
.wt-vars span { color: var(--c-muted, #475569); font-family: var(--slidev-font-mono, monospace); }
.wt-vars b { font-family: var(--slidev-font-mono, monospace); font-size: 22px; }
.wt-msg { margin: 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
</style>
