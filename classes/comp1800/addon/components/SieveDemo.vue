<script setup lang="ts">
// Sieve of Eratosthenes, stepped one action at a time, for n from 2 to 10.
// isPrime starts as [True] * (n + 1); indexes 0 and 1 are there only so that
// index k stands for the number k. The outer loop visits i = 2 … n; when
// isPrime[i] is True, i is appended to primes and its multiples 2i, 3i, …
// are marked False one step at a time.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const MAX_N = 10
const s = useSyncedState('sievedemo', { n: 10, step: 0 })

type Ev = { kind: 'check', i: number, prime: boolean } | { kind: 'mark', i: number, j: number, already: boolean }

// Every step of the algorithm for the current n, worked out in advance.
const events = computed<Ev[]>(() => {
  const isPrime = Array(s.n + 1).fill(true)
  const out: Ev[] = []
  for (let i = 2; i <= s.n; i++) {
    out.push({ kind: 'check', i, prime: isPrime[i] })
    if (isPrime[i]) {
      for (let j = 2 * i; j <= s.n; j += i) {
        out.push({ kind: 'mark', i, j, already: !isPrime[j] })
        isPrime[j] = false
      }
    }
  }
  return out
})

// State after the first s.step events.
const view = computed(() => {
  const isPrime = Array(s.n + 1).fill(true)
  const primes: number[] = []
  for (const e of events.value.slice(0, s.step)) {
    if (e.kind === 'check' && e.prime) primes.push(e.i)
    if (e.kind === 'mark') isPrime[e.j] = false
  }
  const last = s.step > 0 ? events.value[s.step - 1] : null
  return { isPrime, primes, last }
})
const done = computed(() => s.step >= events.value.length)

function setN(d: number) {
  const n = Math.min(MAX_N, Math.max(2, s.n + d))
  if (n !== s.n) { s.n = n; s.step = 0 }
}
function next() { if (!done.value) s.step++ }
function finish() { s.step = events.value.length }
function restart() { s.step = 0 }

const message = computed(() => {
  const e = view.value.last
  if (!e) return `isPrime = [True] * ${s.n + 1}: one True for every index from 0 to ${s.n}, and primes = []. The loop starts at index 2.`
  const end = done.value ? ` The loop is finished: return primes, which is [${view.value.primes.join(', ')}].` : ''
  if (e.kind === 'check' && e.prime) {
    const first = 2 * e.i
    const tail = first <= s.n ? ` Next, mark its multiples False, starting at ${first}.` : ` Its first multiple, ${first}, is past ${s.n}, so nothing is marked.`
    return `i = ${e.i}: isPrime[${e.i}] is still True, so ${e.i} is prime: append it to primes.${tail}${end}`
  }
  if (e.kind === 'check') return `i = ${e.i}: isPrime[${e.i}] is False, so ${e.i} is not prime and is skipped.${end}`
  if (e.already) return `j = ${e.j}: isPrime[${e.j}] = False. It was already False (${e.j} is also a multiple of a smaller prime), so nothing changes.${end}`
  return `j = ${e.j}: isPrime[${e.j}] = False, because ${e.j} = ${e.j / e.i} × ${e.i} is a multiple of ${e.i}.${end}`
})

const curI = computed(() => view.value.last?.i ?? null)
const curJ = computed(() => (view.value.last?.kind === 'mark' ? view.value.last.j : null))
</script>

<template>
  <div class="sv" @keydown.stop>
    <div class="sv-ctl">
      <span class="sv-lab">n</span>
      <button type="button" aria-label="Decrease n" :disabled="s.n <= 2" @click="setN(-1)">−</button>
      <span class="sv-val">{{ s.n }}</span>
      <button type="button" aria-label="Increase n" :disabled="s.n >= 10" @click="setN(1)">+</button>
      <span class="sv-gap" />
      <button type="button" class="sv-btn" :disabled="done" @click="next">Next step</button>
      <button type="button" class="sv-btn" :disabled="done" @click="finish">Finish</button>
      <button type="button" class="sv-btn" :disabled="s.step === 0" @click="restart">Start over</button>
      <span class="sv-count">Step {{ s.step }} of {{ events.length }}</span>
    </div>

    <div class="sv-vars">
      <code>i = {{ curI ?? '–' }}</code>
      <code>j = {{ curJ ?? '–' }}</code>
    </div>

    <div class="sv-grid" role="list" aria-label="isPrime list">
      <div
        v-for="(v, k) in view.isPrime" :key="k" role="listitem" class="sv-cell"
        :class="{ unused: k < 2, off: !v, prime: view.primes.includes(k), ci: curI === k && curJ === null, cj: curJ === k }"
        :aria-label="`index ${k}: ${v ? 'True' : 'False'}${view.primes.includes(k) ? ', prime' : ''}`"
      >
        <span class="sv-idx">{{ k }}</span>
        <span class="sv-box">{{ v ? 'True' : 'False' }}</span>
        <span class="sv-tag">{{ k < 2 ? 'unused' : view.primes.includes(k) ? 'prime' : '' }}</span>
      </div>
    </div>

    <div class="sv-primes"><code>primes = [{{ view.primes.join(', ') }}]</code></div>
    <p class="sv-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.sv { display: flex; flex-direction: column; gap: 12px; }
.sv-ctl { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.sv-lab { font-family: var(--slidev-font-mono, monospace); font-size: 20px; color: var(--c-muted, #475569); }
.sv-val { font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; min-width: 30px; text-align: center; }
.sv-gap { width: 16px; }
.sv-ctl button { font-family: inherit; font-size: 18px; padding: 2px 12px; border-radius: 8px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.sv-ctl button:disabled { opacity: .4; cursor: default; }
.sv-count { font-size: 18px; color: var(--c-muted, #475569); margin-left: 6px; }
.sv-vars { display: flex; gap: 24px; font-size: 20px; }
.sv-vars code:first-child { color: var(--c-accent, #3730a3); font-weight: 700; }
.sv-vars code:last-child { color: var(--c-accent-2, #c2410c); font-weight: 700; }
.sv-grid { display: flex; gap: 6px; }
.sv-cell { display: flex; flex-direction: column; align-items: center; gap: 3px; width: 76px; }
.sv-idx { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.sv-box { width: 100%; height: 50px; display: flex; align-items: center; justify-content: center; border: 2px solid #94a3b8; border-radius: 8px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); }
.sv-cell.off .sv-box { background: #f1f5f9; color: #64748b; text-decoration: line-through; }
.sv-cell.prime .sv-box { background: var(--c-accent-soft, #eef2ff); border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); }
.sv-cell.unused .sv-box { border-style: dashed; color: #94a3b8; }
.sv-cell.ci .sv-box { outline: 4px solid var(--c-accent, #3730a3); outline-offset: 2px; }
.sv-cell.cj .sv-box { outline: 4px solid var(--c-accent-2, #c2410c); outline-offset: 2px; }
.sv-tag { white-space: nowrap; font-size: 18px; height: 24px; color: var(--c-muted, #475569); }
.sv-cell.prime .sv-tag { color: var(--c-accent, #3730a3); font-weight: 700; }
.sv-primes { font-size: 22px; }
.sv-primes code { font-weight: 700; }
.sv-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 52px; }
</style>
