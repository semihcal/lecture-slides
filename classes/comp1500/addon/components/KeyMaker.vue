<script setup lang="ts">
// Make your own small RSA keys: choose p, q and e, then follow the steps to n, the totient and d, and test the keys.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'
const pw = (g: number, e: number, n: number) => { let r = 1; for (let i = 0; i < e; i++) r = (r * g) % n; return r }

const s = useSyncedState('key-maker', { p: 7, q: 13, e: 5, k: 0 })
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
const inv = (e: number, f: number) => { let d = 1; while ((e * d) % f !== 1) d++; return d }
const n = computed(() => s.p * s.q)
const f = computed(() => (s.p - 1) * (s.q - 1))
const E = computed(() => [5, 7, 11, 13].filter(e => gcd(e, f.value) === 1 && inv(e, f.value) !== e && [2, 3].some(x => pw(x, e, n.value) !== x)))
const d = computed(() => inv(s.e, f.value))
const m = computed(() => [10, 2, 3, 5, 6].find(x => pw(x, s.e, n.value) !== x) ?? 10)
const c = computed(() => pw(m.value, s.e, n.value))
const T = computed(() => [
  { a: 'Multiply the primes', b: `n = ${s.p} × ${s.q} = ${n.value}`, say: 'n is public. Everybody may see it.' },
  { a: 'Subtract 1 from each, multiply', b: `φ(n) = ${s.p - 1} × ${s.q - 1} = ${f.value}`, say: 'φ(n) stays secret. You need p and q to calculate it.' },
  { a: 'Pick e', b: `e = ${s.e}`, say: `e shares no divisor with ${f.value}, except 1. The public key is (${s.e}, ${n.value}).` },
  { a: 'Find d', b: `${s.e} × ${d.value} mod ${f.value} = 1`, say: `${s.e} × ${d.value} = ${s.e * d.value} = ${(s.e * d.value - 1) / f.value} × ${f.value} + 1. The private key is ${d.value}.` },
  { a: `Test with message ${m.value}`, b: `${m.value} → ${c.value} → ${pw(c.value, d.value, n.value)}`, say: 'Encrypt with e, decrypt with d: the message comes back. Your keys work!' },
])
const set = (w: 'p' | 'q' | 'e', v: number) => { s[w] = v; if (w !== 'e') s.k = 0; if (!E.value.includes(s.e)) s.e = E.value[0] }
</script>

<template>
  <div class="kmk" @keydown.stop>
    <div class="ctl"><template v-for="[w, L] in ([['p', [7, 11]], ['q', [13, 17, 19]], ['e', E]] as const)" :key="w"><b class="kmk-l">{{ w }} =</b><button v-for="v in L" :key="v" type="button" :class="{ on: s[w] === v }" :aria-pressed="s[w] === v" :aria-label="`${w} = ${v}`" @click="set(w, v)">{{ v }}</button></template></div>
    <ol class="kmk-t"><li v-for="(r, i) in T" :key="i" :class="{ now: i === s.k, off: i > s.k }"><span>{{ i + 1 }}. {{ r.a }}</span><b>{{ i <= s.k ? r.b : '?' }}</b></li></ol>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <p class="say" aria-live="polite">{{ T[s.k].say }}</p>
  </div>
</template>

<style scoped>
.kmk { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.kmk { gap: 11px; } .kmk-l { font-size: 23px; } .kmk-l:not(:first-child) { margin-left: 16px; }
.kmk .kmk-t { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.kmk .kmk-t li { display: flex; justify-content: space-between; margin: 0 0 5px !important; padding: 3px 16px !important; font-size: 21px; line-height: 1.45; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; color: #0f172a; }
.kmk .kmk-t .now { border: 3px solid var(--c-accent, #3730a3); padding: 2px 15px !important; background: #e0e7ff; } .kmk .kmk-t .off { background: #f1f5f9; }
</style>
