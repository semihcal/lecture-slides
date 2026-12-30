<script setup lang="ts">
// From a high-level program to its result: click a box or a tool to see what total = price + tax looks like there.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type B = { id: string, name: string, tool?: boolean, r: number, c: number, say: string, code: string }
const P: B[] = [
  { id: 'src', name: 'Your program', r: 1, c: 1, say: 'You write a high-level language. This text is called source code.', code: 'total = price + tax;' },
  { id: 'cmp', name: 'Compiler', tool: true, r: 1, c: 2, say: 'It translates the high-level language into low-level code. This is the hard part.', code: '1 line → 3 lines' },
  { id: 'asm', name: 'Low-level code', r: 1, c: 3, say: 'Assembly language, or something similar.', code: 'LOAD PRICE\nADD TAX\nSTORE TOTAL' },
  { id: 'ass', name: 'Assembler', tool: true, r: 1, c: 4, say: 'It turns each instruction into bits, as you did last time.', code: 'ADD → 0011' },
  { id: 'obj', name: 'Object code', r: 1, c: 5, say: 'Machine language, but not complete yet. Library code is missing.', code: '0000 0000 0000 1100\n0011 0000 0000 1101\n0001 0000 0000 1110' },
  { id: 'lnk', name: 'Linker', tool: true, r: 2, c: 1, say: 'It joins your code with library code into one program.', code: 'your code + library code' },
  { id: 'all', name: 'Full program', r: 2, c: 2, say: 'Complete object code. On Windows this is often an .exe file.', code: 'shop.exe' },
  { id: 'lod', name: 'Loader', tool: true, r: 2, c: 3, say: 'It copies the full program from storage into memory.', code: 'storage → RAM' },
  { id: 'mem', name: 'In memory', r: 2, c: 4, say: 'The program is in RAM and ready to run.', code: 'PC = address of the first instruction' },
  { id: 'cpu', name: 'Hardware', tool: true, r: 2, c: 5, say: 'The processor runs it: fetch, decode, execute.', code: '20 + 2' },
  { id: 'out', name: 'Result', r: 2, c: 6, say: 'You see the answer on the screen.', code: '22' },
  { id: 'lib', name: 'Library code', r: 3, c: 1, say: 'Ready-made parts by other people, for example the code that prints on the screen.', code: 'print, square root, …' },
]
const s = useSyncedState('compile-pipeline', { i: 0 })
</script>

<template>
  <div class="cp" @keydown.stop>
    <div class="cp-g">
      <button v-for="(b, i) in P" :key="b.id" type="button" :class="{ tool: b.tool, on: s.i === i, last: b.id === 'out' || b.id === 'lib', turn: b.id === 'obj', up: b.id === 'lib' }" :style="{ gridRow: b.r, gridColumn: b.c }" :aria-pressed="s.i === i" @click="s.i = i">{{ b.name }}</button>
      <div class="cp-key"><span>Square: code</span><span class="t">Round: a tool that works on it</span></div>
    </div>
    <div class="cp-d" aria-live="polite"><div><b>{{ P[s.i].name }}</b><p>{{ P[s.i].say }}</p></div><pre>{{ P[s.i].code }}</pre></div>
  </div>
</template>

<style scoped>
.cp { display: flex; flex-direction: column; gap: 16px; }
.cp-g { display: grid; grid-template-columns: repeat(6, 1fr); gap: 20px 26px; }
.cp-g button { position: relative; height: 54px; padding: 0 2px; font: inherit; font-size: 18px; font-weight: 700; line-height: 1.15; border: 3px solid var(--c-accent, #3730a3); border-radius: 6px; background: #fff; color: #0f172a; cursor: pointer; }
.cp-g .tool { border-color: var(--c-accent-2, #c2410c); border-radius: 27px; background: var(--c-accent-2-soft, #fff7ed); }
.cp-g .on { background: var(--c-accent, #3730a3); color: #fff; }
.cp-g .tool.on { background: var(--c-accent-2, #c2410c); }
.cp-g button::after { content: '→'; position: absolute; top: 50%; right: -27px; width: 24px; transform: translateY(-50%); text-align: center; font-size: 24px; color: #0f172a; }
.cp-g .last::after { content: ''; }
.cp-g .turn::after { content: '↵'; }
.cp-g .up::after { content: '↑'; top: -14px; right: calc(50% - 12px); }
.cp-key { grid-row: 3; grid-column: 2 / 7; display: flex; gap: 20px; align-items: center; font-size: 18px; }
.cp-key span { padding: 2px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 5px; background: #fff; }
.cp-key .t { border-color: var(--c-accent-2, #c2410c); border-radius: 999px; }
.cp-d { display: grid; grid-template-columns: 1.1fr 1fr; gap: 20px; align-items: center; min-height: 128px; padding: 10px 20px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.cp-d b { font-size: 23px; }
.cp-d p { margin: 2px 0 0 !important; font-size: 21px; line-height: 1.35; }
.cp-d pre { margin: 0 !important; padding: 10px 16px !important; font-family: var(--slidev-font-mono, monospace); font-size: 20px !important; line-height: 1.5 !important; white-space: pre-wrap; border-radius: 10px; background: #fff !important; }
</style>
