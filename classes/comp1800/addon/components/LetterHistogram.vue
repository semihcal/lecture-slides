<script setup lang="ts">
// Letter-frequency histogram: standard English letter frequencies, or the
// letters of the lecture's Raven ciphertext / plaintext (793 letters each),
// alphabetical or most common first. For the ciphertext sorted by frequency,
// a row underneath shows English letters in frequency order: the first guess
// of a frequency attack (week09-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
// Standard English letter frequencies, in percent.
const ENGLISH: Record<string, number> = {
  A: 8.167, B: 1.492, C: 2.782, D: 4.253, E: 12.702, F: 2.228, G: 2.015, H: 6.094, I: 6.966, J: 0.153,
  K: 0.772, L: 4.025, M: 2.406, N: 6.749, O: 7.507, P: 1.929, Q: 0.095, R: 5.987, S: 6.327, T: 9.056,
  U: 2.758, V: 0.978, W: 2.360, X: 0.150, Y: 1.974, Z: 0.074,
}
// Letter counts of the slides' Raven ciphertext and plaintext (793 letters each).
const CIPHER: Record<string, number> = { B: 101, Y: 71, S: 67, T: 67, K: 63, P: 60, C: 55, U: 39, E: 34, F: 34, G: 32, M: 29, Q: 21, H: 17, L: 17, D: 17, J: 15, Z: 15, V: 14, I: 12, O: 8, X: 4, R: 1 }
const PLAIN: Record<string, number> = { E: 101, R: 71, O: 67, T: 67, A: 63, N: 60, I: 55, S: 39, M: 34, H: 34, D: 32, L: 29, G: 21, C: 17, P: 17, Y: 17, U: 15, F: 15, W: 14, B: 12, V: 8, K: 4, Q: 1 }
const TOTAL = 793
const SETS = [
  { id: 'english', label: 'English (typical)', color: '#64748b' },
  { id: 'cipher', label: 'Raven ciphertext', color: '#c2410c' },
  { id: 'plain', label: 'Raven plaintext', color: '#3730a3' },
] as const
const ENGLISH_ORDER = [...ALPHA].sort((a, b) => ENGLISH[b] - ENGLISH[a])

const s = useSyncedState('letterhistogram', { set: 'english' as 'english' | 'cipher' | 'plain', sorted: false })
function pct(l: string) {
  if (s.set === 'english') return ENGLISH[l]
  const src = s.set === 'cipher' ? CIPHER : PLAIN
  return ((src[l] ?? 0) / TOTAL) * 100
}
const bars = computed(() => {
  const letters = [...ALPHA]
  // Stable sort: equal frequencies stay in alphabetical order.
  if (s.sorted) letters.sort((a, b) => pct(b) - pct(a))
  return letters.map(l => ({ l, v: pct(l) }))
})
const color = computed(() => SETS.find(x => x.id === s.set)!.color)
const H = 220
const MAX = 14
const showGuess = computed(() => s.set === 'cipher' && s.sorted)
const message = computed(() => {
  const top = [...bars.value].sort((a, b) => b.v - a.v).slice(0, 3).map(b => `${b.l} ${b.v.toFixed(1)}%`).join(', ')
  if (showGuess.value) return `Most common ciphertext letters: ${top}. Lining them up with English letters in frequency order gives a first guess: B is probably E, Y probably T, S probably A.`
  if (s.set === 'english') return `Typical English: ${top}. A few letters do most of the work; J, X, Q and Z are rare.`
  return `${SETS.find(x => x.id === s.set)!.label}, 793 letters: ${top}.`
})
</script>

<template>
  <div class="lh" @keydown.stop>
    <div class="lh-row">
      <div class="lh-btns" role="group" aria-label="Text">
        <button v-for="x in SETS" :key="x.id" type="button" :class="{ on: s.set === x.id }" :aria-pressed="s.set === x.id" @click="s.set = x.id">{{ x.label }}</button>
      </div>
      <button type="button" class="lh-sort" :aria-pressed="s.sorted" @click="s.sorted = !s.sorted">{{ s.sorted ? 'Show A to Z' : 'Sort: most common first' }}</button>
    </div>
    <svg :viewBox="`-26 0 ${26 * 32 + 76} ${H + (showGuess ? 74 : 40)}`" class="lh-svg" role="img" :aria-label="message">
      <g class="lh-axis">
        <template v-for="t in [0, 4, 8, 12]" :key="t">
          <line :x1="44" :x2="26 * 32 + 48" :y1="H - (t / MAX) * H + 6" :y2="H - (t / MAX) * H + 6" stroke="#e2e8f0" />
          <text x="38" :y="H - (t / MAX) * H + 12" text-anchor="end">{{ t }}%</text>
        </template>
      </g>
      <g v-for="(b, i) in bars" :key="b.l" :transform="`translate(${50 + i * 32}, 0)`">
        <rect x="3" :y="H - (b.v / MAX) * H + 6" width="26" :height="(b.v / MAX) * H" :fill="color" rx="2" />
        <text x="16" :y="H + 28" text-anchor="middle" class="lh-l">{{ b.l }}</text>
        <text v-if="showGuess" x="16" :y="H + 62" text-anchor="middle" class="lh-g">{{ ENGLISH_ORDER[i] }}</text>
      </g>
      <text v-if="showGuess" x="40" :y="H + 62" text-anchor="end" class="lh-gl">guess</text>
    </svg>
    <p class="lh-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.lh { display: flex; flex-direction: column; gap: 6px; font-size: 18px; }
.lh-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.lh-btns { display: flex; gap: 6px; }
.lh-btns button, .lh-sort { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.lh-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.lh-sort { margin-left: auto; border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); }
.lh-svg { width: 100%; max-height: 300px; }
.lh-axis text { font-size: 18px; fill: #64748b; font-family: var(--slidev-font-mono, monospace); }
.lh-l { font-size: 20px; font-weight: 700; fill: #1e293b; font-family: var(--slidev-font-mono, monospace); }
.lh-g { font-size: 20px; font-weight: 700; fill: #047857; font-family: var(--slidev-font-mono, monospace); }
.lh-gl { font-size: 18px; fill: #047857; }
.lh-msg { margin: 0; min-height: 2.8em; }
</style>
