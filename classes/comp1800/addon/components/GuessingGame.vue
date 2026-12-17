<script setup lang="ts">
// The lecture's guessing game: think of a number from 1 to 100; the program
// guesses the middle of its range, (start + end) // 2, and you answer
// H (too high), L (too low) or F (found).
// The range shrinks as on the slide: too high -> end = middle,
// too low -> start = middle. That rule can stop shrinking the range
// (for example at 99-100); the demo says so when the same guess comes up
// twice in a row.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('guessinggame', {
  start: 1,
  end: 100,
  history: [] as { guess: number, ans: string }[],
  found: false,
})

const middle = computed(() => Math.floor((s.start + s.end) / 2))
const stuck = computed(() => {
  const h = s.history
  return !s.found && h.length > 0 && h[h.length - 1].guess === middle.value
})
const impossible = computed(() => s.start > s.end)

function answer(a: 'H' | 'L' | 'F') {
  if (s.found || impossible.value) return
  const g = middle.value
  s.history.push({ guess: g, ans: a })
  if (a === 'F') { s.found = true; return }
  if (a === 'H') s.end = g
  else s.start = g
}
function restart() { s.start = 1; s.end = 100; s.history = []; s.found = false }

const pct = (v: number) => `${((v - 1) / 99) * 100}%`
const message = computed(() => {
  const n = s.history.length
  if (s.found) return `Found it in ${n} guess${n === 1 ? '' : 'es'}. Each wrong guess about halves the range.`
  if (impossible.value) return 'start is now past end: the answers contradict each other, so no number fits.'
  if (stuck.value) return `The guess is ${middle.value} again: with start = middle, the range ${s.start} to ${s.end} no longer shrinks, so this loop would run forever.`
  if (n === 0) return 'Think of a number from 1 to 100. The program guesses the middle of the range; answer H, L or F.'
  const last = s.history[n - 1]
  return `${last.guess} was too ${last.ans === 'H' ? 'high, so end' : 'low, so start'} becomes ${last.ans === 'H' ? s.end : s.start}. The new middle is (${s.start} + ${s.end}) // 2 = ${middle.value}.`
})
</script>

<template>
  <div class="gg" @keydown.stop>
    <div class="gg-ctl">
      <button type="button" class="gg-reset" @click="restart">Start over</button>
    </div>

    <div class="gg-bar" role="img" :aria-label="`Range ${s.start} to ${s.end}`">
      <div class="gg-range" :style="{ left: pct(Math.min(s.start, 100)), width: `calc(${pct(Math.max(s.end, s.start))} - ${pct(s.start)})` }" />
      <div v-if="!impossible" class="gg-mid" :style="{ left: pct(middle) }"><span>{{ middle }}</span></div>
      <span class="gg-tick l">1</span><span class="gg-tick r">100</span>
    </div>

    <div class="gg-row">
      <div class="gg-vars">
        <code>start = {{ s.start }}</code>
        <code>end = {{ s.end }}</code>
        <code>middle = {{ impossible ? '–' : middle }}</code>
        <code>guesses = {{ s.history.length }}</code>
      </div>
      <div class="gg-ask">
        <span class="gg-q">{{ s.found ? `It's ${s.history[s.history.length - 1].guess}!` : impossible ? '—' : `Is it ${middle}?` }}</span>
        <button type="button" :disabled="s.found || impossible" @click="answer('H')">H too high</button>
        <button type="button" :disabled="s.found || impossible" @click="answer('L')">L too low</button>
        <button type="button" :disabled="s.found || impossible" @click="answer('F')">F found</button>
      </div>
    </div>

    <div class="gg-hist" aria-label="Guesses so far">
      <span v-for="(h, i) in s.history" :key="i" class="gg-h" :class="h.ans">{{ h.guess }} {{ h.ans }}</span>
    </div>
    <p class="gg-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.gg { display: flex; flex-direction: column; gap: 12px; }
.gg-ctl { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.gg-lab { font-size: 18px; color: var(--c-muted, #475569); }
.gg-pill { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.gg-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.gg-reset { font: inherit; font-size: 18px; padding: 2px 12px; border-radius: 8px; border: 2px solid #94a3b8; background: var(--c-paper, #fff); color: var(--c-muted, #475569); cursor: pointer; }
.gg-bar { position: relative; height: 34px; margin: 26px 20px 18px; background: #e2e8f0; border-radius: 8px; }
.gg-range { position: absolute; top: 0; bottom: 0; min-width: 4px; background: var(--c-accent-soft, #eef2ff); border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; }
.gg-mid { position: absolute; top: -6px; bottom: -6px; width: 4px; margin-left: -2px; background: var(--c-accent-2, #c2410c); }
.gg-mid span { position: absolute; top: -26px; left: 50%; transform: translateX(-50%); font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; color: var(--c-accent-2, #c2410c); }
.gg-tick { position: absolute; top: 38px; font-size: 18px; color: var(--c-muted, #475569); }
.gg-tick.l { left: -6px; } .gg-tick.r { right: -14px; }
.gg-row { display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
.gg-vars { display: flex; gap: 18px; font-size: 20px; }
.gg-vars code { font-weight: 700; }
.gg-ask { display: flex; align-items: center; gap: 8px; }
.gg-q { font-size: 22px; font-weight: 700; min-width: 110px; }
.gg-ask button { font-family: inherit; font-size: 18px; padding: 2px 12px; border-radius: 8px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.gg-ask button:disabled { opacity: .4; cursor: default; }
.gg-hist { display: flex; flex-wrap: wrap; gap: 6px; min-height: 30px; }
.gg-h { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 1px 8px; border-radius: 6px; border: 2px solid #94a3b8; }
.gg-h.F { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; }
.gg-msg { margin: 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
</style>
