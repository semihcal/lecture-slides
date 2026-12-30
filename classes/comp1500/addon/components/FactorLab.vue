<script setup lang="ts">
// Factoring by trial division: which two primes multiply to n? Try one prime after the other and count.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]
const s = useSyncedState('factor-lab', { n: 21, k: 0 })
const last = computed(() => PR[s.k - 1])
const won = computed(() => s.k > 0 && s.n % last.value === 0)
const pick = (n: number) => { s.n = n; s.k = 0 }
const all = () => { while (!won.value) s.k++ }
</script>

<template>
  <div class="fcl" @keydown.stop>
    <div class="ctl"><button v-for="n in [21, 91, 323, 2021]" :key="n" type="button" :class="{ on: s.n === n }" :aria-pressed="s.n === n" @click="pick(n)">n = {{ n }}</button><b class="fcl-q">{{ s.n }} = {{ won ? `${last} × ${s.n / last}` : '? × ?' }}</b></div>
    <div class="fcl-g"><span v-for="(p, i) in PR" :key="p" :class="{ no: i < s.k && s.n % p, hit: i < s.k && s.n % p === 0 }"><b>{{ p }}</b><i>{{ i >= s.k ? '' : s.n % p ? 'no' : 'yes!' }}</i></span></div>
    <div class="ctl"><button type="button" class="go" :disabled="won" @click="s.k++">Try the next prime</button><button type="button" :disabled="won" @click="all">Try until found</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
    <p class="say" aria-live="polite"><template v-if="!s.k">Which two prime numbers give {{ s.n }}? Eve tries one prime after the other.</template><template v-else-if="won"><b>Found after {{ s.k }} {{ s.k === 1 ? 'try' : 'tries' }}:</b> {{ s.n }} = {{ last }} × {{ s.n / last }}. A real n has more than 600 digits!</template><template v-else>{{ s.n }} divided by {{ last }} leaves a remainder of {{ s.n % last }}. Not a factor. Tries: {{ s.k }}.</template></p>
  </div>
</template>

<style scoped>
.fcl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.fcl-q { margin-left: auto; font-size: 28px; color: var(--c-accent-2, #c2410c); }
.fcl-g { display: grid; grid-template-columns: repeat(14, 1fr); gap: 7px; }
.fcl-g span { display: flex; flex-direction: column; align-items: center; height: 72px; padding-top: 6px; font-size: 23px; line-height: 1.25; border: 2px solid #94a3b8; border-radius: 10px; background: #fff; color: #0f172a; } .fcl-g i { font-size: 19px; font-style: normal; font-weight: 600; }
.fcl-g .no { background: #e2e8f0; } .fcl-g .hit { background: #fed7aa; border: 3px solid var(--c-accent-2, #c2410c); }
</style>
