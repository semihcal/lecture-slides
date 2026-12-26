<script setup lang="ts">
// Turn a 16-bit word into 4 hex digits: click each group of 4 bits, with the hex table beside it.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const words = [0x800A, 0x300D, 0xE00F, 0x5B2C]
const s = useSyncedState('hex-lab', { w: 0, open: [] as number[], last: -1 })
const hex = (v: number) => v.toString(16).toUpperCase()
const b4 = (v: number) => v.toString(2).padStart(4, '0')
const digits = computed(() => [12, 8, 4, 0].map(k => (words[s.w] >> k) & 15))
const done = computed(() => s.open.length === 4)
const cur = computed(() => (s.last < 0 ? -1 : digits.value[s.last]))
const say = computed(() => (done.value ? `16 bits became 4 symbols: ${digits.value.map(hex).join('')}.` : cur.value < 0 ? 'Find each group in the table. Then click the group to check.' : `${b4(cur.value)} is ${cur.value}${cur.value > 9 ? `, and hex writes ${cur.value} as ${hex(cur.value)}` : ''}.`))
function tap(i: number) { if (!s.open.includes(i)) s.open = [...s.open, i]; s.last = i }
</script>

<template>
  <div class="hx" @keydown.stop>
    <div>
      <div class="hx-ctl"><button v-for="(w, i) in words" :key="w" type="button" :class="{ on: s.w === i }" :aria-pressed="s.w === i" @click="s.w = i; s.open = []; s.last = -1">Word {{ i + 1 }}</button></div>
      <div class="hx-g"><button v-for="(d, i) in digits" :key="i" type="button" :aria-label="`Group ${i + 1}: ${b4(d)}`" :class="{ hot: s.last === i }" @click="tap(i)"><span>{{ b4(d) }}</span><b>{{ s.open.includes(i) ? hex(d) : '?' }}</b></button></div>
      <p aria-live="polite">{{ say }}</p>
    </div>
    <div class="hx-t"><span v-for="v in 16" :key="v" :class="{ hot: cur === v - 1 }">{{ b4(v - 1) }} = <b>{{ hex(v - 1) }}</b></span></div>
  </div>
</template>

<style scoped>
.hx { display: grid; grid-template-columns: 1.6fr 1fr; gap: 26px; align-items: start; }
.hx-ctl { display: flex; gap: 8px; }
.hx-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 15px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.hx-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.hx-g { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 20px 0; }
.hx-g button { display: flex; flex-direction: column; align-items: center; padding: 12px 0; font-family: var(--slidev-font-mono, monospace); font-size: 26px; color: #0f172a; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; cursor: pointer; }
.hx-g b { font-size: 46px; line-height: 1.4; color: var(--c-accent, #3730a3); }
.hx-t { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(8, auto); grid-auto-flow: column; gap: 5px 10px; }
.hx-t span { padding: 3px 8px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; text-align: center; border: 2px solid #cbd5e1; border-radius: 8px; background: #fff; }
.hx .hot { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.hx p { margin: 0 !important; padding: 8px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
