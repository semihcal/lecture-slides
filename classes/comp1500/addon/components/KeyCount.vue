<script setup lang="ts">
// Multiply the parts of the Enigma key one by one and see how long trying all keys takes.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const F = [
  { t: 'Plugboard with 10 cables', n: 150738274937250, x: '150,738,274,937,250' },
  { t: 'Rotor order: 3 of 5', n: 60, x: '60' },
  { t: 'Start positions', n: 17576, x: '17,576' },
  { t: 'Notch settings', n: 676, x: '676' },
]
const s = useSyncedState('key-count', { k: 1, f: 0 })
const N = computed(() => F.slice(0, s.k).reduce((a, q) => a * q.n, 1))
const e = computed(() => Math.floor(Math.log10(N.value)))
const time = computed(() => {
  const y = N.value / (s.f ? 1e9 : 1e5) / 31556952
  const r = (v: number) => (v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString('en-US'))
  return y < 1 ? `${r(y * 365.25)} days` : y < 1e6 ? `${r(y)} years` : y < 1e9 ? `${r(y / 1e6)} million years` : `${r(y / 1e9)} billion years`
})
</script>

<template>
  <div class="kcn" @keydown.stop>
    <ol class="kcn-t"><li v-for="(q, i) in F" :key="i" :class="{ off: i >= s.k, now: i === s.k - 1 }"><span>{{ q.t }}</span><b>{{ i < s.k ? (i ? '× ' : '') + q.x : '?' }}</b></li></ol>
    <div class="ctl"><button type="button" class="go" :disabled="s.k > 3" @click="s.k++">Multiply by the next part</button><button type="button" :disabled="s.k === 1" @click="s.k = 1">Start again</button></div>
    <div class="ctl"><b class="kcn-l">Who tries the keys?</b><button v-for="(q, i) in ['100,000 people, 1 per second', 'Computer, 1 billion per second']" :key="i" type="button" :class="{ on: s.f === i }" :aria-pressed="s.f === i" @click="s.f = i">{{ q }}</button></div>
    <p class="say" aria-live="polite"><b>{{ (N / 10 ** e).toFixed(2) }} × 10<sup>{{ e }}</sup> keys.</b> Trying all of them takes <b>{{ time }}</b>.<template v-if="s.k === 4 && !s.f"> The universe is only 13.8 billion years old!</template></p>
  </div>
</template>

<style scoped>
.kcn { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.kcn .kcn-t { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.kcn .kcn-t li { display: flex; justify-content: space-between; margin: 0 0 7px !important; padding: 5px 18px !important; font-size: 22px; line-height: 1.4; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; background: #e0e7ff; color: #0f172a; }
.kcn .kcn-t .off { border-color: #94a3b8; background: #f8fafc; } .kcn .kcn-t .now { border-color: #0f172a; }
.kcn-l { font-size: 21px; } .kcn { gap: 11px; } .kcn .ctl button { font-size: 19px; padding: 4px 13px; } .kcn sup { font-size: 15px; line-height: 0; }
</style>
