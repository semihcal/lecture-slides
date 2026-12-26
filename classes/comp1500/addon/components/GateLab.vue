<script setup lang="ts">
// Pick a gate, switch its inputs, and watch the output and its truth table.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type G = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR'
const gates: { t: G, f: (a: number, b: number) => number, n: string, bar?: boolean, say: string, tip: number }[] = [
  { t: 'AND', f: (a, b) => a & b, n: 'A · B', say: '1 only if both inputs are 1', tip: 50 },
  { t: 'OR', f: (a, b) => a | b, n: 'A + B', say: '1 if at least one input is 1', tip: 56 },
  { t: 'NOT', f: a => 1 - a, n: 'A', bar: true, say: 'The opposite of the input', tip: 48 },
  { t: 'NAND', f: (a, b) => 1 - (a & b), n: 'A · B', bar: true, say: 'NOT AND: the opposite of AND', tip: 62 },
  { t: 'NOR', f: (a, b) => 1 - (a | b), n: 'A + B', bar: true, say: 'NOT OR: the opposite of OR', tip: 68 },
]
const s = useSyncedState('gate-lab', { g: 0, a: 0, b: 0 })
const g = computed(() => gates[s.g])
const one = computed(() => g.value.t === 'NOT')
const out = computed(() => g.value.f(s.a, s.b))
const rows = computed(() => one.value ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]])
const col = (v: number) => (v ? '#c2410c' : '#64748b')
</script>

<template>
  <div class="gl" @keydown.stop>
    <div class="gl-ctl"><button v-for="(x, k) in gates" :key="x.t" type="button" :class="{ on: s.g === k }" :aria-pressed="s.g === k" @click="s.g = k">{{ x.t }}</button></div>
    <div class="gl-two">
      <div class="gl-pic">
        <div class="gl-in"><button type="button" :class="{ hot: s.a }" @click="s.a = 1 - s.a">A = {{ s.a }}</button><button v-if="!one" type="button" :class="{ hot: s.b }" @click="s.b = 1 - s.b">B = {{ s.b }}</button></div>
        <svg viewBox="0 0 150 80" role="img" :aria-label="`${g.t} gate`">
          <template v-if="one"><path d="M0 40 H48" :stroke="col(s.a)" stroke-width="4" /></template>
          <template v-else><path d="M0 20 H24 V29 H54" fill="none" :stroke="col(s.a)" stroke-width="4" /><path d="M0 60 H24 V51 H54" fill="none" :stroke="col(s.b)" stroke-width="4" /></template>
          <path :d="`M${46 + g.tip} 40 H150`" :stroke="col(out)" stroke-width="4" />
          <LogicGate :type="g.t" :x="46" :y="18" :on="!!out" />
        </svg>
        <div class="gl-o" :class="{ hot: out }">{{ out }}</div>
      </div>
      <table>
        <thead><tr><th>A</th><th v-if="!one">B</th><th>{{ one ? 'NOT A' : `A ${g.t} B` }}</th></tr></thead>
        <tbody><tr v-for="r in rows" :key="r.join()" :class="{ now: r[0] === s.a && (one || r[1] === s.b) }"><td>{{ r[0] }}</td><td v-if="!one">{{ r[1] }}</td><td><b>{{ g.f(r[0], r[1]) }}</b></td></tr></tbody>
      </table>
    </div>
    <p aria-live="polite"><b>{{ g.t }}</b> is written <span class="gl-n" :class="{ bar: g.bar }">{{ g.n }}</span>. {{ g.say }}.</p>
  </div>
</template>

<style scoped>
.gl { display: flex; flex-direction: column; gap: 18px; }
.gl-ctl { display: flex; gap: 10px; }
.gl button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.gl button.on { background: var(--c-accent, #3730a3); color: #fff; }
.gl-two { display: grid; grid-template-columns: 1.5fr 1fr; gap: 30px; align-items: center; min-height: 240px; }
.gl-pic { display: flex; align-items: center; gap: 6px; }
.gl-in { display: flex; flex-direction: column; gap: 34px; }
.gl-in button { font-size: 24px; white-space: nowrap; border-color: #64748b; color: #0f172a; border-radius: 12px; }
.gl-in button.hot, .gl-o.hot { background: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); color: #fff; }
.gl-pic svg { flex: 1; }
.gl-o { width: 62px; height: 62px; display: grid; place-items: center; font-size: 34px; font-weight: 700; border: 3px solid #64748b; border-radius: 12px; background: #fff; }
.gl table { margin: 0; font-size: 23px; text-align: center; }
.gl th, .gl td { padding: 7px 14px !important; text-align: center !important; }
.gl tr.now td { background: #fed7aa; }
.gl p { margin: 0 !important; font-size: 23px; }
.gl-n { padding: 2px 8px 0; font-weight: 700; }
.gl-n.bar { border-top: 3px solid currentColor; }
</style>
