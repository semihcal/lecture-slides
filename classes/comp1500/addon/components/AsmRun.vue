<script setup lang="ts">
// Runs a program in the textbook's assembly language, one instruction at a time.
// program: "abs" prints |A + B|, "loop" is "while a > b", "sum" adds numbers until a negative one.
// numeric: show addresses instead of labels. COMPARE X compares cell X with R: GT means X > R.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ program?: 'abs' | 'loop' | 'sum', numeric?: boolean }>(), { program: 'abs' })
type P = { code: string[], data: Record<string, number>, sets: { name: string, data?: Record<string, number>, input?: number[] }[], pseudo?: string[] }
const programs: Record<string, P> = {
  abs: {
    code: [':LOAD A', ':ADD B', ':STORE C', ':COMPARE ZERO', ':JUMPGT NEGATE', ':STORE D', ':JUMP OUTPUT', 'NEGATE:LOAD ZERO', ':SUBTRACT C', ':STORE D', 'OUTPUT:OUT D', ':HALT'],
    data: { A: 6, B: 7, C: 0, D: 0, ZERO: 0 },
    sets: [{ name: '6 and 7' }, { name: '–9 and 4', data: { A: -9, B: 4 } }],
  },
  loop: {
    code: [':IN A', ':IN B', 'LOOP1:LOAD A', ':COMPARE B', ':JUMPGT LOOP1END', ':JUMPEQ LOOP1END', ':OUT A', ':LOAD A', ':SUBTRACT TWO', ':STORE A', ':JUMP LOOP1', 'LOOP1END:HALT'],
    data: { A: 0, B: 0, TWO: 2 },
    sets: [{ name: '7, 3', input: [7, 3] }, { name: '2, 5', input: [2, 5] }],
    pseudo: ['input a and b', 'while a > b do', '   print a', '   a = a – 2'],
  },
  sum: {
    code: [':CLEAR SUM', ':IN N', 'AGAIN:LOAD ZERO', ':COMPARE N', ':JUMPLT NEG', ':LOAD SUM', ':ADD N', ':STORE SUM', ':IN N', ':JUMP AGAIN', 'NEG:OUT SUM', ':HALT'],
    data: { SUM: 0, N: 0, ZERO: 0 },
    sets: [{ name: '5, 8, –1', input: [5, 8, -1] }, { name: '–1', input: [-1] }],
  },
}
const G = programs[props.program]
const lines = G.code.map((c) => { const [label, rest] = c.split(':'); const [op, arg] = rest.split(' '); return { label, op, arg } })
const names = Object.keys(G.data)
const at = (n: string) => (names.includes(n) ? lines.length + names.indexOf(n) : lines.findIndex(l => l.label === n))
const nm = (n?: string) => (!n ? '' : props.numeric ? String(at(n)) : n)
const f = (n: number) => String(n).replace('-', '–')
const s = useSyncedState(`asm-run-${props.program}-${props.numeric ? 'n' : 'l'}`, { d: 0, k: 0 })

const frames = computed(() => {
  const set = G.sets[s.d], mem = { ...G.data, ...set.data }, input = [...(set.input ?? [])], out: number[] = []
  let pc = 0, r: number | null = null, flag = '', end = false
  const L: any[] = []
  while (!end && L.length < 200) {
    const { op, arg } = lines[pc], me = pc, R = r ?? 0, x = mem[arg], n = nm(arg)
    let say = '', hot = names.includes(arg) ? arg : ''
    pc++
    if (op === 'LOAD') { r = x; say = `LOAD ${n} copies ${f(x)} into R.` }
    else if (op === 'STORE') { mem[arg] = R; say = `STORE ${n} copies ${f(R)} from R into ${props.numeric ? `cell ${n}` : n}.` }
    else if (op === 'CLEAR') { mem[arg] = 0; say = `CLEAR ${n} puts 0 into ${n}.` }
    else if (op === 'ADD') { r = R + x; say = `R was ${f(R)}. Add ${f(x)}, and R is ${f(r)}.` }
    else if (op === 'SUBTRACT') { r = R - x; say = `R was ${f(R)}. Subtract ${f(x)}, and R is ${f(r)}.` }
    else if (op === 'COMPARE') { flag = x > R ? 'GT' : x === R ? 'EQ' : 'LT'; say = `${props.numeric ? `Cell ${n}` : n} is ${f(x)} and R is ${f(R)}: ${f(x)} ${x > R ? '>' : x === R ? '=' : '<'} ${f(R)}, so ${flag} = 1.` }
    else if (op === 'JUMP') { pc = at(arg); say = `Always jump to ${n}.` }
    else if (op.startsWith('JUMP')) { const go = flag === op.slice(4); if (go) pc = at(arg); say = go ? `${op.slice(4)} = 1, so jump to ${n}.` : `${op.slice(4)} = 0, so do not jump. Go to the next line.` }
    else if (op === 'IN') { mem[arg] = input.shift()!; say = `The user types ${f(mem[arg])}. It goes into ${n}.` }
    else if (op === 'OUT') { out.push(x); say = `The screen shows ${f(x)}.` }
    else { end = true; hot = ''; say = 'HALT: the program stops.' }
    L.push({ at: me, mem: { ...mem }, r, flag, out: [...out], left: [...input], say, hot })
  }
  return L
})
const c = computed(() => frames.value[s.k - 1])
const mem = computed(() => c.value?.mem ?? { ...G.data, ...G.sets[s.d].data })
const left = computed(() => c.value?.left ?? G.sets[s.d].input ?? [])
</script>

