<script setup lang="ts">
// Virus or worm on 40 computers: a virus waits for a click on an infected computer, a worm spreads by itself. Updated computers are safe.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('worm-spread', { w: false, up: false, n: 1, c: 0, used: [] as number[] })
// fixed "random" order in which computers are hit (17 and 40 have no common divisor)
const O = Array.from({ length: 40 }, (_, i) => (i * 17 + 12) % 40)
const order = computed(() => (s.up ? O.filter(x => x % 4 === 0) : O))
const bad = computed(() => order.value.slice(0, s.n))
const max = computed(() => order.value.length)
const set = (q: { w?: boolean; up?: boolean }) => Object.assign(s, { n: 1, c: 0, used: [] }, q)
const open = (i: number) => { if (!s.w && bad.value.includes(i) && !s.used.includes(i)) { s.used = [...s.used, i]; s.c++; s.n = Math.min(max.value, s.n + 2) } }
const tick = () => { s.c++; s.n = Math.min(max.value, s.n * 2) }
</script>

<template>
  <div class="wsp" @keydown.stop>
    <div class="ctl"><button type="button" :class="{ on: !s.w }" :aria-pressed="!s.w" @click="set({ w: false })">Virus</button><button type="button" :class="{ on: s.w }" :aria-pressed="s.w" @click="set({ w: true })">Worm</button><button type="button" class="r" :class="{ on: s.up }" :aria-pressed="s.up" @click="set({ up: !s.up })">{{ s.up ? '✓ ' : '' }}Most computers are updated</button></div>
    <div class="wsp-g"><button v-for="i in 40" :key="i" type="button" :class="{ bad: bad.includes(i - 1), safe: s.up && (i - 1) % 4, done: !s.w && s.used.includes(i - 1) }" :aria-label="`Computer ${i}${bad.includes(i - 1) ? ', infected' : ''}`" @click="open(i - 1)">{{ bad.includes(i - 1) ? '☠' : s.up && (i - 1) % 4 ? '✓' : '' }}</button></div>
    <div class="ctl"><button type="button" class="go" :disabled="!s.w || s.n >= max" @click="tick">Next minute (worm)</button><button type="button" @click="set({})">Start again</button></div>
    <p class="say" aria-live="polite"><b>{{ s.n }} of 40 infected.</b> <template v-if="s.n >= max">{{ s.up ? 'Only computers without the update were hit.' : s.w ? `It took ${s.c} minutes, and nobody clicked anything!` : `It took ${s.c} clicks by people.` }}</template><template v-else-if="s.w">The worm needs no help. Each infected computer finds a new one every minute.</template><template v-else>The virus waits. Click an infected computer (☠) to open its file and send it to 2 friends.</template></p>
  </div>
</template>

<style scoped>
.wsp { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.wsp .r { margin-left: auto; }
.wsp-g { display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px 10px; }
.wsp-g button { height: 44px; font-size: 24px; line-height: 1; border: 3px solid #475569; border-radius: 8px; background: #fff; color: #0f172a; cursor: pointer; }
.wsp-g .bad { background: #fed7aa; border-color: var(--c-accent-2, #c2410c); } .wsp-g .safe { background: #e0e7ff; border-color: var(--c-accent, #3730a3); } .wsp-g .done { border-style: dashed; }
</style>
