<script setup lang="ts">
// The parts of the internet on a small map: click a kind of part to highlight it.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const K = [
  { t: 'Hosts', say: 'The devices at the edge: laptops, phones, printers and servers. They run the apps.' },
  { t: 'Links', say: 'They carry the bits: cables, glass fiber or radio waves. The dashed line is Wi-Fi.' },
  { t: 'Switch', say: 'It connects devices inside one network, for example in one building.' },
  { t: 'Routers', say: 'They connect networks and pass the data on, one step closer to the goal.' },
  { t: 'Networks', say: 'Devices and links that belong together. Each network is run by somebody.' },
]
const N = [['Home', 6, 6, 226, 262], ['Internet provider (ISP)', 282, 6, 262, 262], ['Campus', 594, 6, 268, 164], ['Data center', 594, 182, 268, 86]] as [string, number, number, number, number][]
const H = [['Laptop', 18, 66], ['Phone', 18, 196], ['PC', 752, 40], ['Printer', 752, 112], ['Server', 752, 214]] as [string, number, number][]
const R = [[190, 137], [326, 137], [413, 74], [413, 204], [500, 137], [634, 96], [634, 236]]
const L = ['M118 86 L190 137', 'M190 137 H326 L413 74 L500 137 L413 204 L326 137', 'M413 74 V204', 'M500 137 L634 96 H706 L760 60', 'M706 96 L760 132', 'M500 137 L634 236 H760']
const s = useSyncedState('net-map', { k: -1 })
const on = (i: number) => (s.k === i ? '#c2410c' : '#3730a3')
const wd = (i: number) => (s.k === i ? 7 : 3)
</script>

<template>
  <div class="ntm" @keydown.stop>
    <div class="ctl"><button v-for="(k, i) in K" :key="k.t" type="button" :class="{ on: s.k === i }" :aria-pressed="s.k === i" @click="s.k = i">{{ k.t }}</button></div>
    <svg viewBox="0 0 868 274" role="img" aria-label="Map with four networks: a home with a laptop and a phone, an internet provider with four routers, a campus with a switch, a PC and a printer, and a data center with a server.">
      <g v-for="n in N" :key="n[0]"><rect :x="n[1]" :y="n[2]" :width="n[3]" :height="n[4]" rx="16" :fill="s.k === 4 ? '#fff7ed' : '#f1f5f9'" :stroke="s.k === 4 ? '#c2410c' : '#cbd5e1'" :stroke-width="s.k === 4 ? 6 : 2" /><text :x="n[1] + 14" :y="n[2] + 27" class="nm">{{ n[0] }}</text></g>
      <g fill="none" :stroke="s.k === 1 ? '#c2410c' : '#475569'" :stroke-width="wd(1)"><path v-for="l in L" :key="l" :d="l" /><path d="M118 214 L190 137" stroke-dasharray="9 8" /></g>
      <g v-for="h in H" :key="h[0]"><rect :x="h[1]" :y="h[2]" width="100" height="40" rx="8" :fill="s.k === 0 ? '#fed7aa' : '#fff'" :stroke="on(0)" :stroke-width="wd(0)" /><text :x="h[1] + 50" :y="h[2] + 27" text-anchor="middle">{{ h[0] }}</text></g>
      <rect x="684" y="76" width="42" height="40" rx="4" :fill="s.k === 2 ? '#fed7aa' : '#c7d2fe'" :stroke="on(2)" :stroke-width="wd(2)" /><text x="705" y="103" text-anchor="middle">S</text>
      <g v-for="r in R" :key="r.join()"><circle :cx="r[0]" :cy="r[1]" r="21" :fill="s.k === 3 ? '#fed7aa' : '#c7d2fe'" :stroke="on(3)" :stroke-width="wd(3)" /><text :x="r[0]" :y="r[1] + 7" text-anchor="middle">R</text></g>
    </svg>
    <p class="say" aria-live="polite"><template v-if="s.k < 0">R = router, S = switch. Click a word above to find it on the map.</template><template v-else><b>{{ K[s.k].t }}:</b> {{ K[s.k].say }}</template></p>
  </div>
</template>

<style scoped>
.ntm { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ntm { gap: 10px; }
.ntm svg { display: block; width: 100%; height: 266px; }
.ntm text { font-size: 20px; font-weight: 700; fill: #0f172a; }
.ntm .nm { font-size: 19px; fill: #475569; }
</style>
