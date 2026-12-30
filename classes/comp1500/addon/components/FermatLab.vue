<script setup lang="ts">
// Fermat factoring: find a and b with n = a² − b². Very fast when p and q are close, slow when they are far apart.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const N = [8051, 5141, 4811]
const s = useSyncedState('fermat-lab', { n: 8051, k: 0 })
const a0 = computed(() => Math.ceil(Math.sqrt(s.n)))
const row = (i: number) => { const a = a0.value + i - 1, x = a * a - s.n, b = Math.round(Math.sqrt(x)); return { i, a, x, b, ok: b * b === x } }
const now = computed(() => row(s.k))
const won = computed(() => s.k > 0 && now.value.ok)
const rows = computed(() => Array.from({ length: Math.min(3, s.k) }, (_, j) => row(s.k - Math.min(3, s.k) + 1 + j)))
const pick = (n: number) => { s.n = n; s.k = 0 }
const all = () => { while (!won.value) s.k++ }
</script>

<template>
  <div class="fml" @keydown.stop>
    <div class="ctl"><button v-for="n in N" :key="n" type="button" :class="{ on: s.n === n }" :aria-pressed="s.n === n" @click="pick(n)">n = {{ n }}</button><b class="fml-q">√{{ s.n }} ≈ {{ Math.sqrt(s.n).toFixed(1) }}</b></div>
    <table class="fml-t"><thead><tr><th>Try</th><th>a</th><th>a² − n</th><th>Is it a square?</th></tr></thead><tbody><tr v-for="j in 3" :key="j" :class="{ hit: rows[j - 1]?.ok }"><template v-if="rows[j - 1]"><td>{{ rows[j - 1].i }}</td><td>{{ rows[j - 1].a }}</td><td>{{ rows[j - 1].x }}</td><td>{{ rows[j - 1].ok ? `Yes! b = ${rows[j - 1].b}` : 'no' }}</td></template><td v-else colspan="4">&nbsp;</td></tr></tbody></table>
    <div class="ctl"><button type="button" class="go" :disabled="won" @click="s.k++">Try the next a</button><button type="button" :disabled="won" @click="all">Try until found</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
    <p class="say" aria-live="polite"><template v-if="!s.k">Start with the first whole number above √n: a = {{ a0 }}.</template><template v-else-if="won"><b>Broken after {{ s.k }} {{ s.k === 1 ? 'try' : 'tries' }}:</b> {{ s.n }} = ({{ now.a }} + {{ now.b }}) × ({{ now.a }} − {{ now.b }}) = {{ now.a + now.b }} × {{ now.a - now.b }}. {{ s.k < 3 ? 'Too close!' : s.k < 9 ? 'Farther apart.' : 'Far apart: slow!' }}</template><template v-else>{{ now.a }}² − {{ s.n }} = {{ now.x }}. This is not a square number. Make a bigger by 1.</template></p>
  </div>
</template>

<style scoped>
.fml { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.fml-q { margin-left: auto; font-size: 25px; color: var(--c-accent-2, #c2410c); }
.fml .fml-t { width: 100%; margin: 0 !important; border-collapse: collapse; table-layout: fixed; }
.fml .fml-t th, .fml .fml-t td { padding: 4px 14px !important; font-size: 22px !important; text-align: left; border: 1px solid #94a3b8 !important; color: #0f172a !important; } .fml .fml-t th { background: #e0e7ff !important; }
.fml .hit td { font-weight: 700; background: #fed7aa; }
</style>
