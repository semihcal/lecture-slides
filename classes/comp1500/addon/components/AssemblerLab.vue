<script setup lang="ts">
// Be the assembler. Pass 1 counts the lines and fills the symbol table; pass 2 writes the object file.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ pass?: 1 | 2 }>(), { pass: 1 })
const code = [['LOOP', 'IN', 'X'], ['', 'IN', 'Y'], ['', 'LOAD', 'X'], ['', 'COMPARE', 'Y'], ['', 'JUMPGT', 'DONE'], ['', 'OUT', 'X'], ['', 'JUMP', 'LOOP'], ['DONE', 'OUT', 'Y'], ['', 'HALT', ''], ['X', '.DATA', '0'], ['Y', '.DATA', '0'], ['', '.END', '']]
const OP: Record<string, number> = { LOAD: 0, COMPARE: 7, JUMP: 8, JUMPGT: 9, IN: 13, OUT: 14, HALT: 15 }
const table = code.map((c, i) => [c[0], i] as [string, number]).filter(x => x[0])
const adr = Object.fromEntries(table)
const s = useSyncedState(`assembler-${props.pass}`, { k: 0 })
const bin = (n: number, k: number) => n.toString(2).padStart(k, '0').replace(/(.{4})(?=.)/g, '$1 ')
const word = (i: number) => { const [, op, a] = code[i]; return op === '.DATA' ? +a : (OP[op] << 12) | (a ? adr[a] : 0) }
const now = computed(() => s.k - 1)
const say = computed(() => {
  const i = now.value
  if (i < 0) return props.pass === 1 ? 'Pass 1: find every label. Press “Next step”.' : 'Pass 2: translate every line. Press “Next step”.'
  const [l, op, a] = code[i]
  if (op === '.END') return props.pass === 1 ? '.END: pass 1 is done. Now we know every address.' : '.END: close the object file. The translation is done!'
  if (props.pass === 1) return l ? `Line ${i} has the label ${l}. Save ${l} = ${i} in the table.` : `Line ${i} has no label. Just count it.`
  if (op === '.DATA') return `.DATA ${a}: write the number ${a} in binary.`
  return a ? `${op} is ${bin(OP[op], 4)}. ${a} is address ${adr[a]}, which is ${bin(adr[a], 4)}.` : `${op} is ${bin(OP[op], 4)}. It has no address, so write zeros.`
})
</script>

<template>
  <div class="as" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k === 12" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 12" @click="s.k = 12">Run to the end</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
    <div class="as-main">
      <div class="as-code"><div v-for="(c, i) in code" :key="i" :class="{ hot: now === i }"><b>{{ (pass === 2 || now >= i) && i < 11 ? i : '' }}</b><i>{{ c[0] && `${c[0]}:` }}</i><span>{{ c[1] }}</span><span>{{ c[2] }}</span></div></div>
      <div v-if="pass === 1" class="as-t"><h3>Symbol table</h3><div v-for="[l, i] in table" :key="l" :class="{ hot: now === i }"><i>{{ now >= i ? l : '?' }}</i><b>{{ now >= i ? i : '?' }}</b></div><p>The numbers on the left are the <strong>location counter</strong>.</p></div>
      <div v-else class="as-code o"><div v-for="i in 11" :key="i" :class="{ hot: now === i - 1 }"><b>{{ now >= i - 1 ? bin(i - 1, 8) : '' }}</b><span>{{ now >= i - 1 ? bin(word(i - 1), 16) : '…' }}</span></div><div class="cap">Object file</div></div>
    </div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.as { display: flex; flex-direction: column; gap: 7px; }
.go { border-color: var(--c-accent-2, #c2410c) !important; color: var(--c-accent-2, #c2410c) !important; }
.ctl { display: flex; gap: 8px; align-items: center; }
.ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 5px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.as-main { display: grid; grid-template-columns: 1.1fr 1fr; gap: 20px; align-items: start; }
.as-code { padding: 5px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.as-code div { display: grid; grid-template-columns: 40px 90px 130px 1fr; height: 25px; padding: 0 10px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 25px; border-radius: 6px; }
.as-code b { color: var(--c-accent-2, #c2410c); }
.as i { font-style: normal; color: var(--c-accent, #3730a3); }
.as-code.o { border-color: var(--c-accent-2, #c2410c); }
.as-code.o div { grid-template-columns: 124px 1fr; }
.as-code.o .cap { display: block; font-family: inherit; font-weight: 700; text-align: center; }
.as .hot { background: #fed7aa !important; font-weight: 700; }
.as-t { padding: 10px 18px; border: 2px solid var(--c-accent-2, #c2410c); border-radius: 12px; background: #fff; }
.as-t h3 { margin: 0 0 6px !important; font-size: 22px; }
.as-t div { display: grid; grid-template-columns: 1fr 1fr; padding: 3px 12px; font-size: 23px; border-bottom: 1px solid #cbd5e1; }
.as-t p { margin: 12px 0 0 !important; font-size: 20px; }
</style>
