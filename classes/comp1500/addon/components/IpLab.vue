<script setup lang="ts">
// An IPv4 address: choose one of the four numbers and change its bits.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('ip-lab', { a: [192, 0, 2, 10], i: 3 })
const bits = (n: number) => n.toString(2).padStart(8, '0')
const V = [128, 64, 32, 16, 8, 4, 2, 1]
const sum = computed(() => V.filter(v => s.a[s.i] & v).join(' + ') || '0')
function flip(v: number) { s.a = s.a.map((n, k) => (k === s.i ? n ^ v : n)) }
function reset() { s.a = [192, 0, 2, 10]; s.i = 3 }
</script>

<template>
  <div class="ipl" @keydown.stop>
    <div class="ipl-a"><template v-for="(n, k) in s.a" :key="k"><b v-if="k">.</b><button type="button" :class="{ on: s.i === k }" :aria-pressed="s.i === k" :aria-label="`Number ${k + 1}: ${n}`" @click="s.i = k"><span>{{ n }}</span><small>{{ bits(n) }}</small></button></template></div>
    <div class="ipl-b"><button v-for="v in V" :key="v" type="button" :class="{ one: s.a[s.i] & v }" :aria-label="`Bit ${v} is ${s.a[s.i] & v ? 1 : 0}`" @click="flip(v)"><small>{{ v }}</small><span>{{ s.a[s.i] & v ? 1 : 0 }}</span></button></div>
    <p class="say" aria-live="polite">{{ sum }} = <b>{{ s.a[s.i] }}</b><template v-if="s.a[s.i] === 255">. All eight bits are 1, so 255 is the largest number.</template></p>
    <div class="ctl"><span>4 numbers × 8 bits = <b>32 bits</b></span><button type="button" class="go" @click="reset">Start again</button></div>
  </div>
</template>

<style scoped>
.ipl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ipl { gap: 16px; }
.ipl-a { display: flex; align-items: center; gap: 8px; } .ipl-a > b { font-size: 34px; }
.ipl-a button { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 6px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; color: #0f172a; font-family: var(--slidev-font-mono, monospace); cursor: pointer; }
.ipl-a span { font-size: 34px; font-weight: 700; line-height: 1.3; } .ipl-a small { font-size: 20px; }
.ipl-a .on { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.ipl-b { display: grid; grid-template-columns: repeat(8, 1fr); gap: 10px; }
.ipl-b button { display: flex; flex-direction: column; align-items: center; padding: 5px; border: 2px solid #475569; border-radius: 10px; background: #fff; color: #0f172a; font-family: var(--slidev-font-mono, monospace); cursor: pointer; }
.ipl-b small { font-size: 18px; color: #475569; } .ipl-b span { font-size: 28px; font-weight: 700; line-height: 1.3; }
.ipl-b .one { background: #c7d2fe; border-color: var(--c-accent, #3730a3); }
</style>
