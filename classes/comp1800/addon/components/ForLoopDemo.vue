<script setup lang="ts">
// Steps through a three-line program one line at a time:
//   for i in range(n):
//       print(i)
//   print('Done')
// It shows the values range(n) produces, which one i holds now, which line
// runs, and the output so far. n can be changed (0 to 6) before starting.
import { computed, onUnmounted, ref } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Phase = 'ready' | 'header' | 'body' | 'after' | 'done'

const s = useSyncedState('forloopdemo', {
  n: 4,
  idx: -1,
  phase: 'ready' as Phase,
  runs: 0,
  output: [] as string[],
})

const values = computed(() => Array.from({ length: s.n }, (_, k) => k))
const line = computed(() => ({ header: 1, body: 2, after: 3 } as Record<string, number>)[s.phase] ?? 0)

function step() {
  if (s.phase === 'ready') {
    if (s.n === 0) { s.phase = 'after' }
    else { s.idx = 0; s.phase = 'header' }
  }
  else if (s.phase === 'header') {
    s.output = [...s.output, String(s.idx)]
    s.runs += 1
    s.phase = 'body'
  }
  else if (s.phase === 'body') {
    if (s.idx + 1 < s.n) { s.idx += 1; s.phase = 'header' }
    else { s.phase = 'after' }
  }
  else if (s.phase === 'after') {
    s.output = [...s.output, 'Done']
    s.phase = 'done'
  }
  if (s.phase === 'done')
    stop()
}

const timer = ref<ReturnType<typeof setInterval> | null>(null)
function stop() {
  if (timer.value) { clearInterval(timer.value); timer.value = null }
}
function run() {
  if (timer.value) { stop(); return }
  if (s.phase === 'done') return
  timer.value = setInterval(step, 800)
}
function reset() {
  stop()
  Object.assign(s, { idx: -1, phase: 'ready', runs: 0, output: [] })
}
function setN(d: number) {
  if (s.phase !== 'ready') return
  s.n = Math.min(6, Math.max(0, s.n + d))
}
onUnmounted(stop)

const message = computed(() => {
  const list = values.value.join(', ')
  switch (s.phase) {
    case 'ready': return `Ready. range(${s.n}) will give ${s.n === 0 ? 'no values' : list}. Press Step.`
    case 'header': return `Line 1: i takes the next value from range(${s.n}): i = ${s.idx}.`
    case 'body': return `Line 2: the indented body runs and prints ${s.idx}. The body has run ${s.runs} time${s.runs === 1 ? '' : 's'}.`
    case 'after': return s.n === 0
      ? `Line 1: range(0) has no values, so the body never runs. Python skips to line 3.`
      : `No values left in range(${s.n}), so the loop ends after ${s.runs} runs. Python goes to line 3.`
    default: return s.n === 0
      ? `Line 3 printed Done. The body ran 0 times, because range(0) has no values.`
      : `Line 3 printed Done. The body ran ${s.runs} time${s.runs === 1 ? '' : 's'}, once for each value of i.`
  }
})
</script>

