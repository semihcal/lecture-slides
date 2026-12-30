<script setup lang="ts">
// A process switch: CPU values are saved in one PCB and loaded from another.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type V = (string | number)[]
const T: { cpu: V, a: V, b: V, l: string, r: string, hot: string, say: string }[] = [
  { cpu: ['A', 104, 7], a: ['?', '?'], b: [300, 52], l: '', r: '', hot: '', say: 'Process A is running. Process B is ready.' },
  { cpu: ['A', 104, 7], a: [104, 7], b: [300, 52], l: '←', r: '', hot: 'a', say: 'Time is up. Save the CPU values of A in its PCB.' },
  { cpu: ['B', 300, 52], a: [104, 7], b: [300, 52], l: '', r: '←', hot: 'cpu', say: 'Load the values from the PCB of B into the CPU.' },
  { cpu: ['B', 308, 60], a: [104, 7], b: [300, 52], l: '', r: '', hot: 'cpu', say: 'B runs, so the CPU values change.' },
  { cpu: ['B', 308, 60], a: [104, 7], b: [308, 60], l: '', r: '→', hot: 'b', say: 'Time is up. Save the values of B.' },
  { cpu: ['A', 104, 7], a: [104, 7], b: [308, 60], l: '→', r: '', hot: 'cpu', say: 'Load A. It continues exactly where it stopped!' },
]
const s = useSyncedState('switch-lab', { k: 0 })
const c = computed(() => T[s.k])
</script>

<template>
  <div class="swl" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <div class="swl-m">
      <div class="box" :class="{ hot: c.hot === 'a' }"><h3>PCB of A</h3><p>Program counter <b>{{ c.a[0] }}</b></p><p>Register <b>{{ c.a[1] }}</b></p></div>
      <div class="arr" aria-hidden="true">{{ c.l }}</div>
      <div class="box cpu" :class="{ hot: c.hot === 'cpu' }"><h3>CPU runs {{ c.cpu[0] }}</h3><p>Program counter <b>{{ c.cpu[1] }}</b></p><p>Register <b>{{ c.cpu[2] }}</b></p></div>
      <div class="arr" aria-hidden="true">{{ c.r }}</div>
      <div class="box" :class="{ hot: c.hot === 'b' }"><h3>PCB of B</h3><p>Program counter <b>{{ c.b[0] }}</b></p><p>Register <b>{{ c.b[1] }}</b></p></div>
    </div>
    <p class="say" aria-live="polite">{{ c.say }}</p>
  </div>
</template>

<style scoped>
.swl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.swl { gap: 20px; }
.swl-m { display: grid; grid-template-columns: 1fr 56px 1fr 56px 1fr; align-items: center; }
.box { padding: 14px 16px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.box.cpu { background: #eef2ff; }
.box.hot { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.box h3 { margin: 0 0 8px !important; font-size: 23px; }
.box p { display: flex; justify-content: space-between; margin: 0 !important; font-size: 20px; line-height: 1.7; }
.box p b { font-family: var(--slidev-font-mono, monospace); font-size: 22px; }
.arr { text-align: center; font-size: 42px; font-weight: 700; color: var(--c-accent-2, #c2410c); }
</style>
