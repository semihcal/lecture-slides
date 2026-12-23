<script setup lang="ts">
// Call-stack stepper for the lecture's three recursive functions. Each click
// either makes the next recursive call (a new box below) or returns a value
// back up to the caller. Values checked against Python 3.13 (week11-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const FUNCS = ['factorial', 'recursiveSum', 'recursiveMax'] as const
type F = typeof FUNCS[number]
const LIST = [3, 5, 2, 7]
const s = useSyncedState('callstack', { f: 'factorial' as F, n: 4, step: 0 })

type Frame = { call: string; base: boolean; ret: number; how: string; pending: string; next: string }
const frames = computed<Frame[]>(() => {
  const out: Frame[] = []
  const lst = (a: number[]) => `[${a.join(', ')}]`
  if (s.f === 'factorial') {
    for (let n = s.n; n >= 1; n--) out.push({ call: `factorial(${n})`, base: n <= 1, ret: 0, how: '', pending: n <= 1 ? 'base case: n <= 1' : `${n} * factorial(${n - 1})`, next: `factorial(${n - 1})` })
    for (let k = out.length - 1; k >= 0; k--) {
      const n = s.n - k
      out[k].ret = n <= 1 ? 1 : n * out[k + 1].ret
      out[k].how = n <= 1 ? 'return 1' : `return ${n} * ${out[k + 1].ret} = ${out[k].ret}`
    }
  } else if (s.f === 'recursiveSum') {
    for (let i = 0; i <= LIST.length; i++) {
      const a = LIST.slice(i)
      out.push({ call: `recursiveSum(${lst(a)})`, base: a.length === 0, ret: 0, how: '', pending: a.length === 0 ? 'base case: empty list' : `${a[0]} + recursiveSum(${lst(a.slice(1))})`, next: `recursiveSum(${lst(a.slice(1))})` })
    }
    for (let k = out.length - 1; k >= 0; k--) {
      const a = LIST.slice(k)
      out[k].ret = a.length === 0 ? 0 : a[0] + out[k + 1].ret
      out[k].how = a.length === 0 ? 'return 0' : `return ${a[0]} + ${out[k + 1].ret} = ${out[k].ret}`
    }
  } else {
    for (let i = 0; i < LIST.length; i++) {
      const a = LIST.slice(i)
      out.push({ call: `recursiveMax(${lst(a)})`, base: a.length === 1, ret: 0, how: '', pending: a.length === 1 ? 'base case: one thing left' : `max(${a[0]}, recursiveMax(${lst(a.slice(1))}))`, next: `recursiveMax(${lst(a.slice(1))})` })
    }
    for (let k = out.length - 1; k >= 0; k--) {
      const a = LIST.slice(k)
      out[k].ret = a.length === 1 ? a[0] : Math.max(a[0], out[k + 1].ret)
      out[k].how = a.length === 1 ? `return ${a[0]}` : `return max(${a[0]}, ${out[k + 1].ret}) = ${out[k].ret}`
    }
  }
  return out
})
// steps: 1..N open the frames, N+1..2N return them (deepest first)
const total = computed(() => frames.value.length * 2)
const open = computed(() => Math.min(s.step, frames.value.length))
const returned = computed(() => Math.max(0, s.step - frames.value.length))
function state(k: number): 'hidden' | 'waiting' | 'active' | 'done' {
  const N = frames.value.length
  if (k >= open.value) return 'hidden'
  if (k >= N - returned.value) return 'done'
  if (k === open.value - 1 && returned.value === 0) return 'active'
  if (k === N - returned.value - 1 && returned.value > 0) return 'active'
  return 'waiting'
}
function pick(f: F) { s.f = f; s.step = 0 }
function setN(n: number) { s.n = n; s.step = 0 }
const message = computed(() => {
  const N = frames.value.length
  if (s.step === 0) return `Click Next to call ${frames.value[0].call}.`
  if (s.step <= N) {
    const fr = frames.value[s.step - 1]
    return fr.base ? `${fr.call} reaches the base case, so it can answer without another call.` : `${fr.call} is the recursive case: it needs ${fr.next} first, so it waits while that call runs.`
  }
  const k = N - returned.value
  const fr = frames.value[k]
  return k === 0 ? `${fr.call} returns ${fr.ret}: the final answer.` : `${fr.call} returns ${fr.ret} to the call above it, which was waiting for it.`
})
</script>

<template>
  <div class="cs" @keydown.stop>
    <div class="cs-row" role="group" aria-label="Function">
      <button v-for="f in FUNCS" :key="f" type="button" :class="{ on: s.f === f }" :aria-pressed="s.f === f" @click="pick(f)"><code>{{ f }}()</code></button>
      <template v-if="s.f === 'factorial'">
        <span class="cs-lab">n =</span>
        <button v-for="n in [1, 2, 3, 4, 5, 6]" :key="n" type="button" class="cs-n" :class="{ on: s.n === n }" @click="setN(n)">{{ n }}</button>
      </template>
    </div>
    <div class="cs-row">
      <button type="button" class="cs-go" :disabled="s.step >= total" @click="s.step++">Next ▶</button>
      <button type="button" class="cs-go" :disabled="s.step === 0" @click="s.step--">◀ Back</button>
      <button type="button" class="cs-go" :disabled="s.step === 0" @click="s.step = 0">Start over</button>
      <span class="cs-phase">{{ s.step === 0 ? '' : s.step <= frames.length ? 'Going down: making calls' : 'Coming back up: returning values' }}</span>
    </div>
    <div class="cs-stack">
      <template v-for="(fr, k) in frames" :key="k">
        <div v-if="state(k) !== 'hidden'" class="cs-frame" :class="[state(k), { base: fr.base }]" :style="{ marginLeft: k * 26 + 'px' }">
          <code class="cs-call">{{ fr.call }}</code>
          <span class="cs-info">{{ state(k) === 'done' ? fr.how : fr.pending }}</span>
          <span v-if="state(k) === 'waiting'" class="cs-tag">waiting</span>
          <span v-else-if="state(k) === 'done'" class="cs-tag ret">returned {{ fr.ret }}</span>
        </div>
      </template>
    </div>
    <p class="cs-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.cs { display: flex; flex-direction: column; gap: 8px; font-size: 18px; }
.cs-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.cs-row button { font-size: 18px; padding: 1px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.cs-row button code { background: none; padding: 0; font-size: 18px; }
.cs-row button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.cs-row button:disabled { opacity: 0.45; cursor: default; }
.cs-lab { margin-left: 14px; font-weight: 700; color: var(--c-accent, #3730a3); }
.cs-n { min-width: 36px; }
.cs-go { font-weight: 700; }
.cs-phase { margin-left: 12px; color: #64748b; font-style: italic; }
.cs-stack { display: flex; flex-direction: column; gap: 4px; min-height: 230px; }
.cs-frame { display: flex; align-items: center; gap: 14px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 8px; background: #fff; width: fit-content; }
.cs-frame.active { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.cs-frame.done { border-color: #047857; background: #ecfdf5; }
.cs-frame.waiting { opacity: 0.8; }
.cs-call { font-weight: 700; background: none; padding: 0; font-size: 18px; }
.cs-info { font-family: var(--slidev-font-mono, monospace); color: #334155; }
.cs-frame.base .cs-info { color: #c2410c; }
.cs-tag { font-size: 18px; color: #64748b; font-style: italic; }
.cs-tag.ret { color: #047857; font-weight: 700; font-style: normal; }
.cs-msg { margin: 0; min-height: 2.6em; font-size: 20px; }
</style>
