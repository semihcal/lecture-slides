<script setup lang="ts">
// Sum of products from a truth table. Click the rows where the output is 1;
// each one adds a term. out: which output column (1 or 2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ out?: number }>(), { out: 1 })
const cols = [[0, 0, 1, 0, 0, 0, 1, 0], [1, 0, 1, 1, 0, 0, 1, 0]]
const col = cols[props.out - 1]
const need = col.filter(Boolean).length
const s = useSyncedState(`sop-${props.out}`, { hit: [] as number[], bad: -1 })
const bit = (r: number, i: number) => (r >> (2 - i)) & 1
const term = (r: number) => ['a', 'b', 'c'].map((k, i) => (bit(r, i) ? k : `~${k}`)).join(' · ')
const hits = computed(() => [...s.hit].sort((a, b) => a - b))
const done = computed(() => s.hit.length === need)
function pick(r: number) {
  s.bad = col[r] ? -1 : r
  if (col[r] && !s.hit.includes(r)) s.hit = [...s.hit, r]
}
</script>

<template>
  <div class="sp" @keydown.stop>
    <table>
      <thead><tr><th>a</th><th>b</th><th>c</th><th :class="{ use: out === 1 }">Output1</th><th :class="{ use: out === 2 }">Output2</th></tr></thead>
      <tbody>
        <tr v-for="r in 8" :key="r" role="button" tabindex="0" :aria-label="`Row a ${bit(r - 1, 0)}, b ${bit(r - 1, 1)}, c ${bit(r - 1, 2)}`" :class="{ hit: s.hit.includes(r - 1), bad: s.bad === r - 1 }" @click="pick(r - 1)" @keydown.enter="pick(r - 1)">
          <td v-for="i in 3" :key="i">{{ bit(r - 1, i - 1) }}</td><td :class="{ dim: out !== 1 }">{{ cols[0][r - 1] }}</td><td :class="{ dim: out !== 2 }">{{ cols[1][r - 1] }}</td>
        </tr>
      </tbody>
    </table>
    <div class="sp-r" aria-live="polite">
      <p><b>1.</b> Click the rows where Output{{ out }} is <b>1</b> ({{ s.hit.length }} of {{ need }})</p>
      <p v-if="s.bad >= 0" class="no">Output{{ out }} is 0 in that row, so we skip it.</p>
      <p v-if="hits.length"><b>2.</b> AND the inputs. A 0 becomes NOT (~):</p>
      <div v-for="r in hits" :key="r" class="term"><span>{{ [0, 1, 2].map(i => bit(r, i)).join(' ') }}</span> → <b>({{ term(r) }})</b></div>
      <template v-if="done"><p><b>3.</b> Combine them with OR:</p><div class="ans">{{ hits.map(r => `(${term(r)})`).join(' + ') }}</div></template>
    </div>
  </div>
</template>

<style scoped>
.sp { display: grid; grid-template-columns: 370px 1fr; gap: 28px; align-items: start; }
.sp table { margin: 0; font-size: 22px; }
.sp th, .sp td { padding: 5px 8px !important; text-align: center !important; font-size: 21px; }
.sp th.use { color: var(--c-accent-2, #c2410c); }
.sp tbody tr { cursor: pointer; }
.sp td { font-weight: 600; }
.sp td.dim { font-weight: 400; color: #64748b; }
.sp tr.hit td { background: #fed7aa; }
.sp tr.bad td { background: #fee2e2; }
.sp tr:focus-visible { outline: 3px solid #0f172a; }
.sp p { margin: 0 0 6px !important; font-size: 21px; line-height: 1.35; }
.sp .no { color: #b91c1c; font-weight: 600; }
.term { margin-bottom: 6px; font-size: 23px; }
.term span { font-family: var(--slidev-font-mono, monospace); }
.ans { padding: 8px 14px; font-size: 22px; font-weight: 700; line-height: 1.45; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #eef2ff; }
</style>
