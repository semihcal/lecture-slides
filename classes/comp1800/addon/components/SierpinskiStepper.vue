<script setup lang="ts">
// sierpinski(yertle, p1, p2, p3, depth) on the lecture's call
// ([-225, -250], [225, -250], [0, 225]). Draws one drawTriangle() call at a
// time in the order the recursion makes them; depth 0-6, 3**depth triangles.
// Points are shown the way Python prints them (lists of ints, tuples of floats).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Pt = { v: [number, number]; list: boolean }
type Tri = { p: [Pt, Pt, Pt]; path: number[] }
const START: [Pt, Pt, Pt] = [{ v: [-225, -250], list: true }, { v: [225, -250], list: true }, { v: [0, 225], list: true }]
const COLORS = ['#3730a3', '#c2410c', '#047857']

const s = useSyncedState('sierpinski', { depth: 3, step: 0 })

const mid = (a: Pt, b: Pt): Pt => ({ v: [(a.v[0] + b.v[0]) / 2, (a.v[1] + b.v[1]) / 2], list: false })
const tris = computed<Tri[]>(() => {
  const out: Tri[] = []
  const rec = (p1: Pt, p2: Pt, p3: Pt, d: number, path: number[]) => {
    if (d > 0) {
      rec(p1, mid(p1, p2), mid(p1, p3), d - 1, [...path, 0])
      rec(p2, mid(p2, p3), mid(p2, p1), d - 1, [...path, 1])
      rec(p3, mid(p3, p1), mid(p3, p2), d - 1, [...path, 2])
    } else out.push({ p: [p1, p2, p3], path })
  }
  rec(START[0], START[1], START[2], s.depth, [])
  return out
})
const pyF = (v: number) => (Number.isInteger(v) ? `${v}.0` : String(v))
const fmt = (p: Pt) => (p.list ? `[${p.v[0]}, ${p.v[1]}]` : `(${pyF(p.v[0])}, ${pyF(p.v[1])})`)
const poly = (t: Tri) => t.p.map(q => `${q.v[0]},${-q.v[1]}`).join(' ')
const current = computed(() => (s.step ? tris.value[s.step - 1] : null))
const total = computed(() => tris.value.length)
function setDepth(d: number) { s.depth = d; s.step = 0 }
const big = computed(() => Math.max(1, Math.round(total.value / 27)))
const message = computed(() => {
  if (s.step === 0) return `At depth ${s.depth}, sierpinski() reaches depth 0 ${total.value} times (3 to the power ${s.depth}), and each time it calls drawTriangle() once.`
  const where = current.value!.path.map(i => ['p1', 'p2', 'p3'][i]).join(' → ')
  return `drawTriangle() call ${s.step} of ${total.value}` + (where ? `, reached through the corners ${where}` : '') + (s.step === total.value ? '. The drawing is complete.' : '.')
})
</script>

<template>
  <div class="sp" @keydown.stop>
    <svg viewBox="-240 -240 480 505" class="sp-svg" role="img" :aria-label="`${s.step} of ${total} triangles drawn`">
      <polygon points="-225,250 225,250 0,-225" fill="none" stroke="#e2e8f0" stroke-width="2" />
      <polygon v-for="(t, i) in tris.slice(0, s.step)" :key="i" :points="poly(t)" :fill="i === s.step - 1 ? '#fde68a' : 'none'" :stroke="COLORS[t.path[0] ?? 0]" :stroke-width="s.depth > 4 ? 1.2 : 2.5" stroke-linejoin="round" />
    </svg>
    <div class="sp-right">
      <div class="sp-row" role="group" aria-label="Depth">
        <span class="sp-lab">depth</span>
        <button v-for="d in 7" :key="d" type="button" :class="{ on: s.depth === d - 1 }" :aria-pressed="s.depth === d - 1" @click="setDepth(d - 1)">{{ d - 1 }}</button>
      </div>
      <div class="sp-row">
        <button type="button" class="go" :disabled="s.step >= total" @click="s.step++">Next triangle ▶</button>
        <button v-if="big > 1" type="button" class="go" :disabled="s.step >= total" @click="s.step = Math.min(total, s.step + big)">+{{ big }}</button>
      </div>
      <div class="sp-row">
        <button type="button" class="go" :disabled="s.step >= total" @click="s.step = total">Draw all</button>
        <button type="button" class="go" :disabled="s.step === 0" @click="s.step = 0">Clear</button>
      </div>
      <p class="sp-count"><b>{{ s.step }}</b> of <b>{{ total }}</b> triangles</p>
      <div v-if="current" class="sp-call">
        <code>drawTriangle(yertle,</code>
        <code v-for="(q, i) in current.p" :key="i" class="pt">&nbsp;&nbsp;{{ fmt(q) }}{{ i < 2 ? ',' : ')' }}</code>
      </div>
      <p class="sp-msg" aria-live="polite">{{ message }}</p>
    </div>
  </div>
</template>

<style scoped>
.sp { display: grid; grid-template-columns: 400px minmax(0, 1fr); gap: 24px; font-size: 18px; }
.sp-svg { width: 100%; height: 390px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.sp-right { display: flex; flex-direction: column; gap: 8px; }
.sp-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.sp-row button { font-size: 18px; padding: 1px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.sp-row button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.sp-row button.go { font-weight: 700; }
.sp-row button:disabled { opacity: 0.45; cursor: default; }
.sp-lab { font-weight: 700; color: var(--c-accent, #3730a3); margin-right: 6px; }
.sp-count { margin: 4px 0 0; font-size: 20px; }
.sp-call { display: flex; flex-direction: column; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; padding: 4px 10px; }
.sp-call code { background: none; padding: 0; font-size: 18px; white-space: pre; }
.sp-msg { margin: 0; min-height: 3.9em; }
</style>
