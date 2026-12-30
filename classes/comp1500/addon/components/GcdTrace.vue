<script setup lang="ts">
// Euclid's algorithm three ways, one step at a time: "sub" (repeated subtraction), "mod" (remainder), "rec" (recursion).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ mode?: 'sub' | 'mod' | 'rec' }>(), { mode: 'sub' })
const code = {
  sub: ['gcd(a, b):', '   while a ≠ b:', '      if a > b then', '         a ← a – b', '      else', '         b ← b – a', '   gcd = a'],
  mod: ['gcd(a, b):', '   while b ≠ 0:', '      t ← b', '      b ← a mod b', '      a ← t', '   gcd = a'],
  rec: ['gcd(a, b):', '   if b = 0:', '      gcd = a', '   else', '      gcd = gcd(b, a mod b)'],
}[props.mode]
const inputs = [[48, 18], [20, 8]]
const s = useSyncedState(`gcd-${props.mode}`, { d: 0, k: 0 })
type F = { at: number, a: number, b: number, t?: number, n: number, calls: string[], say: string, end?: boolean }
const frames = computed(() => {
  let [a, b] = inputs[s.d], n = 0, t: number | undefined
  const L: F[] = [], calls = [`gcd(${a}, ${b})`]
  const add = (at: number, say: string, end = false) => L.push({ at, a, b, t, n, calls: [...calls], say, end })
  if (props.mode === 'sub') {
    while (true) {
      if (a === b) { add(1, `${a} and ${b} are equal, so the loop ends.`); break }
      add(1, `${a} and ${b} are different, so repeat.`)
      if (a > b) { add(2, `${a} is greater than ${b}.`); const o = a; a -= b; n++; add(3, `${o} – ${b} = ${a}`) }
      else { add(4, `${b} is greater than ${a}.`); const o = b; b -= a; n++; add(5, `${o} – ${a} = ${b}`) }
    }
    add(6, `The greatest common divisor is ${a}.`, true)
  } else if (props.mode === 'mod') {
    while (b) {
      add(1, `b is ${b}, not 0, so repeat.`)
      t = b; add(2, `Remember ${b} in t.`)
      const o = b; b = a % b; n++; add(3, `${a} ÷ ${o} leaves the remainder ${b}.`)
      a = t; add(4, `Now a is ${a}.`)
    }
    add(1, 'b is 0, so the loop ends.')
    add(5, `The greatest common divisor is ${a}.`, true)
  } else {
    while (b) {
      add(1, `b is ${b}, not 0, so go to else.`)
      const o = a, m = a % b
      a = b; b = m; n++; calls.push(`gcd(${a}, ${b})`)
      add(4, `${o} mod ${a} = ${m}. Ask an easier question: gcd(${a}, ${m}).`)
    }
    add(1, 'b is 0. This one is easy!')
    add(2, `The answer is ${a}. It goes back through every call.`, true)
  }
  return L
})
const c = computed(() => frames.value[s.k - 1])
const v = computed(() => c.value ?? { at: -1, a: inputs[s.d][0], b: inputs[s.d][1], t: undefined, n: 0, calls: [`gcd(${inputs[s.d].join(', ')})`], say: '', end: false })
const w = (x: number) => `${(100 * x) / inputs[s.d][0]}%`
</script>

<template>
  <div class="gt" @keydown.stop>
    <div class="gt-ctl"><button type="button" class="go" :disabled="s.k === frames.length" @click="s.k++">Next step</button><button type="button" :disabled="s.k === frames.length" @click="s.k = frames.length">Run to the end</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button><button v-for="(x, i) in inputs" :key="i" type="button" :class="{ on: s.d === i }" :aria-pressed="s.d === i" @click="s.d = i; s.k = 0">{{ x.join(', ') }}</button></div>
    <div class="gt-m">
      <div class="gt-c"><div v-for="(x, i) in code" :key="i" :class="{ hot: v.at === i }">{{ x }}</div></div>
      <div v-if="mode === 'rec'" class="gt-s"><div v-for="(x, i) in v.calls" :key="i" class="call" :class="{ hot: i === v.calls.length - 1 }" :style="{ marginLeft: `${22 * i}px` }"><span>{{ x }}</span><b>{{ v.end ? `= ${v.a}` : i === v.calls.length - 1 ? '= ?' : '↴' }}</b></div></div>
      <div v-else class="gt-s">
        <div class="bar"><b>a</b><i><u :style="{ width: w(v.a) }" /></i><strong class="va">{{ v.a }}</strong></div>
        <div class="bar o"><b>b</b><i><u :style="{ width: w(v.b) }" /></i><strong class="vb">{{ v.b }}</strong></div>
        <div v-if="mode === 'mod'" class="cnt">t = <strong>{{ v.t ?? '–' }}</strong></div>
        <div class="cnt">{{ mode === 'sub' ? 'Subtractions' : 'Divisions' }}: <strong class="n">{{ v.n }}</strong></div>
      </div>
    </div>
    <p aria-live="polite">{{ c?.say ?? 'Choose the numbers. Then press “Next step”.' }}</p>
  </div>
</template>

<style scoped>
.gt { display: flex; flex-direction: column; gap: 10px; }
.gt-ctl { display: flex; gap: 8px; }
.gt-ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.gt-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.gt-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.gt-ctl button:disabled { opacity: 0.45; cursor: default; }
.gt-m { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; align-items: center; min-height: 218px; }
.gt-c { padding: 6px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.gt-c div { height: 29px; padding: 0 12px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 29px; white-space: pre; border-radius: 6px; }
.gt .hot { background: #fed7aa; font-weight: 700; }
.gt-s { display: flex; flex-direction: column; gap: 10px; }
.bar { display: grid; grid-template-columns: 20px 1fr 40px; gap: 10px; align-items: center; font-size: 24px; }
.bar i { display: block; height: 38px; border: 2px solid #cbd5e1; border-radius: 8px; background: #fff; overflow: hidden; }
.bar u { display: block; height: 100%; background: var(--c-accent, #3730a3); }
.bar.o u { background: var(--c-accent-2, #c2410c); }
.cnt { font-size: 21px; }
.call { display: flex; justify-content: space-between; width: 290px; padding: 5px 16px; font-size: 21px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; }
.gt p { margin: 0 !important; padding: 6px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