<template>
  <div class="fl" @keydown.stop>
    <div class="fl-left">
      <div class="fl-code" role="group" aria-label="Program">
        <div class="fl-line" :class="{ on: line === 1 }">
          <span class="fl-mark">{{ line === 1 ? '▶' : '' }}</span><span class="fl-no">1</span><span class="src"><b class="kw">for</b> i <b class="kw">in</b> range({{ s.n }}):</span>
        </div>
        <div class="fl-line" :class="{ on: line === 2 }">
          <span class="fl-mark">{{ line === 2 ? '▶' : '' }}</span><span class="fl-no">2</span><span class="src">{{ '    ' }}print(i)</span>
        </div>
        <div class="fl-line" :class="{ on: line === 3 }">
          <span class="fl-mark">{{ line === 3 ? '▶' : '' }}</span><span class="fl-no">3</span><span class="src">print('Done')</span>
        </div>
      </div>

      <div class="fl-btns">
        <button type="button" :disabled="s.phase !== 'ready' || s.n === 0" aria-label="Decrease n" @click="setN(-1)">n −</button>
        <button type="button" :disabled="s.phase !== 'ready' || s.n === 6" aria-label="Increase n" @click="setN(1)">n +</button>
        <button type="button" class="main" :disabled="s.phase === 'done'" @click="step">Step</button>
        <button type="button" class="main" :disabled="s.phase === 'done'" @click="run">{{ timer ? 'Pause' : 'Run' }}</button>
        <button type="button" @click="reset">Reset</button>
      </div>

      <p class="fl-msg" aria-live="polite">{{ message }}</p>
    </div>

    <div class="fl-right">
      <div class="fl-lab">Values from <code>range({{ s.n }})</code></div>
      <div class="fl-vals">
        <span v-if="!s.n" class="fl-none">no values</span>
        <span
          v-for="v in values" :key="v" class="fl-val"
          :class="{ cur: v === s.idx && (s.phase === 'header' || s.phase === 'body'), used: v < s.idx || ((s.phase === 'after' || s.phase === 'done') && s.n > 0) || (v === s.idx && s.phase === 'body') }"
        >{{ v }}<small v-if="v === s.idx && (s.phase === 'header' || s.phase === 'body')">i</small></span>
      </div>

      <div class="fl-row">
        <div class="mem-row"><span class="mem-label">i</span><span class="mem-value">{{ s.idx < 0 ? '–' : s.idx }}</span></div>
        <div class="fl-count">body runs: <b>{{ s.runs }}</b></div>
      </div>

      <div class="fl-lab">Output</div>
      <div class="fl-out">
        <span v-if="!s.output.length" class="fl-none">nothing printed yet</span>
        <div v-for="(o, k) in s.output" :key="k">{{ o }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fl { display: grid; grid-template-columns: 1.1fr 1fr; gap: 28px; align-items: start; }
.fl-code { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 8px 0; }
.fl-line { display: flex; align-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 1.6; padding: 0 12px; }
.fl-line .src { white-space: pre; color: var(--c-ink, #0f172a); }
.fl-line.on { background: var(--c-accent-soft, #eef2ff); box-shadow: inset 4px 0 0 var(--c-accent, #3730a3); }
.fl-mark { width: 26px; color: var(--c-accent, #3730a3); }
.fl-no { width: 30px; color: var(--c-muted, #475569); font-size: 18px; }
.kw { color: var(--c-accent-2, #c2410c); font-weight: 700; }
.fl-btns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.fl-btns button { font: inherit; font-size: 18px; padding: 2px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.fl-btns button.main { background: var(--c-accent, #3730a3); color: #fff; }
.fl-btns button:disabled { opacity: 0.4; cursor: default; }
.fl-msg { margin: 12px 0 0; font-size: 20px; line-height: 1.35; min-height: 82px; color: var(--c-ink, #0f172a); }
.fl-lab { font-size: 18px; color: var(--c-muted, #475569); margin-bottom: 4px; }
.fl-vals { display: flex; gap: 8px; min-height: 60px; margin-bottom: 4px; }
.fl-val { position: relative; width: 46px; height: 46px; display: grid; place-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; border: 2px solid var(--c-line, #94a3b8); border-radius: 8px; background: #fff; color: var(--c-ink, #0f172a); }
.fl-val.used { background: #e2e8f0; color: var(--c-muted, #475569); border-style: dashed; }
.fl-val.cur { border: 3px solid var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); border-style: solid; }
.fl-val small { position: absolute; bottom: -24px; font-size: 18px; color: var(--c-accent-2, #c2410c); }
.fl-none { font-size: 18px; color: var(--c-muted, #475569); align-self: center; }
.fl-row { display: flex; align-items: center; gap: 24px; margin: 10px 0 6px; }
.fl-count { font-size: 20px; }
.fl-out { font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.3; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); padding: 6px 12px; height: 124px; overflow: hidden; column-count: 2; column-gap: 28px; }
</style>
