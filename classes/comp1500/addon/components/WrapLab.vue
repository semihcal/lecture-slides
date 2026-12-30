<script setup lang="ts">
// Layers and wrapping: the birthday mug (mode mug) and a web message (mode net) use the same drawing.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ mode: 'mug' | 'net' }>()
const D = {
  mug: { core: 'Mug', lay: ['Present', 'Gift box', 'Address label', 'Truck tag', 'Road'], wr: ['Gift box: for Leo', 'Address label: Maya to Leo', 'Truck tag: next stop'], nm: ['', '', '', ''],
    f: [[0, 0, 'Maya’s home', 'Maya has a birthday mug for her friend Leo.'], [1, 1, 'Maya’s home', 'She puts it in a gift box and writes which person it is for.'], [2, 2, 'Maya’s home', 'The post office needs an address label: from Maya’s home to Leo’s home.'], [3, 3, 'Post office', 'The truck needs a tag, but only with the next stop.'], [3, 4, 'On the road', 'The truck drives. It does not care what is inside.'], [2, 2, 'Sorting center', 'The old truck tag comes off. Somebody reads the address label.'], [3, 3, 'Sorting center', 'A new truck gets a new tag. The address label stays the same.'], [2, 3, 'Leo’s home', 'The truck tag comes off.'], [1, 2, 'Leo’s home', 'The address is right, so the label did its job.'], [0, 1, 'Leo’s home', 'Leo opens the gift box. Here is the mug!']] },
  net: { core: 'Message', lay: ['Application', 'Transport', 'Network', 'Link', 'Physical'], wr: ['TCP: app + piece number', 'IP: which computer?', 'Ethernet: which neighbor is next?'], nm: ['message', 'segment', 'datagram', 'frame'],
    f: [[0, 0, 'Maya’s laptop', 'The browser writes a message: “Please send me this page.”'], [1, 1, 'Maya’s laptop', 'Transport adds a header with the app and the number of the piece.'], [2, 2, 'Maya’s laptop', 'Network adds the IP addresses of both computers.'], [3, 3, 'Maya’s laptop', 'Link adds the address of the next device.'], [3, 4, 'On the cable', 'Physical sends the frame as bits: 0110100…'], [3, 3, 'Switch', 'A switch reads only the outer wrapper and passes the frame on.'], [2, 2, 'Router', 'A router takes off the frame and reads the IP address.'], [3, 3, 'Router', 'It chooses the next step and packs the datagram in a new frame.'], [2, 3, 'Web server', 'The frame has arrived, so its header comes off.'], [1, 2, 'Web server', 'This is the right computer. The IP header comes off.'], [0, 1, 'Web server', 'The web server program gets the message, just as the browser wrote it.']] },
} as const
const d = computed(() => D[props.mode])
const s = useSyncedState('wrap-lab', { k: 0 })
const F = computed(() => d.value.f)
const c = computed(() => F.value[s.k])
const BOX = [[106, 88, 308, 106], [58, 48, 404, 156], [10, 8, 500, 206]]
const COL = ['#e0e7ff', '#fed7aa', '#e2e8f0']
</script>

<template>
  <div class="wrp" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= F.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button><span class="at">Place: <b>{{ c[2] }}</b></span></div>
    <div class="wrp-g">
      <ol><li v-for="(l, i) in d.lay" :key="l" :class="{ on: c[1] === i }">{{ l }}</li></ol>
      <svg viewBox="0 0 520 220" role="img" :aria-label="`${d.core} inside ${c[0]} wrappers: ${d.wr.slice(0, c[0]).join('; ') || 'none'}.`">
        <template v-for="i in [2, 1, 0]" :key="i"><g v-if="c[0] > i"><rect :x="BOX[i][0]" :y="BOX[i][1]" :width="BOX[i][2]" :height="BOX[i][3]" rx="12" :fill="COL[i]" stroke="#0f172a" stroke-width="3" /><text x="260" :y="BOX[i][1] + 28">{{ d.wr[i] }}</text></g></template>
        <rect x="170" y="128" width="180" height="56" rx="10" fill="#3730a3" /><text x="260" y="164" class="core">{{ d.core }}</text>
      </svg>
    </div>
    <p class="say" aria-live="polite"><b v-if="d.nm[c[0]]">Name now: {{ d.nm[c[0]] }}. </b>{{ c[3] }}</p>
  </div>
</template>

<style scoped>
.wrp { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.at { margin-left: auto; font-size: 22px; }
.wrp-g { display: grid; grid-template-columns: 250px 1fr; gap: 26px; align-items: center; }
.wrp ol { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }
.wrp li { margin: 0; padding: 4px 16px; border: 2px solid #cbd5e1; border-radius: 8px; background: #fff; font-size: 21px; line-height: 1.5; }
.wrp .on { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; font-weight: 700; }
.wrp svg { display: block; width: 100%; height: 236px; }
.wrp text { font-size: 20px; font-weight: 700; text-anchor: middle; fill: #0f172a; } .wrp .core { font-size: 24px; fill: #fff; }
</style>
