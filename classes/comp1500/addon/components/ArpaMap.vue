<script setup lang="ts">
// The ARPANET on a map of the United States: choose a year and see the network grow (simplified, one dot for each area).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const X = (lon: number) => 158 + (lon + 125) * 9.2
const Y = (lat: number) => 14 + (49.4 - lat) * 11.4
const US = [[-124.7,48.4],[-122.8,49],[-95.2,49],[-92,48.3],[-89.6,48],[-92.1,46.8],[-90.5,46.8],[-88,47.4],[-87.5,46.5],[-84.8,46.5],[-84.7,45.9],[-87,45.7],[-88,44.5],[-87.8,43],[-87.5,41.7],[-86.5,42],[-86.3,43.8],[-85.5,45],[-84.7,45.7],[-83.4,45.1],[-83.8,43.7],[-82.6,43.9],[-82.4,43],[-83.2,42],[-81.5,41.7],[-79,42.7],[-79,43.3],[-76.5,43.5],[-74.8,45],[-71.5,45],[-70.2,46.4],[-69.2,47.4],[-68,47.2],[-67.8,45.7],[-67,44.8],[-70,43.8],[-70.9,42.2],[-70,41.8],[-71.2,41.5],[-74,40.5],[-75,38.9],[-76,37],[-75.6,35.3],[-77.5,34.3],[-79,33.5],[-81.2,32],[-81.4,30.7],[-80.6,28.3],[-80.1,26.5],[-80.4,25.2],[-81.7,25.9],[-82.8,27.8],[-82.8,29],[-84,30],[-85.3,29.7],[-86.5,30.4],[-89.6,30.2],[-89.3,29.2],[-91,29.2],[-93.8,29.7],[-95,29.2],[-97.2,27.7],[-97.2,25.9],[-99.2,26.5],[-101.5,29.8],[-103.2,29],[-104.5,29.7],[-106.5,31.8],[-111,31.3],[-114.8,32.5],[-117.1,32.5],[-118.4,33.8],[-120.6,34.5],[-121.9,36.6],[-122.5,37.8],[-124.4,40.4],[-124.1,44.5],[-124,46.3]]
const outline = 'M' + US.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join('L') + 'Z'
const C: Record<string, [number, number]> = { sf: [-122.2, 37.5], sb: [-119.8, 34.6], la: [-118.2, 33.9], ut: [-111.9, 40.8], bo: [-71.1, 42.3], il: [-88.2, 40.1], cl: [-81.6, 41.5], pi: [-80, 40.4], dc: [-77, 38.9], ny: [-75.5, 43.2], de: [-105.2, 40], om: [-96, 41.2], fl: [-80.7, 28.3], ch: [-87.9, 41.7], sl: [-90.2, 38.6], al: [-106.6, 35.1], tx: [-97.7, 30.3], mo: [-86.3, 32.4], se: [-122.3, 47.6], wi: [-89.4, 43.1] }
const XY: Record<string, [number, number]> = Object.fromEntries(Object.entries(C).map(([k, [a, b]]) => [k, [X(a), Y(b)]]))
Object.assign(XY, { hi: [66, 236], no: [800, 70], lo: [800, 170] })
const D = [
  { y: 1969, h: 4, say: 'Four places in the West: UCLA, Stanford (SRI), Santa Barbara and Utah.', l: 'sf-la sf-sb sb-la sf-ut' },
  { y: 1970, h: 9, say: 'The first lines across the country! MIT, Harvard and BBN in Boston join.', l: 'sf-la sf-sb sb-la sf-ut ut-la ut-bo la-bo' },
  { y: 1971, h: 23, say: 'The Midwest joins, for example Illinois and Case in Cleveland, Ohio.', l: 'sf-la sf-sb sb-la sf-ut ut-la ut-il il-bo la-bo bo-cl cl-pi pi-dc dc-bo' },
  { y: 1973, h: 35, say: 'Satellites connect Hawaii and Norway. London follows from there.', l: 'sf-hi sf-sb sb-la sf-la sf-ut ut-il il-bo la-de de-om om-cl cl-ny ny-bo cl-pi pi-dc dc-bo la-fl fl-dc dc-no no-lo' },
  { y: 1979, h: 188, say: 'Many ways across the country: useful when one line breaks.', l: 'sf-hi sf-sb sb-la sf-la sf-ut ut-de de-om om-ch ch-pi pi-dc dc-bo ny-bo pi-ny sf-sl sl-dc la-al al-tx tx-mo mo-fl fl-dc dc-no dc-lo no-lo' },
  { y: 1983, h: 562, say: 'Hundreds of computers. On January 1, all of them switch to TCP/IP.', l: 'sf-hi sf-sb sb-la sf-la sf-ut ut-de de-ch ch-pi pi-dc dc-bo ny-bo pi-ny sf-sl sl-dc la-al al-tx tx-mo mo-fl fl-dc sf-se se-wi wi-ch wi-bo la-dc' },
]
const s = useSyncedState('arpa-map', { i: 0 })
const d = computed(() => D[s.i])
const links = (i: number) => D[i].l.split(' ').map(t => t.split('-'))
const old = computed(() => new Set(s.i ? links(s.i - 1).flat() : []))
const dots = computed(() => [...new Set(links(s.i).flat())])
const wavy = (a: string, b: string) => ['hi', 'no', 'lo'].includes(b) && a !== 'no'
</script>

<template>
  <div class="apm" @keydown.stop>
    <div class="ctl"><button v-for="(q, i) in D" :key="q.y" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="s.i = i">{{ q.y }}</button><span class="apm-h"><b>{{ d.h }}</b> computers</span></div>
    <svg viewBox="0 0 868 300" role="img" :aria-label="`ARPANET in ${d.y}: ${d.h} computers. ${d.say}`">
      <path :d="outline" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" />
      <path v-for="[a, b] in links(s.i)" :key="a + b" class="ln" :d="`M${XY[a].join(' ')} L${XY[b].join(' ')}`" fill="none" stroke="#3730a3" stroke-width="3" :stroke-dasharray="wavy(a, b) ? '4 7' : undefined" />
      <template v-for="k in dots" :key="k"><circle v-if="old.has(k) || !s.i" class="dt" :cx="XY[k][0]" :cy="XY[k][1]" r="8" fill="#3730a3" /><rect v-else class="dt" :x="XY[k][0] - 9" :y="XY[k][1] - 9" width="18" height="18" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /></template>
      <g v-if="dots.includes('hi')"><text x="66" y="268">Hawaii</text></g><g v-if="dots.includes('no')"><text x="800" y="50">Norway</text><text x="800" y="200">London</text></g>
    </svg>
    <p class="say" aria-live="polite"><b>{{ d.y }}:</b> {{ d.say }}</p>
    <p class="apm-k">● = connected area &nbsp; <span>■</span> = new area &nbsp; dotted line = satellite. Simplified from the <a href="http://mercury.lcs.mit.edu/~jnc/tech/arpageo.html" target="_blank">original maps</a>.</p>
  </div>
</template>

<style scoped>
.apm { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.apm { gap: 7px; }
.apm svg { display: block; width: 100%; height: 258px; } .apm text { font-size: 20px; font-weight: 700; text-anchor: middle; fill: #0f172a; }
.apm-h { margin-left: auto; font-size: 24px; } .apm-h b { color: var(--c-accent-2, #c2410c); }
.apm .say { padding: 6px 16px; } .apm-k { margin: 0 !important; font-size: 18px !important; line-height: 1.3 !important; color: #475569; } .apm-k span { color: #c2410c; }
</style>
