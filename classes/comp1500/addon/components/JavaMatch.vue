<script setup lang="ts">
// The same program in Java and in assembly: click a Java line to light up the assembly lines that do its work.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const java: [string, number][] = [['int a = 6;', 0], ['int b = 7;', 1], ['int c, d;', 2], ['c = a + b;', 3], ['if (c >= 0) {', 4], ['   d = c;', 5], ['} else {', 6], ['   d = -c;', 7], ['}', -1], ['System.out.println(d);', 8]]
const asm = ['LOAD A', 'ADD B', 'STORE C', 'COMPARE ZERO', 'JUMPGT NEGATE', 'STORE D', 'JUMP OUTPUT', 'NEGATE: LOAD ZERO', 'SUBTRACT C', 'STORE D', 'OUTPUT: OUT D', 'HALT', 'A: .DATA 6', 'B: .DATA 7', 'C: .DATA 0', 'D: .DATA 0', 'ZERO: .DATA 0']
const M: [number[], string][] = [
  [[12], 'A cell with the name A starts with 6.'], [[13], 'A cell with the name B starts with 7.'], [[14, 15], 'Two cells for the results, C and D.'],
  [[0, 1, 2], 'One line of Java needs three instructions.'], [[3, 4], 'If 0 > c, then c is negative: jump to NEGATE.'], [[5], 'c is still in R, so one STORE is enough.'],
  [[6], 'Jump over the else part.'], [[7, 8, 9], '–c is the same as 0 – c.'], [[10], 'Show the result.'],
]
const s = useSyncedState('java-match', { g: 3 })
const cell = (i: number) => { const [a, b] = asm[i].includes(':') ? asm[i].split(': ') : ['', asm[i]]; return { a: a && `${a}:`, b } }
const on = computed(() => M[s.g][0])
</script>

<template>
  <div class="jm" @keydown.stop>
    <div class="jm-main">
      <div class="box"><h3>Java</h3><template v-for="([t, g], i) in java" :key="i"><button v-if="g >= 0" type="button" :class="{ hot: s.g === g }" :aria-pressed="s.g === g" @click="s.g = g">{{ t }}</button><div v-else>{{ t }}</div></template></div>
      <div class="box o"><h3>Assembly</h3><div v-for="i in 12" :key="i" class="g" :class="{ hot: on.includes(i - 1) }"><i>{{ cell(i - 1).a }}</i>{{ cell(i - 1).b }}</div></div>
      <div class="box o"><h3>Data</h3><div v-for="i in [12, 13, 14, 15, 16]" :key="i" class="g n" :class="{ hot: on.includes(i) }"><i>{{ cell(i).a }}</i>{{ cell(i).b }}</div></div>
    </div>
    <p aria-live="polite">{{ M[s.g][1] }}</p>
  </div>
</template>

<style scoped>
.jm { display: flex; flex-direction: column; gap: 10px; }
.jm-main { display: grid; grid-template-columns: 1.15fr 1.15fr 0.8fr; gap: 14px; align-items: start; }
.box { padding: 4px 6px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.box.o { border-color: var(--c-accent-2, #c2410c); }
.box h3 { margin: 0 0 2px !important; padding-left: 8px; font-size: 19px; line-height: 28px; }
.box button, .box div { display: block; width: 100%; height: 25px; padding: 0 8px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 25px; text-align: left; white-space: pre; border: 0; border-radius: 6px; background: transparent; color: #0f172a; }
.box button { cursor: pointer; height: 29px; line-height: 29px; }
.box .g { display: grid; grid-template-columns: 90px 1fr; }
.box .n { grid-template-columns: 66px 1fr; }
.box i { font-style: normal; color: var(--c-accent, #3730a3); }
.box .hot { background: #fed7aa !important; font-weight: 700; }
.jm p { margin: 0 !important; padding: 6px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
