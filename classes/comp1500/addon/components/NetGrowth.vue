<script setup lang="ts">
// Internet growth as bars: normal scale or a scale where each step is ten times more.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { t: 'Computers', u: 'computers', d: [['1969', 4], ['1979', 188], ['1984', 1024], ['1987', 28174], ['1989', 159000], ['1992', 1136000], ['1996', 12881000]] },
  { t: 'Websites', u: 'websites', d: [['1990', 1], ['1991', 10], ['1992', 50], ['1993', 623], ['1994', 10022], ['1996', 252000], ['1997', 1117259]] },
] as { t: string; u: string; d: [string, number][] }[]
const s = useSyncedState('net-growth', { m: 0, ten: false, i: -1 })
const m = computed(() => M[s.m])
const max = computed(() => m.value.d[m.value.d.length - 1][1])
const H = 200
const top = computed(() => Math.ceil(Math.log10(max.value)))
const h = (n: number) => Math.max(2, s.ten ? (Math.log10(n) / top.value) * H : (n / max.value) * H)
const f = (n: number) => n.toLocaleString('en-US')
</script>

<template>
  <div class="ngr" @keydown.stop>
    <div class="ctl"><button v-for="(q, i) in M" :key="q.t" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.i = -1">{{ q.t }}</button><button type="button" class="go" :aria-pressed="s.ten" @click="s.ten = !s.ten">{{ s.ten ? 'Show normal scale' : 'Show ×10 scale' }}</button></div>
    <svg viewBox="0 0 868 272" role="img" :aria-label="`${m.t}: ` + m.d.map(([y, n]) => `${y}: ${f(n)}`).join(', ')">
      <template v-if="s.ten"><path v-for="k in top" :key="k" :d="`M20 ${240 - (k / top) * H} H860`" stroke="#cbd5e1" stroke-width="2" /></template>
      <g v-for="([y, n], i) in m.d" :key="y"><rect class="bar" :x="34 + i * 120" :y="240 - h(n)" width="84" :height="h(n)" fill="#a5b4fc" stroke="#3730a3" stroke-width="2" /><text :x="76 + i * 120" :y="232 - h(n)">{{ f(n) }}</text><text :x="76 + i * 120" y="264" class="yr">{{ y }}</text></g>
      <path d="M20 240 H860" stroke="#0f172a" stroke-width="3" />
    </svg>
    <p class="say" aria-live="polite"><template v-if="s.ten"><b>×10 scale:</b> each gray line is ten times more than the one below.</template><template v-else><b>Normal scale:</b> first almost nothing, then the number of {{ m.u }} explodes.</template></p>
  </div>
</template>

<style scoped>
.ngr { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ngr { gap: 10px; }
.ngr svg { display: block; width: 100%; height: 262px; } .ngr text { font-size: 19px; font-weight: 600; text-anchor: middle; fill: #0f172a; paint-order: stroke; stroke: #fafbff; stroke-width: 5px; } .ngr .yr { font-size: 20px; font-weight: 700; }
</style>
