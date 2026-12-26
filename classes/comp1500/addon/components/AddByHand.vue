<script setup lang="ts">
// Binary addition on paper, one column per click, with the carries on top.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const sums = [[5, 9], [6, 7]]
const s = useSyncedState('add-by-hand', { k: 0, n: 0 })
const bit = (v: number, i: number) => (v >> i) & 1
const cols = computed(() => {
  const [a, b] = sums[s.k]
  let c = 0
  return Array.from({ length: 5 }, (_, i) => {
    const t = bit(a, i) + bit(b, i) + c, r = { a: bit(a, i), b: bit(b, i), c, s: t & 1, o: t >> 1 }
    c = r.o
    return r
  })
})
const say = computed(() => {
  const [a, b] = sums[s.k]
  if (!s.n) return 'Start with the column on the right: the ones.'
  const x = cols.value[s.n - 1]
  const line = `${x.c ? '1 + ' : ''}${x.a} + ${x.b} = ${x.a + x.b + x.c}`
  return `${line}${x.a + x.b + x.c > 1 ? `, which is ${(x.a + x.b + x.c).toString(2)} in binary` : ''}. Write ${x.s}${x.o ? ' and carry 1.' : '.'}${s.n === 5 ? ` Check: ${a} + ${b} = ${a + b}.` : ''}`
})
</script>

<template>
  <div class="ah" @keydown.stop>
    <div class="ah-ctl"><button v-for="(x, k) in sums" :key="k" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k; s.n = 0">{{ x[0] }} + {{ x[1] }}</button><button type="button" class="go" :disabled="s.n === 5" @click="s.n++">Next column</button><button type="button" :disabled="!s.n" @click="s.n = 0">Start again</button></div>
    <div class="ah-grid">
      <template v-for="row in ['carry', 'a', 'b', 'sum']" :key="row">
        <span class="lab" :class="`row-${row}`">{{ row === 'carry' ? 'carry' : row === 'sum' ? 'sum' : row === 'a' ? sums[s.k][0] : `+ ${sums[s.k][1]}` }}</span>
        <span v-for="i in [4, 3, 2, 1, 0]" :key="i" class="cell" :class="[`row-${row}`, { now: i === s.n - 1 }]">{{ row === 'a' ? cols[i].a : row === 'b' ? cols[i].b : row === 'sum' ? (i < s.n ? cols[i].s : '') : (i <= s.n && cols[i].c ? 1 : '') }}</span>
      </template>
    </div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.ah { display: flex; flex-direction: column; gap: 14px; }
.ah-ctl { display: flex; gap: 10px; }
.ah button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.ah button.on { background: var(--c-accent, #3730a3); color: #fff; }
.ah button:disabled { opacity: 0.45; cursor: default; }
.ah .go { border-color: var(--c-accent-2, #c2410c) !important; color: var(--c-accent-2, #c2410c) !important; }
.ah-grid { display: grid; grid-template-columns: 110px repeat(5, 76px); justify-content: center; }
.ah-grid span { height: 60px; display: grid; place-items: center; }
.cell { font-family: var(--slidev-font-mono, monospace); font-size: 38px; font-weight: 700; }
.cell.row-carry { height: 44px !important; font-size: 26px; color: var(--c-accent-2, #c2410c); }
.lab { font-size: 24px; font-weight: 600; }
.lab.row-carry { height: 44px !important; font-size: 20px; color: var(--c-accent-2, #c2410c); }
.row-sum { border-top: 4px solid #0f172a; }
.now { background: #fed7aa; }
.ah p { margin: 0 !important; min-height: 34px; font-size: 24px; text-align: center; }
</style>
