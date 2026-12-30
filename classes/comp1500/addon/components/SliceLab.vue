<script setup lang="ts">
// Time slicing on one CPU: three processes, three ways a turn can end.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const NAMES = ['Chrome', 'Spotify', 'Updater']
const T: { p: number, ms: number, st: string[], say: string }[] = [
  { p: -1, ms: 0, st: ['Ready', 'Ready', 'Ready'], say: 'Three processes wait in line. A slice is at most 100 ms.' },
  { p: 0, ms: 100, st: ['Ready', 'Ready', 'Ready'], say: 'Chrome used its whole slice. It goes back to the line.' },
  { p: 1, ms: 40, st: ['Ready', 'Waiting', 'Ready'], say: 'Spotify asks the disk for a song. The CPU does not wait with it.' },
  { p: 2, ms: 60, st: ['Ready', 'Waiting', 'Finished'], say: 'The updater is done early. The next process starts at once.' },
  { p: 0, ms: 100, st: ['Ready', 'Ready', 'Finished'], say: 'Chrome again. Meanwhile, the song arrives: Spotify is ready.' },
  { p: 1, ms: 40, st: ['Ready', 'Waiting', 'Finished'], say: 'Spotify plays, then asks for the next part of the song.' },
]
const s = useSyncedState('slice-lab', { k: 0 })
const c = computed(() => T[s.k])
</script>

<template>
  <div class="slb" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <div class="slb-b" role="img" :aria-label="`CPU timeline: ${T.slice(1, s.k + 1).map(t => `${NAMES[t.p]} ${t.ms} ms`).join(', ') || 'empty'}`"><div v-for="(t, i) in T.slice(1, s.k + 1)" :key="i" :class="`proc${t.p}`" :style="{ width: `${t.ms * 2.5}px` }"><b>{{ NAMES[t.p] }}</b><span>{{ t.ms }} ms</span></div></div>
    <div class="slb-t">CPU time →</div>
    <div class="slb-c"><div v-for="(n, i) in NAMES" :key="n" :class="[`proc${i}`, { now: c.p === i }]"><b>{{ n }}</b><span>{{ c.st[i] }}</span></div></div>
    <p class="say" aria-live="polite">{{ c.say }}</p>
  </div>
</template>

<style scoped>
.slb { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.slb-b { display: flex; height: 82px; border: 2px dashed #94a3b8; border-radius: 10px; background: #fff; overflow: hidden; }
.slb-b > div { flex: none; display: flex; flex-direction: column; justify-content: center; align-items: center; border-right: 3px solid #0f172a; font-size: 20px; line-height: 1.3; }
.slb-t { margin-top: -8px; font-size: 18px; color: #475569; }
.slb-c { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.slb-c > div { display: flex; justify-content: space-between; padding: 12px 18px; border: 3px solid #cbd5e1; border-radius: 12px; font-size: 22px; }
.slb-c .now { border-color: #0f172a; }
.slb .proc0 { background: #e0e7ff; } .slb .proc1 { background: #fed7aa; } .slb .proc2 { background: #e2e8f0; }
</style>
