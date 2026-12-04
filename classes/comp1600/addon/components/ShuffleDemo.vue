<script setup lang="ts">
// The shuffle from the slides on a deck of 8 cards: for each i, pick a
// random exchange index from i to the end and swap. Step one i at a time;
// the cards before i are final. The random picks are made in the window
// that is clicked and synced to the other.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const START = ['A♠', '2♠', '3♠', '4♠', 'A♥', '2♥', '3♥', '4♥']
const s = useSyncedState('shuffledemo', { deck: START.slice(), i: 0, last: null as null | { i: number, ex: number } })
const done = computed(() => s.i >= s.deck.length)
const red = (c: string) => c.includes('♥') || c.includes('♦')

function step() {
  if (done.value)
    return
  const n = s.deck.length
  const ex = s.i + Math.floor(Math.random() * (n - s.i))
  const d = s.deck.slice()
  const temp = d[s.i]
  d[s.i] = d[ex]
  d[ex] = temp
  s.deck = d
  s.last = { i: s.i, ex }
  s.i++
}
function reset() {
  s.deck = START.slice(); s.i = 0; s.last = null
}
const msg = computed(() => {
  if (!s.last)
    return `Start: i = 0. exchange is picked from 0 to ${s.deck.length - 1}.`
  const { i, ex } = s.last
  const range = `${i} to ${s.deck.length - 1}`
  return ex === i
    ? `i = ${i}: exchange = ${ex} (from ${range}), the same card, so it stays put.`
    : `i = ${i}: exchange = ${ex} (from ${range}); deck[${i}] and deck[${ex}] swapped.`
})
</script>

<template>
  <div class="sh" @keydown.stop>
    <div class="sh-row">
      <div v-for="(c, k) in s.deck" :key="k" class="sh-slot">
        <div class="sh-card" :class="{ red: red(c), fixed: k < s.i, hit: s.last && (k === s.last.i || k === s.last.ex) }">
          {{ c }}
        </div>
        <span class="sh-i">{{ k }}</span>
      </div>
    </div>
    <div class="sh-bar">
      <button type="button" :disabled="done" @click="step">
        Next i
      </button>
      <button type="button" class="r" @click="reset">
        Reset
      </button>
      <span class="sh-i2">i = {{ Math.min(s.i, s.deck.length) }}</span>
    </div>
    <p class="sh-msg" aria-live="polite">
      {{ done ? `Shuffled. Each of the ${s.deck.length} positions got a random card from the ones left.` : msg }}
    </p>
  </div>
</template>

<style scoped>
.sh { display: flex; flex-direction: column; gap: 12px; }
.sh-row { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
.sh-slot { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.sh-card { width: 100%; height: 96px; display: grid; place-items: center; font-size: 30px; font-weight: 700; border: 2px solid #94a3b8; border-radius: 10px; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); transition: all 0.3s; }
.sh-card.red { color: #b91c1c; }
.sh-card.fixed { background: var(--c-accent-soft, #eef2ff); border-color: var(--c-accent, #3730a3); }
.sh-card.hit { outline: 4px solid var(--c-accent-2, #c2410c); }
.sh-i { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.sh-bar { display: flex; align-items: center; gap: 10px; font-size: 20px; }
.sh-bar button { font: inherit; font-size: 18px; padding: 3px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.sh-bar button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.sh-bar button:disabled { opacity: 0.4; cursor: default; }
.sh-i2 { font-family: var(--slidev-font-mono, monospace); font-weight: 700; margin-left: 8px; }
.sh-msg { margin: 0; font-size: 20px; padding: 6px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; }
</style>
