<script setup lang="ts">
// The circuit for Output1 = ~a·b·~c + a·b·~c. "sim": switch the inputs and
// watch the signals. "trace": read the expression backwards, step by step.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ mode?: 'sim' | 'trace' }>(), { mode: 'sim' })
const s = useSyncedState(`circuit-lab-${props.mode}`, { a: 0, b: 0, c: 0, n: 0 })
const v = computed(() => {
  const { a, b, c } = s
  const m = 1 - a, q = 1 - c, p = m & b, n = a & b, x = p & q, y = n & q
  return { a, b, c, m, q, p, n, x, y, o: x | y } as Record<string, number>
})
const wires: [string, string][] = [
  ['a', 'M40 50 H200 M130 50 V281 H372'], ['b', 'M40 140 H330 V71 H372 M95 140 V303 H372'], ['c', 'M40 220 H150'],
  ['m', 'M248 49 H372'], ['q', 'M198 220 H480 V92 H540 M440 220 V270 H540'], ['p', 'M420 60 H480 V70 H540'],
  ['n', 'M420 292 H540'], ['x', 'M590 81 H650 V165 H700'], ['y', 'M590 281 H650 V187 H700'], ['o', 'M750 176 H806'],
]
const dots = [['a', 130, 50], ['b', 95, 140], ['c', 440, 220]] as const
const gates = [['NOT', 200, 28, 'm'], ['NOT', 150, 198, 'q'], ['AND', 370, 38, 'p'], ['AND', 540, 59, 'x'], ['AND', 370, 270, 'n'], ['AND', 540, 259, 'y'], ['OR', 694, 154, 'o']] as const
const steps = [
  { e: '?', say: 'Start at the output and work backward.', l: '', g: '' },
  { e: 'x + y', say: 'The last gate is OR. Call its inputs x and y.', l: 'xy', g: 'o' },
  { e: 'p · q + y', say: 'x comes from an AND gate with inputs p and q.', l: 'xypq', g: 'x' },
  { e: 'm · b · q + y', say: 'p comes from an AND gate with inputs m and b.', l: 'xypqm', g: 'p' },
  { e: '~a · b · ~c + y', say: 'm is NOT a, and q is NOT c.', l: 'xypqm', g: 'mq' },
  { e: '~a · b · ~c + n · q', say: 'Now the lower half: y comes from an AND gate with inputs n and q.', l: 'xypqmn', g: 'y' },
  { e: '~a · b · ~c + a · b · ~c', say: 'n is a AND b, and q is NOT c. Done!', l: 'xypqmn', g: 'n' },
]
const names = { x: [612, 72], y: [612, 306], p: [446, 50], q: [496, 212], m: [300, 40], n: [470, 318] } as Record<string, number[]>
const sim = computed(() => props.mode === 'sim')
const st = computed(() => steps[s.n])
const col = (k: string) => (sim.value ? (v.value[k] ? '#c2410c' : '#64748b') : '#64748b')
</script>

<template>
  <div class="cl" :class="{ tr: !sim }" @keydown.stop>
    <svg viewBox="-6 0 904 330" role="img" aria-label="Circuit with inputs a, b and c, two NOT gates, four AND gates and one OR gate">
      <path v-for="[k, d] in wires" :key="k" :d="d" fill="none" :stroke="col(k)" :stroke-width="sim && v[k] ? 5 : 3" />
      <circle v-for="[k, x, y] in dots" :key="k" :cx="x" :cy="y" r="6" :fill="col(k === 'c' ? 'q' : k)" />
      <LogicGate v-for="[t, x, y, k] in gates" :key="k" :type="t" :x="x" :y="y" :on="sim ? !!v[k] : st.g.includes(k)" />
      <g style="font-size: 26px; font-weight: 700; fill: #0f172a" text-anchor="middle">
        <template v-if="sim">
          <g v-for="[k, y] in ([['a', 50], ['b', 140], ['c', 220]] as const)" :key="k" class="tap" role="button" tabindex="0" :aria-label="`Input ${k} is ${s[k]}. Change it.`" @click="s[k] = 1 - s[k]" @keydown.enter="s[k] = 1 - s[k]">
            <rect x="0" :y="y - 22" width="76" height="44" rx="10" :fill="s[k] ? '#c2410c' : '#fff'" :stroke="s[k] ? '#c2410c' : '#64748b'" stroke-width="3" />
            <text x="38" :y="y + 9" style="font-size: 23px; font-weight: 700" :style="{ fill: s[k] ? '#fff' : '#0f172a' }">{{ k }} = {{ s[k] }}</text>
          </g>
          <circle cx="834" cy="176" r="28" :fill="v.o ? '#c2410c' : '#fff'" :stroke="v.o ? '#c2410c' : '#64748b'" stroke-width="3" /><text x="834" y="186" style="font-size: 28px; font-weight: 700" :style="{ fill: v.o ? '#fff' : '#0f172a' }">{{ v.o }}</text>
          <text x="826" y="236" style="font-size: 21px">Output</text>
        </template>
        <template v-else>
          <text x="22" y="59">a</text><text x="22" y="149">b</text><text x="22" y="229">c</text><text x="850" y="184" style="font-size: 21px">Output</text>
          <text v-for="k in st.l" :key="k" :x="names[k][0]" :y="names[k][1]" style="font-size: 27px; font-style: italic; fill: #c2410c">{{ k }}</text>
        </template>
      </g>
    </svg>
    <p v-if="sim" class="cl-msg" aria-live="polite">a = {{ s.a }}, b = {{ s.b }}, c = {{ s.c }} gives <b>Output = {{ v.o }}</b>. {{ v.o ? 'You found one!' : 'Can you make the output 1?' }}</p>
    <template v-else>
      <!-- Kept above the bottom edge: Slidev's hidden toolbar covers the bottom left corner. -->
      <div class="cl-ex" aria-live="polite"><div>Output = <b>{{ st.e }}</b></div><p>{{ st.say }}</p></div>
      <div class="cl-ctl"><button type="button" :disabled="!s.n" @click="s.n--">Back</button><button type="button" class="go" :disabled="s.n === steps.length - 1" @click="s.n++">Next step</button><span>Step {{ s.n }} of {{ steps.length - 1 }}</span></div>
    </template>
  </div>
</template>

<style scoped>
.cl { display: flex; flex-direction: column; gap: 12px; }
.cl-ctl { order: -1; }
.cl svg { display: block; height: 290px; margin: 0 auto; }
.cl.tr svg { height: 266px; }
.tap { cursor: pointer; outline: none; }
.tap:focus-visible rect { stroke: #0f172a; stroke-width: 5; }
.cl-msg { margin: 0 !important; font-size: 24px; text-align: center; }
.cl-ex { padding: 4px 18px; border-left: 6px solid var(--c-accent-2, #c2410c); background: #fff7ed; font-size: 25px; }
.cl-ex p { margin: 0 !important; font-size: 21px; }
.cl-ctl { display: flex; align-items: center; gap: 12px; font-size: 20px; }
.cl button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.cl button:disabled { opacity: 0.45; cursor: default; }
.cl .go { border-color: var(--c-accent-2, #c2410c) !important; color: var(--c-accent-2, #c2410c) !important; }
</style>
