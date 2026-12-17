<script setup lang="ts">
// Steps through the lecture's findMode() algorithm one action at a time:
//   counts = {}; for each item: add 1 to its count, or put 1 for a new key;
//   maxCount = max(counts.values()); modes = []; for each key: if its count
//   is maxCount, append it; return modes.
// Three sample lists: one mode, two modes, and every value once.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const SAMPLES: number[][] = [
  [4, 1, 4, 2, 1, 4],
  [2, 5, 3, 5, 2, 9],
  [7, 3, 9, 8],
]
const s = useSyncedState('modestepper', { sample: 0, step: 0 })
const values = computed(() => SAMPLES[s.sample])

type Ev =
  | { kind: 'count', idx: number, v: number, isNew: boolean, after: number }
  | { kind: 'max', max: number }
  | { kind: 'check', key: number, count: number, match: boolean }
  | { kind: 'done' }

const events = computed<Ev[]>(() => {
  const counts = new Map<number, number>()
  const out: Ev[] = []
  values.value.forEach((v, idx) => {
    const isNew = !counts.has(v)
    counts.set(v, (counts.get(v) ?? 0) + 1)
    out.push({ kind: 'count', idx, v, isNew, after: counts.get(v)! })
  })
  const max = Math.max(...counts.values())
  out.push({ kind: 'max', max })
  for (const [key, count] of counts) out.push({ kind: 'check', key, count, match: count === max })
  out.push({ kind: 'done' })
  return out
})

const view = computed(() => {
  const counts = new Map<number, number>()
  let max: number | null = null
  const modes: number[] = []
  for (const e of events.value.slice(0, s.step)) {
    if (e.kind === 'count') counts.set(e.v, e.after)
    if (e.kind === 'max') max = e.max
    if (e.kind === 'check' && e.match) modes.push(e.key)
  }
  return { counts: [...counts.entries()], max, modes, last: s.step > 0 ? events.value[s.step - 1] : null }
})
const done = computed(() => s.step >= events.value.length)

function next() { if (!done.value) s.step++ }
function finish() { s.step = events.value.length }
function restart() { s.step = 0 }
function choose(i: number) { s.sample = i; s.step = 0 }

const curIdx = computed(() => (view.value.last?.kind === 'count' ? view.value.last.idx : -1))
const curKey = computed(() => {
  const e = view.value.last
  if (e?.kind === 'count') return e.v
  if (e?.kind === 'check') return e.key
  return null
})

const message = computed(() => {
  const e = view.value.last
  if (!e) return 'counts = {}: start with an empty dictionary. Its keys will be the values in the list, and each key\'s value will be how many times it appears.'
  if (e.kind === 'count') {
    return e.isNew
      ? `values[${e.idx}] is ${e.v}. ${e.v} is not in counts yet, so counts[${e.v}] = 1.`
      : `values[${e.idx}] is ${e.v}. ${e.v} is already in counts, so add 1: counts[${e.v}] is now ${e.after}.`
  }
  if (e.kind === 'max') return `The loop is done. counts.values() holds the counts; the maximum is ${e.max}, so maxCount = ${e.max}. Make an empty list modes.`
  if (e.kind === 'check') {
    return e.match
      ? `Key ${e.key}: its count, ${e.count}, equals maxCount, so append ${e.key} to modes.`
      : `Key ${e.key}: its count, ${e.count}, is less than maxCount, ${view.value.max}, so skip it.`
  }
  const m = view.value.modes
  return `Return modes, which is [${m.join(', ')}]. ${m.length === 1 ? `${m[0]} is the only mode.` : m.length === values.value.length ? 'Every value appears once, so every value is a mode (or, by the other convention, there is no mode).' : `There is a tie: ${m.length} values share the highest count.`}`
})
</script>

