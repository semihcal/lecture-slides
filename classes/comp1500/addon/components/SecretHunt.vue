<script setup lang="ts">
// Discrete logarithm by hand: 5 to the power of ? mod 23 = 8. Click exponents until the result is found, and count the tries.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('secret-hunt', { t: 8, o: [] as number[] })
const pw = (e: number) => { let r = 1; for (let i = 0; i < e; i++) r = (r * 5) % 23; return r }
const last = computed(() => s.o[s.o.length - 1] ?? 0)
const won = computed(() => s.o.some(e => pw(e) === s.t))
const pick = (t: number) => { s.t = t; s.o = [] }
const hit = (e: number) => { if (!won.value && !s.o.includes(e)) s.o = [...s.o, e] }
</script>

<template>
  <div class="sht" @keydown.stop>
    <div class="ctl"><span class="sht-q">Eve saw</span><button v-for="t in [8, 19, 6]" :key="t" type="button" :class="{ on: s.t === t }" :aria-pressed="s.t === t" @click="pick(t)">A = {{ t }}</button><span class="sht-q r">5<sup>?</sup> mod 23 = <b>{{ s.t }}</b></span></div>
    <div class="sht-g"><button v-for="e in 22" :key="e" type="button" :class="{ hit: s.o.includes(e) && pw(e) === s.t, no: s.o.includes(e) && pw(e) !== s.t }" :aria-label="`Try exponent ${e}`" @click="hit(e)"><b>5<sup>{{ e }}</sup></b><span>{{ s.o.includes(e) ? pw(e) : '?' }}</span></button></div>
    <p class="say" aria-live="polite"><template v-if="!s.o.length">Which secret number did Alice use? Click a box to try it.</template><template v-else-if="won"><b>Found after {{ s.o.length }} {{ s.o.length === 1 ? 'try' : 'tries' }}:</b> the secret is {{ last }}. With 22 boxes this is easy. Real keys have more boxes than anyone can ever try.</template><template v-else><b>5<sup>{{ last }}</sup> mod 23 = {{ pw(last) }}.</b> Not {{ s.t }}. Tries so far: {{ s.o.length }}. Do you see a pattern in the results?</template></p>
  </div>
</template>

<style scoped>
.sht { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.sht-q { font-size: 23px; font-weight: 700; } .sht-q.r { margin-left: auto; } .sht-q b { color: var(--c-accent-2, #c2410c); }
.sht-g { display: grid; grid-template-columns: repeat(11, 1fr); gap: 8px; }
.sht-g button { display: flex; flex-direction: column; align-items: center; padding: 6px 0; font: inherit; font-size: 21px; line-height: 1.3; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: #0f172a; cursor: pointer; }
.sht-g span { font-size: 24px; font-weight: 700; } .sht-g sup, .sht-q sup { font-size: 15px; line-height: 0; }
.sht-g .no { background: #e2e8f0; border-color: #64748b; } .sht-g .hit { background: #fed7aa; border: 3px solid var(--c-accent-2, #c2410c); }
.sht .say { min-height: 78px; }
</style>