<template>
  <div class="ar" @keydown.stop>
    <div class="ar-ctl"><button type="button" class="go" :disabled="s.k === frames.length" @click="s.k++">Next step</button><button type="button" :disabled="s.k === frames.length" @click="s.k = frames.length">Run to the end</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button><b>{{ program === 'abs' ? 'Data:' : 'Input:' }}</b><button v-for="(x, i) in G.sets" :key="x.name" type="button" :class="{ on: s.d === i }" :aria-pressed="s.d === i" @click="s.d = i; s.k = 0">{{ x.name }}</button></div>
    <div class="ar-main">
      <div class="ar-code"><div v-for="(l, i) in lines" :key="i" :class="{ hot: c?.at === i }"><i>{{ numeric ? i : l.label && `${l.label}:` }}</i><span>{{ l.op }}</span><span>{{ nm(l.arg) }}</span></div></div>
      <div class="ar-side">
        <div v-if="G.pseudo" class="ar-ps"><div v-for="x in G.pseudo" :key="x">{{ x }}</div></div>
        <div class="ar-v"><span class="r"><b>R</b><em>{{ c?.r == null ? '–' : f(c.r) }}</em></span><span v-for="n in names" :key="n" :class="{ hot: c?.hot === n }"><b>{{ nm(n) }}</b><em>{{ f(mem[n]) }}</em></span></div>
        <div class="ar-f"><span v-for="x in ['GT', 'EQ', 'LT']" :key="x" :class="{ hot: c?.flag === x }">{{ x }} = {{ c?.flag ? (c.flag === x ? 1 : 0) : '–' }}</span></div>
        <div v-if="program !== 'abs'" class="ar-o"><b>Still to read:</b> {{ left.map(f).join(', ') || 'nothing' }}</div>
        <div class="ar-o"><b>Screen:</b> <em>{{ c?.out.map(f).join(', ') || '–' }}</em></div>
      </div>
    </div>
    <p aria-live="polite">{{ c?.say ?? 'Predict the result. Then press “Next step”.' }}</p>
  </div>
</template>

<style scoped>
.ar { display: flex; flex-direction: column; gap: 7px; }
.ar-ctl { display: flex; gap: 8px; align-items: center; font-size: 19px; }
.ar-ctl b { margin-left: 8px; }
.ar-ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ar-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ar-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ar-ctl button:disabled { opacity: 0.45; cursor: default; }
.ar-main { display: grid; grid-template-columns: 1.15fr 1fr; gap: 20px; align-items: start; }
.ar-code { padding: 5px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.ar-code div { display: grid; grid-template-columns: 124px 124px 1fr; height: 25px; padding: 0 10px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 25px; border-radius: 6px; }
.ar-code i { font-style: normal; color: var(--c-accent, #3730a3); }
.ar .hot { background: #fed7aa; border-color: var(--c-accent-2, #c2410c); font-weight: 700; }
.ar-side { display: flex; flex-direction: column; gap: 7px; }
.ar-ps { padding: 4px 14px; border-radius: 9px; background: var(--c-accent-soft, #eef2ff); }
.ar-ps div { font-size: 18px; line-height: 23px; white-space: pre; }
.ar-v { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.ar-v span { display: flex; justify-content: space-between; align-items: center; padding: 1px 12px; font-size: 19px; border: 2px solid #94a3b8; border-radius: 9px; background: #fff; }
.ar-v .r { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.ar em { font-style: normal; font-size: 21px; font-weight: 700; }
.ar-f { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.ar-f span { text-align: center; padding: 2px 0; font-size: 18px; border: 2px solid #94a3b8; border-radius: 9px; background: #fff; }
.ar-o { padding: 2px 12px; font-size: 19px; border: 2px dashed #64748b; border-radius: 9px; background: #fff; }
.ar p { margin: 0 !important; padding: 5px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
