<script setup lang="ts">
// A tiny cache: three slots, each holding two neighboring cells. The slot that
// was used longest ago is replaced. Times are a simple model, not measurements.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const HIT = 1, MISS = 10
const loop = [1, 2, 3, 4]
const s = useSyncedState('cache-lab', { slots: [] as number[], n: 0, hits: 0, at: -1, ok: false, step: 0 })
const cached = (i: number) => s.slots.includes(i >> 1)
const time = computed(() => s.hits * HIT + (s.n - s.hits) * MISS)
function use(i: number) {
  const b = i >> 1
  s.ok = s.slots.includes(b)
  s.slots = [b, ...s.slots.filter(x => x !== b)].slice(0, 3)
  s.at = i
  s.n++
  if (s.ok) s.hits++
}
function next() {
  use(loop[s.step % 4])
  s.step++
}
function reset() {
  Object.assign(s, { slots: [], n: 0, hits: 0, at: -1, ok: false, step: 0 })
}
</script>

<template>
  <div class="ca" @keydown.stop>
    <div class="ca-ctl"><button type="button" class="go" @click="next">Next step of the loop 1, 2, 3, 4</button><button type="button" :disabled="!s.n" @click="reset">Start again</button></div>
    <div class="ca-row"><b>Cache<small>small, fast</small></b><div class="ca-slots"><span v-for="k in 3" :key="k" :class="{ hot: s.at >= 0 && s.slots[k - 1] === s.at >> 1 }">{{ s.slots[k - 1] === undefined ? 'empty' : `${s.slots[k - 1] * 2} and ${s.slots[k - 1] * 2 + 1}` }}</span></div></div>
    <div class="ca-row"><b>Memory<small>large, slow</small></b><div class="ca-cells"><button v-for="i in 12" :key="i" type="button" :class="{ copy: cached(i - 1), hot: s.at === i - 1 }" :aria-label="`Use cell ${i - 1}`" @click="use(i - 1)">{{ i - 1 }}</button></div></div>
    <p aria-live="polite" :class="{ miss: s.n && !s.ok }"><template v-if="!s.n">Press the loop button, or click any memory cell to use it.</template><template v-else-if="s.ok"><b>Hit!</b> Cell {{ s.at }} is already in the cache. Time: {{ HIT }}.</template><template v-else><b>Miss.</b> Get cell {{ s.at }} from memory, and its neighbor too. Time: {{ MISS }}.</template></p>
    <div class="ca-sum"><span>Uses: <b>{{ s.n }}</b></span><span>Hits: <b>{{ s.hits }}</b></span><span>Time with cache: <b>{{ time }}</b></span><span>Without cache: <b>{{ s.n * MISS }}</b></span></div>
  </div>
</template>

<style scoped>
.ca { display: flex; flex-direction: column; gap: 16px; }
.ca-ctl { display: flex; gap: 10px; }
.ca-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ca-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ca-ctl button:disabled { opacity: 0.45; cursor: default; }
.ca-row { display: grid; grid-template-columns: 120px 1fr; align-items: center; font-size: 22px; }
.ca-row small { display: block; font-size: 18px; font-weight: 400; }
.ca-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.ca-slots span { padding: 10px; text-align: center; font-weight: 700; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: var(--c-accent-soft, #eef2ff); }
.ca-cells { display: grid; grid-template-columns: repeat(12, 1fr); gap: 5px; }
.ca-cells button { height: 50px; padding: 0; font: inherit; font-size: 22px; font-weight: 700; border: 2px solid #94a3b8; border-radius: 9px; background: #fff; cursor: pointer; }
.ca-cells .copy { border: 3px solid var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.ca .hot { border-color: var(--c-accent-2, #c2410c) !important; background: #fed7aa !important; }
.ca p { margin: 0 !important; padding: 8px 18px; font-size: 22px; border-left: 6px solid var(--c-accent, #3730a3); border-radius: 8px; background: var(--c-accent-soft, #eef2ff); }
.ca p.miss { border-left: 6px dashed var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.ca-sum { display: flex; justify-content: space-between; font-size: 22px; }
</style>
