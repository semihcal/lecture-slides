<script setup lang="ts">
// Diffie-Hellman step by step, with paint or with small numbers (p = 23, g = 5). The middle column shows what everybody can see.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ mode: 'paint' | 'numbers' }>()
const s = useSyncedState(`key-exchange-${props.mode}`, { k: 0, a: 6, b: 15 })
const pw = (g: number, e: number) => { let r = 1; for (let i = 0; i < e; i++) r = (r * g) % 23; return r }
const C: Record<string, string> = { Yellow: '#fde047', Red: '#f87171', Blue: '#60a5fa', Orange: '#fdba74', Green: '#86efac', Brown: '#d6b08c' }
type Cell = { t: string; c?: string }
const T = computed<{ say: string; r: [Cell, Cell, Cell] }[]>(() => {
  const e = { t: '' }
  if (props.mode === 'paint') return [
    { say: 'Both agree on one color. Everybody may know it.', r: [e, { t: 'Yellow', c: 'Yellow' }, e] },
    { say: 'Each person picks a secret color and tells nobody.', r: [{ t: 'secret: Red', c: 'Red' }, e, { t: 'secret: Blue', c: 'Blue' }] },
    { say: 'Each person mixes the secret color with yellow.', r: [{ t: 'Yellow + Red = Orange', c: 'Orange' }, e, { t: 'Yellow + Blue = Green', c: 'Green' }] },
    { say: 'They swap the mixtures. Eve sees them, but she cannot unmix paint!', r: [{ t: 'gets Green', c: 'Green' }, { t: 'Orange → ← Green' }, { t: 'gets Orange', c: 'Orange' }] },
    { say: 'Each adds their own secret color again. Both have the same brown!', r: [{ t: 'Green + Red = Brown', c: 'Brown' }, { t: 'Brown? Never sent!' }, { t: 'Orange + Blue = Brown', c: 'Brown' }] },
  ]
  const A = pw(5, s.a), B = pw(5, s.b), k = pw(B, s.a)
  return [
    { say: 'Both agree on two numbers. Everybody may know them.', r: [e, { t: 'p = 23, g = 5' }, e] },
    { say: 'Each person picks a secret number and tells nobody.', r: [{ t: `secret a = ${s.a}` }, e, { t: `secret b = ${s.b}` }] },
    { say: 'Each person calculates g to the power of the secret, mod p.', r: [{ t: `A = 5^${s.a} mod 23 = ${A}` }, e, { t: `B = 5^${s.b} mod 23 = ${B}` }] },
    { say: 'They swap A and B. Eve sees both, but not a and b.', r: [{ t: `gets B = ${B}` }, { t: `A = ${A} → ← B = ${B}` }, { t: `gets A = ${A}` }] },
    { say: `Each uses their own secret again. Both get the same key: ${k}!`, r: [{ t: `${B}^${s.a} mod 23 = ${k}` }, { t: 'the key? Never sent!' }, { t: `${A}^${s.b} mod 23 = ${pw(A, s.b)}` }] },
  ]
})
const bits = (t: string) => t.split(/(\^\d+)/).filter(Boolean)
const add = (w: 'a' | 'b', n: number) => { s[w] = Math.min(21, Math.max(2, s[w] + n)); s.k = Math.min(s.k, 1) }
</script>

<template>
  <div class="kex" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button>
      <span v-if="mode === 'numbers'" class="kex-n"><template v-for="q in (['a', 'b'] as const)" :key="q"><button type="button" :aria-label="`${q} minus 1`" @click="add(q, -1)">–</button><b>{{ q }} = {{ s[q] }}</b><button type="button" :aria-label="`${q} plus 1`" @click="add(q, 1)">+</button></template></span></div>
    <div class="kex-g">
      <b class="hd al">Alice</b><b class="hd pu">Everybody sees (also Eve)</b><b class="hd bo">Bob</b>
      <template v-for="(q, i) in T" :key="i"><div v-for="(c, j) in q.r" :key="j" class="ce" :class="{ off: i > s.k, now: i === s.k && c.t, em: !c.t }" :style="i <= s.k && c.c ? { background: C[c.c] } : undefined"><template v-if="i <= s.k"><template v-for="(b, n) in bits(c.t)" :key="n"><sup v-if="b[0] === '^'">{{ b.slice(1) }}</sup><template v-else>{{ b }}</template></template></template></div></template>
    </div>
    <p class="say" aria-live="polite"><b>Step {{ s.k + 1 }}:</b> {{ T[s.k].say }}</p>
  </div>
</template>

<style scoped>
.kex { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.kex { gap: 10px; }
.kex-n { display: flex; align-items: center; gap: 8px; margin-left: auto; font-size: 21px; } .kex-n b { min-width: 72px; text-align: center; }
.kex-g { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px 12px; }
.hd { padding: 3px; font-size: 21px; text-align: center; border-radius: 8px; color: #0f172a; background: #e0e7ff; } .hd.pu { background: #fed7aa; }
.ce { display: block; height: 40px; padding: 0 6px; font-size: 20px; font-weight: 600; line-height: 34px; text-align: center; white-space: nowrap; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; color: #0f172a; }
.ce.off, .ce.em { border-color: transparent; background: transparent; } .ce.now { border: 3px solid #0f172a; line-height: 32px; }
.ce sup { font-size: 14px; line-height: 0; position: relative; top: -5px; vertical-align: baseline; }
</style>
