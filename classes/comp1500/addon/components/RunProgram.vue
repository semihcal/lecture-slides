<script setup lang="ts">
// Runs a textbook-style program one instruction at a time. "add": a = b + c.
// "max": if a > b then c = a else c = b. Data is at 100-102, code starts at 50.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ mode?: 'add' | 'max' }>(), { mode: 'add' })
const add = props.mode === 'add'
const code = add ? ['LOAD 101', 'ADD 102', 'STORE 100', '• • •'] : ['COMPARE 100, 101', 'JUMPGT 54', 'MOVE 101, 102', 'JUMP 55', 'MOVE 100, 102', '• • •']
const algo = add ? ['Set a to b + c'] : ['If a > b then', '   set c to a', 'Else', '   set c to b']
const data = add ? [[1, 5, 7]] : [[9, 4, 0], [2, 6, 0]]
const s = useSyncedState(`run-program-${props.mode}`, { k: 0, d: 0 })
const m = computed(() => {
  const mem = [...data[s.d]]
  let pc = 50, r: number | string = '–', flag = '–', last = -1, hot = -1, say = 'The program is waiting. The PC points to address 50.'
  for (let i = 0; i < s.k; i++) {
    const [op, x, y] = code[pc - 50].replace(',', '').split(' ')
    last = pc
    hot = -1
    pc++
    if (op === 'LOAD') { r = mem[+x - 100]; say = `LOAD 101 copies b, which is ${r}, into register R.` }
    if (op === 'ADD') { const v = mem[+x - 100]; say = `ADD 102 adds c to R: ${r} + ${v} = ${+r + v}.`; r = +r + v }
    if (op === 'STORE') { mem[+x - 100] = +r; hot = +x - 100; say = `STORE 100 copies ${r} from R into a. Done!` }
    if (op === 'COMPARE') { const [a, b] = mem; flag = a > b ? '>' : a === b ? '=' : '<'; say = `COMPARE: ${a} ${flag} ${b}. The processor remembers this result.` }
    if (op === 'JUMPGT') { const go = flag === '>'; if (go) pc = +x; say = go ? 'JUMPGT 54: a is greater, so jump to 54.' : 'JUMPGT 54: a is not greater, so do not jump. Go on to 52.' }
    if (op === 'JUMP') { pc = +x; say = 'JUMP 55 always jumps. It skips the other MOVE.' }
    if (op === 'MOVE') { mem[+y - 100] = mem[+x - 100]; hot = +y - 100; say = `MOVE ${x}, ${y} copies ${x === '100' ? 'a' : 'b'}, which is ${mem[+x - 100]}, into c.` }
  }
  return { mem, pc, r, flag, last, hot, say, end: pc === 49 + code.length }
})
</script>

<template>
  <div class="rp" @keydown.stop>
    <div class="rp-ctl"><button type="button" class="go" :disabled="m.end" @click="s.k++">Run next instruction</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button><template v-if="!add"><button v-for="(d, i) in data" :key="i" type="button" :class="{ on: s.d === i }" :aria-pressed="s.d === i" @click="s.d = i; s.k = 0">a = {{ d[0] }}, b = {{ d[1] }}</button></template></div>
    <div class="rp-main">
      <div>
        <h4>Algorithm</h4>
        <pre>{{ algo.join('\n') }}</pre>
        <div class="rp-regs"><span><b>PC</b><i>{{ m.pc }}</i></span><span v-if="add"><b>R</b><i>{{ m.r }}</i></span><span v-else><b>Result</b><i>{{ m.flag }}</i></span></div>
      </div>
      <div>
        <h4>Program in memory</h4>
        <div v-for="(c, i) in code" :key="i" class="rp-line" :class="{ next: m.pc === 50 + i, done: m.last === 50 + i }"><b>{{ 50 + i }}</b><code>{{ c }}</code><em>{{ m.pc === 50 + i ? '← PC' : m.last === 50 + i ? 'done' : '' }}</em></div>
      </div>
      <div>
        <h4>Data in memory</h4>
        <div v-for="(v, i) in m.mem" :key="i" class="rp-line dat" :class="{ done: m.hot === i }"><b>{{ 100 + i }}</b><span>{{ 'abc'[i] }}</span><code>{{ v || '–' }}</code></div>
      </div>
    </div>
    <p aria-live="polite">{{ m.say }}</p>
  </div>
</template>

<style scoped>
.rp { display: flex; flex-direction: column; gap: 14px; }
.rp-ctl { display: flex; gap: 10px; }
.rp-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.rp-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.rp-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.rp-ctl button:disabled { opacity: 0.45; cursor: default; }
.rp-main { display: grid; grid-template-columns: 0.85fr 1.5fr 0.85fr; gap: 24px; }
.rp h4 { margin: 0 0 6px; font-size: 20px; font-weight: 700; color: var(--c-accent, #3730a3); }
.rp pre { margin: 0 0 14px; padding: 8px 12px; font-family: inherit; font-size: 21px; line-height: 1.4; white-space: pre-wrap; border-radius: 10px; background: var(--c-accent-soft, #eef2ff); }
.rp-regs { display: flex; gap: 10px; }
.rp-regs span { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 4px; font-size: 19px; border: 3px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; }
.rp-regs i { font-style: normal; font-size: 27px; line-height: 1.3; font-weight: 700; }
.rp-line { display: grid; grid-template-columns: 50px 1fr 64px; align-items: center; height: 38px; padding: 0 10px; margin-bottom: 4px; font-size: 20px; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; }
.rp-line b { color: var(--c-accent, #3730a3); }
.rp-line code { font-size: 20px; background: none !important; color: inherit !important; padding: 0 !important; }
.rp-line em { font-style: normal; font-size: 18px; font-weight: 700; text-align: right; }
.rp-line.next { border: 3px solid var(--c-accent, #3730a3); }
.rp-line.done { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.rp-line.dat { grid-template-columns: 50px 30px 1fr; }
.rp-line.dat code { text-align: center; font-weight: 700; font-size: 23px; }
.rp p { margin: 0 !important; padding: 8px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
