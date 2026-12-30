<script setup lang="ts">
// Process states: click an event and see the process move (or learn why it cannot).
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const N: Record<string, [number, number]> = { Ready: [128, 72], Running: [740, 72], Waiting: [434, 236] }
const E = [
  { t: 'Dispatcher picks it', from: 'Ready', to: 'Running', d: 'M238 56 H626', x: 434, y: 44, say: 'It gets the CPU. Now it is running.' },
  { t: 'Time slice ends', from: 'Running', to: 'Ready', d: 'M630 90 H242', x: 434, y: 118, say: 'Its turn is over, but the work is not done. Back to the line.' },
  { t: 'Asks for I/O', from: 'Running', to: 'Waiting', d: 'M676 112 L538 214', x: 690, y: 184, say: 'It needs data from the disk. While it waits, another process runs.' },
  { t: 'I/O completes', from: 'Waiting', to: 'Ready', d: 'M330 214 L192 112', x: 170, y: 184, say: 'The data is here. But first it must wait for its turn.' },
]
const s = useSyncedState('state-lab', { at: 'Ready', e: -1, say: 'This process is ready. Choose what happens next.' })
function go(i: number) {
  const e = E[i]
  if (e.from !== s.at) { s.e = -1; s.say = `Not possible now. No “${e.t}” arrow starts at ${s.at}.`; return }
  s.at = e.to; s.e = i; s.say = e.say
}
</script>

<template>
  <div class="stl" @keydown.stop>
    <svg viewBox="0 0 868 290" role="img" :aria-label="`State diagram. The process is now in the state ${s.at}.`">
      <defs><marker v-for="c in ['475569', 'c2410c']" :id="`stl${c}`" :key="c" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0 0 L10 5 L0 10 z" :fill="`#${c}`" /></marker></defs>
      <g v-for="(e, i) in E" :key="e.t">
        <path :d="e.d" :stroke="s.e === i ? '#c2410c' : '#475569'" :stroke-width="s.e === i ? 6 : 3" :marker-end="`url(#stl${s.e === i ? 'c2410c' : '475569'})`" />
        <text :x="e.x" :y="e.y" text-anchor="middle" :style="{ fill: s.e === i ? '#c2410c' : '#0f172a' }">{{ e.t }}</text>
      </g>
      <g v-for="(p, n) in N" :key="n">
        <ellipse :cx="p[0]" :cy="p[1]" rx="108" ry="46" :fill="s.at === n ? '#3730a3' : '#eef2ff'" stroke="#3730a3" stroke-width="4" />
        <text :x="p[0]" :y="p[1] + 9" text-anchor="middle" class="big" :style="{ fill: s.at === n ? '#fff' : '#0f172a' }">{{ n }}</text>
      </g>
    </svg>
    <div class="ctl"><button v-for="(e, i) in E" :key="e.t" type="button" @click="go(i)">{{ e.t }}</button></div>
    <p class="say" aria-live="polite"><b>{{ s.at }}:</b> {{ s.say }}</p>
  </div>
</template>

<style scoped>
.stl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.stl { gap: 10px; }
.stl svg { display: block; width: 100%; height: 282px; }
.stl text { font-size: 21px; font-weight: 600; }
.stl .big { font-size: 27px; font-weight: 700; }
.ctl { justify-content: center; }
</style>
