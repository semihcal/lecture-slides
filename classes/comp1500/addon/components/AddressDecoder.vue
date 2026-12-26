<script setup lang="ts">
// A 4-bit address in the MAR chooses one of 16 cells. "1d": one 4-to-16
// decoder. "2d": a row decoder and a column decoder with 2 bits each.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ mode?: '1d' | '2d' }>(), { mode: '1d' })
const s = useSyncedState(`address-decoder-${props.mode}`, { v: props.mode === '1d' ? 2 : 6 })
const b4 = (v: number) => v.toString(2).padStart(4, '0')
const row = computed(() => s.v >> 2), c4 = computed(() => s.v & 3)
const col = (v: boolean) => (v ? '#c2410c' : '#94a3b8')
const wid = (v: boolean) => (v ? 5 : 2)
const Y = (i: number) => 14 + 22 * i
const two = (v: number) => v.toString(2).padStart(2, '0')
</script>

<template>
  <div class="ad" @keydown.stop>
    <svg v-if="mode === '1d'" viewBox="0 0 900 360" role="img" aria-label="A four-bit address enters a 4-to-16 decoder. One of 16 lines turns on and selects one memory cell.">
      <path d="M190 180 H260" stroke="#3730a3" stroke-width="5" /><rect x="260" y="4" width="170" height="350" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
      <g text-anchor="middle" style="font-size: 23px; font-weight: 700; fill: #0f172a"><text x="345" y="176">4-to-16</text><text x="345" y="204">decoder</text><text x="100" y="142">MAR</text></g>
      <g v-for="i in 16" :key="i"><path :d="`M430 ${Y(i - 1)} H590`" :stroke="col(s.v === i - 1)" :stroke-width="wid(s.v === i - 1)" /><rect x="590" :y="Y(i - 1) - 10" width="120" height="20" :fill="s.v === i - 1 ? '#fed7aa' : '#fff'" :stroke="s.v === i - 1 ? '#c2410c' : '#64748b'" :stroke-width="s.v === i - 1 ? 4 : 2" /><text x="726" :y="Y(i - 1) + 7" style="font-size: 19px; fill: #0f172a" :style="{ fontWeight: s.v === i - 1 ? 700 : 400 }">{{ b4(i - 1) }} ({{ i - 1 }})</text></g>
      <BitTap v-for="j in 4" :key="`t${j}`" :x="34 + 44 * (j - 1)" :y="180" :w="40" :v="(s.v >> (4 - j)) & 1" @flip="s.v ^= 1 << (4 - j)" />
    </svg>
    <svg v-else viewBox="0 0 900 360" role="img" aria-label="The first two address bits go to a row decoder. The last two go to a column decoder. The selected cell is where the row line and the column line cross.">
      <g fill="none" stroke="#3730a3" stroke-width="4"><path d="M392 44 V66 H130 V136" /><path d="M588 44 V80" /></g>
      <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><rect x="40" y="136" width="180" height="212" rx="14" /><rect x="420" y="80" width="400" height="48" rx="12" /></g>
      <g v-for="i in 4" :key="i"><path :d="`M220 ${187 + 46 * (i - 1)} H420`" :stroke="col(row === i - 1)" :stroke-width="wid(row === i - 1)" /><path :d="`M${470 + 100 * (i - 1)} 128 V164`" :stroke="col(c4 === i - 1)" :stroke-width="wid(c4 === i - 1)" /><text x="320" :y="180 + 46 * (i - 1)" text-anchor="middle" style="font-size: 19px; fill: #0f172a">row {{ two(i - 1) }}</text><text :x="480 + 100 * (i - 1)" y="153" style="font-size: 19px; fill: #0f172a">{{ two(i - 1) }}</text></g>
      <g v-for="i in 16" :key="`c${i}`"><rect :x="420 + 100 * ((i - 1) & 3)" :y="164 + 46 * ((i - 1) >> 2)" width="100" height="46" :fill="s.v === i - 1 ? '#c2410c' : row === (i - 1) >> 2 || c4 === ((i - 1) & 3) ? '#fff7ed' : '#fff'" stroke="#64748b" stroke-width="2" /><text :x="470 + 100 * ((i - 1) & 3)" :y="194 + 46 * ((i - 1) >> 2)" text-anchor="middle" style="font-size: 21px; font-weight: 700" :style="{ fill: s.v === i - 1 ? '#fff' : '#0f172a' }">{{ i - 1 }}</text></g>
      <g text-anchor="middle" style="font-size: 22px; font-weight: 700; fill: #0f172a"><text x="130" y="236">Row</text><text x="130" y="264">decoder</text><text x="620" y="111">Column decoder</text><text x="290" y="33">MAR</text></g>
      <BitTap v-for="j in 4" :key="`t${j}`" :x="[370, 414, 566, 610][j - 1]" :y="25" :w="40" :v="(s.v >> (4 - j)) & 1" @flip="s.v ^= 1 << (4 - j)" />
      <text x="490" y="32" text-anchor="middle" style="font-size: 18px; fill: #475569">split in half</text>
    </svg>
    <p aria-live="polite"><template v-if="mode === '1d'">Address <b>{{ b4(s.v) }}</b> is {{ s.v }}, so the decoder selects cell <b>{{ s.v }}</b>.</template><template v-else>Row <b>{{ two(row) }}</b> and column <b>{{ two(c4) }}</b> cross at cell <b>{{ s.v }}</b>.</template></p>
  </div>
</template>

<style scoped>
.ad { display: flex; flex-direction: column; gap: 10px; }
.ad svg { display: block; width: 100%; height: 350px; }
.ad p { margin: 0 !important; font-size: 23px; text-align: center; }
</style>
