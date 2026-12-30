<script setup lang="ts">
// A Turing machine to run by hand: click the rule that fits, or use Next step. `rules` are [state, read, write, next state, move]; b is a blank.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ name: string; rules: [number, string, string, number, string][]; inputs: { t: string; m?: string }[]; start?: number; at?: number; endless?: boolean }>()
const s = useSyncedState(`turing-${props.name}`, { i: 0, k: 0, bad: -1 })
const R = (st: number, x: string) => props.rules.findIndex(r => r[0] === st && r[1] === x)
// The whole run is worked out again from the input, so all windows show the same step.
const run = computed(() => {
  const tape: Record<number, string> = {}
  ;[...props.inputs[s.i].t].forEach((c, j) => { tape[j] = c })
  let pos = props.at ?? 0, st = props.start ?? 1, last = -1, wrote = -9, read = ''
  for (let n = 0; n < s.k; n++) {
    last = R(st, tape[pos] ?? 'b')
    if (last < 0) break
    const r = props.rules[last]
    read = r[1]; tape[pos] = r[2]; wrote = pos; st = r[3]; pos += r[4] === 'R' ? 1 : -1
  }
  const see = tape[pos] ?? 'b'
  const used = Object.keys(tape).map(Number).filter(j => tape[j] !== 'b').sort((a, b) => a - b)
  const out = used.length ? Array.from({ length: used[used.length - 1] - used[0] + 1 }, (_, j) => tape[used[0] + j] ?? 'b').join('') : 'only blanks'
  return { tape, pos, st, last, wrote, read, see, fit: R(st, see), out }
})
const from = computed(() => (run.value.pos > 7 ? run.value.pos - 7 : -1))
const cells = computed(() => Array.from({ length: 10 }, (_, j) => ({ j: from.value + j, c: run.value.tape[from.value + j] ?? 'b' })))
const x = computed(() => 34 + (run.value.pos - from.value) * 80 + 40)
const N = (c: string) => (c === 'b' ? 'a blank' : c), D = (d: string) => (d === 'R' ? 'right' : 'left')
const step = () => { s.bad = -1; if (run.value.fit >= 0) s.k++ }
const pick = (i: number) => { if (i === run.value.fit) step(); else s.bad = i }
const reset = (i: number) => { s.i = i; s.k = 0; s.bad = -1 }
const more = () => { s.bad = -1; s.k += 100 }
const say = computed(() => {
  const q = run.value
  if (s.bad >= 0) return q.fit < 0 ? 'The machine has stopped. No rule fits any more.' : `Not this rule. The head is in state ${q.st} and reads ${N(q.see)}.`
  if (q.fit < 0) return `HALT after ${s.k} ${s.k === 1 ? 'step' : 'steps'}: no rule fits. Output: ${q.out}. ${props.inputs[s.i].m ?? ''}`
  const next = `Now: state ${q.st}, reading ${N(q.see)}. Which rule fits?`
  if (!s.k) return next
  if (props.endless) return `${s.k} steps, and still running …`
  const r = props.rules[q.last]
  return `Step ${s.k}: read ${N(r[1])}, wrote ${N(r[2])}, moved ${D(r[4])}. Now: state ${q.st}, reading ${N(q.see)}.`
})
</script>

<template>
  <div class="tml" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="run.fit < 0" @click="step">Next step</button><button v-if="endless" type="button" class="go" @click="more">100 more steps</button><button type="button" :disabled="!s.k && s.bad < 0" @click="reset(s.i)">Start again</button><span v-if="inputs.length > 1" class="in">Input: <button v-for="(p, i) in inputs" :key="i" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="reset(i)">{{ p.t }}</button></span></div>
    <svg viewBox="0 0 868 138" role="img" :aria-label="`Tape. The head is in state ${run.st} and reads ${N(run.see)}`" text-anchor="middle" fill="#0f172a">
      <g v-for="(c, j) in cells" :key="j"><rect :x="34 + j * 80" y="4" width="80" height="62" :fill="c.j === run.pos ? '#fed7aa' : c.j === run.wrote ? '#e0e7ff' : '#fff'" stroke="#475569" stroke-width="3" /><text :x="74 + j * 80" y="46" :fill="c.c === 'b' ? '#64748b' : '#0f172a'" style="font-size: 32px; font-weight: 700; font-family: var(--slidev-font-mono, monospace)">{{ c.c }}</text></g>
      <text x="15" y="42" style="font-size: 26px">…</text><text x="853" y="42" style="font-size: 26px">…</text>
      <path :d="`M${x} 70 l-15 22 h30 z`" fill="#c2410c" /><rect :x="x - 54" y="92" width="108" height="40" rx="9" fill="#c2410c" /><text :x="x" y="120" fill="#fff" style="font-size: 22px; font-weight: 700">state {{ run.st }}</text>
    </svg>
    <div class="tml-r" :class="{ one: rules.length < 2 }"><button v-for="(r, i) in rules" :key="i" type="button" :class="{ last: i === run.last && s.bad < 0, no: i === s.bad }" @click="pick(i)"><b>State {{ r[0] }}, read {{ r[1] }}</b><span>→ write {{ r[2] }}, state {{ r[3] }}, {{ D(r[4]) }}</span></button></div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.tml { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.tml { gap: 11px; } .tml svg { display: block; width: 100%; height: 138px; }
.in { margin-left: auto; display: flex; gap: 8px; align-items: center; font-size: 20px; font-weight: 600; } .tml .in button { font-family: var(--slidev-font-mono, monospace); }
.tml-r { display: grid; grid-template-columns: 1fr 1fr; gap: 7px 14px; } .tml-r.one { grid-template-columns: 1fr; }
.tml-r button { display: flex; gap: 10px; padding: 4px 12px; font: inherit; font-size: 20px; line-height: 1.45; text-align: left; white-space: nowrap; border: 2px solid var(--c-accent, #3730a3); border-radius: 9px; background: #fff; color: #0f172a; cursor: pointer; }
.tml-r .last { background: #e0e7ff; box-shadow: 0 0 0 2px var(--c-accent, #3730a3); } .tml-r .no { border-style: dashed; border-color: var(--c-accent-2, #c2410c); background: #fff7ed; }
.tml .say { font-size: 21px; }
</style>
