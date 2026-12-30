<script setup lang="ts">
// The op code table in alphabetical order: click a word, and binary search finds its code.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const T: [string, number][] = [['ADD', 3], ['CLEAR', 2], ['COMPARE', 7], ['DECREMENT', 6], ['HALT', 15], ['IN', 13], ['INCREMENT', 4], ['JUMP', 8], ['JUMPEQ', 10], ['JUMPGT', 9], ['JUMPLT', 11], ['JUMPNEQ', 12], ['LOAD', 0], ['OUT', 14], ['STORE', 1], ['SUBTRACT', 5]]
const s = useSyncedState('op-lookup', { t: -1 })
const checks = computed(() => {
  const L: number[] = []
  let a = 0, b = 15
  while (s.t >= 0 && a <= b) { const m = (a + b) >> 1; L.push(m); if (m === s.t) break; if (m < s.t) a = m + 1; else b = m - 1 }
  return L
})
const b4 = (n: number) => n.toString(2).padStart(4, '0')
</script>

<template>
  <div class="ol" @keydown.stop>
    <div class="ol-g"><button v-for="(x, i) in T" :key="x[0]" type="button" :class="{ seen: checks.includes(i), hit: s.t === i }" :aria-pressed="s.t === i" @click="s.t = i"><b>{{ x[0] }}</b><i>{{ b4(x[1]) }}</i><em v-if="checks.includes(i)">{{ checks.indexOf(i) + 1 }}</em></button></div>
    <p class="say" aria-live="polite">{{ s.t < 0 ? 'Click a word. The assembler will look it up.' : `${T[s.t][0]} is ${b4(T[s.t][1])}. Found with ${checks.length} ${checks.length === 1 ? 'check' : 'checks'}: ${checks.map(i => T[i][0]).join(', ')}.` }}</p>
  </div>
</template>

<style scoped>
.ol { display: flex; flex-direction: column; gap: 14px; }
.go { border-color: var(--c-accent-2, #c2410c) !important; color: var(--c-accent-2, #c2410c) !important; }
.ctl { display: flex; gap: 8px; align-items: center; }
.ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 5px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ol .say { font-size: 20px; }
.ol-g { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, auto); grid-auto-flow: column; gap: 9px; }
.ol-g button { position: relative; display: flex; justify-content: space-between; align-items: center; font: inherit; font-size: 19px; padding: 7px 14px; border: 2px solid #94a3b8; border-radius: 10px; background: #fff; color: #0f172a; cursor: pointer; }
.ol-g i { font-style: normal; font-family: var(--slidev-font-mono, monospace); }
.ol-g .seen { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.ol-g .hit { border-color: var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; }
.ol-g em { position: absolute; top: -9px; left: -7px; width: 25px; height: 25px; font-style: normal; font-size: 18px; font-weight: 700; line-height: 25px; border-radius: 50%; background: var(--c-accent-2, #c2410c); color: #fff; }
</style>