<template>
  <div class="ms" @keydown.stop>
    <div class="ms-ctl">
      <span class="ms-lab">values =</span>
      <button v-for="(smp, i) in SAMPLES" :key="i" type="button" class="ms-pill" :class="{ on: s.sample === i }" :aria-pressed="s.sample === i" @click="choose(i)">[{{ smp.join(', ') }}]</button>
    </div>
    <div class="ms-ctl">
      <button type="button" class="ms-btn" :disabled="done" @click="next">Next step</button>
      <button type="button" class="ms-btn" :disabled="done" @click="finish">Finish</button>
      <button type="button" class="ms-btn" :disabled="s.step === 0" @click="restart">Start over</button>
      <span class="ms-count">Step {{ s.step }} of {{ events.length }}</span>
    </div>

    <div class="ms-row">
      <span class="ms-name">values</span>
      <div class="ms-list" role="list" aria-label="values list">
        <div v-for="(v, i) in values" :key="i" role="listitem" class="ms-item" :class="{ cur: curIdx === i, seen: view.last && (curIdx >= i || view.last.kind !== 'count') }">
          <span class="ms-box">{{ v }}</span><span class="ms-idx">{{ i }}</span>
        </div>
      </div>
    </div>

    <div class="ms-row">
      <span class="ms-name">counts</span>
      <div class="ms-dict" role="list" aria-label="counts dictionary">
        <span class="ms-brace">{</span>
        <div v-for="[k, c] in view.counts" :key="k" role="listitem" class="ms-pair" :class="{ cur: curKey === k, mode: view.modes.includes(k) }">
          <span class="ms-k">{{ k }}</span><span class="ms-colon">:</span><span class="ms-v">{{ c }}</span>
        </div>
        <span class="ms-brace">}</span>
      </div>
    </div>

    <div class="ms-vars">
      <code>maxCount = {{ view.max ?? '–' }}</code>
      <code>modes = {{ view.max === null ? '–' : `[${view.modes.join(', ')}]` }}</code>
    </div>
    <p class="ms-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.ms { display: flex; flex-direction: column; gap: 10px; }
.ms-ctl { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ms-lab, .ms-name { font-family: var(--slidev-font-mono, monospace); font-size: 20px; color: var(--c-muted, #475569); }
.ms-name { width: 90px; }
.ms-pill { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.ms-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.ms-btn { font-family: inherit; font-size: 18px; padding: 2px 12px; border-radius: 8px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.ms-btn:disabled { opacity: .4; cursor: default; }
.ms-count { font-size: 18px; color: var(--c-muted, #475569); margin-left: 6px; }
.ms-row { display: flex; align-items: center; gap: 10px; min-height: 76px; }
.ms-list { display: flex; gap: 6px; }
.ms-item { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.ms-box { width: 52px; height: 48px; display: flex; align-items: center; justify-content: center; border: 2px solid #94a3b8; border-radius: 8px; font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; background: var(--c-paper, #fff); }
.ms-item.seen .ms-box { background: #f1f5f9; }
.ms-item.cur .ms-box { outline: 4px solid var(--c-accent, #3730a3); outline-offset: 2px; background: var(--c-accent-soft, #eef2ff); }
.ms-idx { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.ms-dict { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-family: var(--slidev-font-mono, monospace); font-size: 22px; }
.ms-brace { font-size: 30px; color: var(--c-muted, #475569); }
.ms-pair { display: flex; align-items: center; border: 2px solid #94a3b8; border-radius: 8px; overflow: hidden; }
.ms-k { padding: 4px 10px; background: var(--c-accent-soft, #eef2ff); color: var(--c-accent, #3730a3); font-weight: 700; }
.ms-colon { padding: 0 2px; }
.ms-v { padding: 4px 10px; background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); font-weight: 700; }
.ms-pair.cur { outline: 4px solid var(--c-accent-2, #c2410c); outline-offset: 2px; }
.ms-pair.mode { border-color: var(--c-accent, #3730a3); border-width: 3px; }
.ms-vars { display: flex; gap: 32px; font-size: 21px; }
.ms-vars code { font-weight: 700; }
.ms-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 52px; }
</style>
