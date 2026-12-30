<script setup lang="ts">
// RSA step by step with the public key (5, 91) and the private key 29. The middle column shows what everybody can see.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'
const pw = (g: number, e: number, n: number) => { let r = 1; for (let i = 0; i < e; i++) r = (r * g) % n; return r }

const s = useSyncedState('rsa-lab', { k: 0, m: 18 })
const c = computed(() => pw(s.m, 5, 91))
const T = computed(() => [
  { say: 'Alice shares her public key and keeps 29 secret.', r: ['', 'public key (5, 91)', 'private key 29'] },
  { say: 'Bob has a secret message for Alice. It is a number.', r: [`message ${s.m}`, '', ''] },
  { say: 'Bob encrypts with the public key: power 5, then mod 91.', r: [`${s.m}^5 mod 91 = ${c.value}`, '', ''] },
  { say: `Bob sends ${c.value}. Eve sees it, but she does not know 29.` + (c.value === s.m ? ' (Oops: tiny numbers can encrypt to themselves!)' : ''), r: [`sends ${c.value} →`, `cipher text ${c.value}`, `→ gets ${c.value}`] },
  { say: `Alice uses her private key: power 29, mod 91. She reads ${pw(c.value, 29, 91)}!`, r: ['', '', `${c.value}^29 mod 91 = ${pw(c.value, 29, 91)}`] },
])
const bits = (t: string) => t.split(/(\^\d+)/).filter(Boolean)
const set = (m: number) => { s.m = Math.min(90, Math.max(2, m)); s.k = Math.min(s.k, 1) }
</script>

<template>
  <div class="rsl" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button><span class="rsl-n"><button type="button" aria-label="Message minus 1" @click="set(s.m - 1)">–</button><b>message {{ s.m }}</b><button type="button" aria-label="Message plus 1" @click="set(s.m + 1)">+</button></span></div>
    <div class="rsl-g">
      <b class="hd">Bob (sender)</b><b class="hd pu">Everybody sees (also Eve)</b><b class="hd">Alice (receiver)</b>
      <template v-for="(q, i) in T" :key="i"><div v-for="(t, j) in q.r" :key="j" class="ce" :class="{ em: i > s.k || !t, now: i === s.k && t }"><template v-if="i <= s.k"><template v-for="(b, n) in bits(t)" :key="n"><sup v-if="b[0] === '^'">{{ b.slice(1) }}</sup><template v-else>{{ b }}</template></template></template></div></template>
    </div>
    <p class="say" aria-live="polite"><b>Step {{ s.k + 1 }}:</b> {{ T[s.k].say }}</p>
  </div>
</template>

<style scoped>
.rsl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.rsl { gap: 10px; }
.rsl-n { display: flex; align-items: center; gap: 8px; margin-left: auto; font-size: 21px; } .rsl-n b { min-width: 130px; text-align: center; }
.rsl-g { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px 12px; }
.hd { padding: 3px; font-size: 21px; text-align: center; border-radius: 8px; color: #0f172a; background: #e0e7ff; } .hd.pu { background: #fed7aa; }
.ce { height: 40px; padding: 0 6px; font-size: 21px; font-weight: 600; line-height: 34px; text-align: center; white-space: nowrap; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; color: #0f172a; }
.ce.em { border-color: transparent; background: transparent; } .ce.now { border: 3px solid #0f172a; line-height: 32px; }
.ce sup { font-size: 14px; line-height: 0; position: relative; top: -5px; vertical-align: baseline; }
</style>
