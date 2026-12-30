<script setup lang="ts">
// The memory table: one bit per page. Load and end processes, and see memory become full.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const START = ['old', 'old', '', '', 'old', '', 'old', 'old', '', 'old']
const s = useSyncedState('alloc-lab', { o: [...START], say: 'Four pages are free. Load process X.' })
const free = computed(() => s.o.filter(x => !x).length)
const has = (n: string) => s.o.includes(n)
function load(n: string, k: number) {
  if (free.value < k) { s.say = `Process ${n} needs ${k} pages, but only ${free.value} is free. Memory is full!`; return }
  const o = [...s.o]; const at: number[] = []
  o.forEach((x, i) => { if (!x && at.length < k) { o[i] = n; at.push(i) } })
  s.o = o; s.say = `Process ${n} gets pages ${at.join(', ')}. They do not have to be neighbors.`
}
function end(n: string) { s.o = s.o.map(x => (x === n ? '' : x)); s.say = `Process ${n} ended. Its bits go back to 0.` }
</script>

<template>
  <div class="alc" @keydown.stop>
    <div class="ctl"><button type="button" :disabled="has('X')" @click="load('X', 3)">Load X (3 pages)</button><button type="button" :disabled="has('Y')" @click="load('Y', 2)">Load Y (2 pages)</button><button type="button" class="go" :disabled="!has('X')" @click="end('X')">End X</button></div>
    <table><tbody><tr><th>Page</th><td v-for="(_, i) in s.o" :key="i">{{ i }}</td></tr><tr class="bits"><th>Bit</th><td v-for="(x, i) in s.o" :key="i" :class="{ used: x, nw: x === 'X' || x === 'Y' }">{{ x ? 1 : 0 }}</td></tr><tr><th>Used by</th><td v-for="(x, i) in s.o" :key="i">{{ x === 'old' ? 'other' : x || 'free' }}</td></tr></tbody></table>
    <p class="say" aria-live="polite">{{ s.say }}</p>
  </div>
</template>

<style scoped>
.alc { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.alc table { margin: 0 !important; table-layout: fixed; }
.alc th { width: 104px; } .alc td, .alc th { padding: 8px 4px !important; text-align: center !important; font-size: 20px; }
.alc .bits td { font-family: var(--slidev-font-mono, monospace); font-size: 30px; font-weight: 700; }
.alc .used { background: #c7d2fe !important; } .alc .nw { background: #fed7aa !important; }
</style>
