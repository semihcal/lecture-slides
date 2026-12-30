<script setup lang="ts">
// Translate an address with a page table (page size 100 to keep the math easy).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const T = [18, 19, 24, 36, 37]
const A = [30, 250, 410]
const s = useSyncedState('page-lab', { a: 0 })
const v = computed(() => A[s.a]), p = computed(() => Math.floor(v.value / 100)), o = computed(() => v.value % 100)
</script>

<template>
  <div class="pgl" @keydown.stop>
    <div class="ctl"><span>Virtual address:</span><button v-for="(a, i) in A" :key="a" type="button" :class="{ on: s.a === i }" :aria-pressed="s.a === i" @click="s.a = i">{{ a }}</button><span>(one page = 100 cells)</span></div>
    <div class="pgl-m">
      <table><thead><tr><th>Virtual page</th><th>Physical page</th></tr></thead><tbody><tr v-for="(t, i) in T" :key="i" :class="{ hot: p === i }"><td>{{ i }}</td><td>{{ t }}</td></tr></tbody></table>
      <ol aria-live="polite">
        <li>{{ v }} is in <b>page {{ p }}</b>, cell <b>{{ o }}</b>.</li>
        <li>The table says: page {{ p }} is in <b>physical page {{ T[p] }}</b>.</li>
        <li>{{ T[p] }} × 100 + {{ o }} = <b class="r">{{ T[p] * 100 + o }}</b></li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.pgl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ctl span { font-size: 21px; }
.pgl-m { display: grid; grid-template-columns: 330px 1fr; gap: 34px; align-items: center; }
.pgl table { margin: 0 !important; }
.pgl td, .pgl th { text-align: center !important; }
.pgl .hot td { background: #fed7aa !important; font-weight: 700; }
.pgl ol { margin: 0 !important; font-size: 24px; line-height: 1.5; }
.pgl li { margin-bottom: 18px; }
.pgl .r { padding: 2px 12px; border-radius: 8px; background: #fed7aa; }
</style>
