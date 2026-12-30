<script setup lang="ts">
// Slide a guessed word under a real Enigma cipher text (HEUTEWETTERGUT, start CGG, cable H-L). A letter above itself is impossible.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const C = 'PZHEUETLEYDRLC', G = 'WETTER'
const s = useSyncedState('crib-lab', { p: 0, d: [] as number[] })
const bad = (p: number) => [...G].findIndex((g, i) => C[p + i] === g)
const seen = computed(() => new Set([...s.d, s.p]))
const left = computed(() => 9 - [...seen.value].filter(p => bad(p) >= 0).length)
const go = (p: number) => { if (!s.d.includes(s.p)) s.d = [...s.d, s.p]; s.p = p }
</script>

<template>
  <div class="crb" @keydown.stop>
    <div class="crb-g"><b v-for="(c, i) in C" :key="'c' + i" :class="{ x: i === s.p + bad(s.p) && bad(s.p) >= 0 }">{{ c }}</b><b v-for="(c, i) in C" :key="'g' + i" class="g" :class="{ em: i < s.p || i > s.p + 5, x: i === s.p + bad(s.p) && bad(s.p) >= 0 }">{{ G[i - s.p] || '' }}</b></div>
    <div class="ctl"><b class="crb-l">Position</b><button v-for="p in 9" :key="p" type="button" :class="{ on: s.p === p - 1 }" :aria-pressed="s.p === p - 1" :aria-label="`Position ${p}${seen.has(p - 1) ? (bad(p - 1) >= 0 ? ', impossible' : ', possible') : ''}`" @click="go(p - 1)">{{ p }}{{ seen.has(p - 1) ? (bad(p - 1) >= 0 ? ' ✗' : ' ✓') : '' }}</button></div>
    <p class="say" aria-live="polite"><template v-if="bad(s.p) >= 0"><b>Impossible!</b> {{ G[bad(s.p)] }} is above {{ G[bad(s.p)] }}, but Enigma never encrypts a letter to itself.</template><template v-else><b>Possible.</b> No letter meets itself here.</template> Positions left: <b>{{ left }}</b> of 9.<template v-if="seen.size === 9"> The Bombe tests only these.</template></p>
  </div>
</template>

<style scoped>
.crb { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.crb-g { display: grid; grid-template-columns: repeat(14, 1fr); gap: 8px; }
.crb-g b { height: 50px; font: 700 27px/46px var(--slidev-font-mono, monospace); text-align: center; border: 2px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: #fff7ed; color: #0f172a; }
.crb-g .g { border-color: var(--c-accent, #3730a3); background: #e0e7ff; } .crb-g .em { border-color: transparent; background: transparent; } .crb-g .x { background: #0f172a; border-color: #0f172a; color: #fff; }
.crb-l { font-size: 21px; } .crb .ctl { gap: 8px; } .crb .ctl button { padding: 5px 0; width: 68px; } .crb .say { min-height: 78px; }
</style>
