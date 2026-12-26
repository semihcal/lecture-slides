<script setup lang="ts">
// One program (print |A + B|) written five ways: binary, hex, mnemonics, decimal, labels. Click a row to follow it.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ views?: string[], row?: number }>(), { views: () => ['Binary', 'Hex', 'Mnemonics', 'Decimal'], row: 1 })
const OP = ['LOAD', 'STORE', 'CLEAR', 'ADD', 'INCREMENT', 'SUBTRACT', 'DECREMENT', 'COMPARE', 'JUMP', 'JUMPGT', 'JUMPEQ', 'JUMPLT', 'JUMPNEQ', 'IN', 'OUT', 'HALT']
const W = [0x000C, 0x300D, 0x100E, 0x7010, 0x9007, 0x100F, 0x800A, 0x0010, 0x500E, 0x100F, 0xE00F, 0xF000, 6, 7, 0, 0, 0]
const L: Record<number, string> = { 7: 'NEGATE', 10: 'OUTPUT', 12: 'A', 13: 'B', 14: 'C', 15: 'D', 16: 'ZERO' }
const s = useSyncedState(`program-views-${props.views.join('-')}`, { v: 0, r: props.row })
const V = computed(() => props.views[s.v])
const hx = (n: number, k: number) => n.toString(16).toUpperCase().padStart(k, '0')
const bin = (n: number, k: number) => n.toString(2).padStart(k, '0').replace(/(.{4})(?=.)/g, '$1 ')
function show(i: number): [string, string] {
  const w = W[i], op = OP[w >> 12], a = w & 0xFFF, data = i > 11
  if (V.value === 'Binary') return [bin(i, 8), bin(w, 16)]
  if (V.value === 'Hex') return [hx(i, 2), hx(w, 4)]
  if (V.value === 'Mnemonics') return [hx(i, 2), data ? hx(w, 4) : `${op} ${hx(a, 3)}`]
  if (V.value === 'Decimal') return [String(i), data ? String(w) : op === 'HALT' ? op : `${op} ${a}`]
  return [L[i] ? `${L[i]}:` : '', data ? String(w) : op === 'HALT' ? op : `${op} ${L[a]}`]
}
const why = computed(() => ({
  Binary: 'What the machine really reads. Hard for us!',
  Hex: 'The same bits, 4 at a time. Shorter, but still numbers.',
  Mnemonics: 'The first hex digit becomes a word.',
  Decimal: 'Addresses and data become everyday numbers.',
  Labels: 'Names replace the addresses. We never count cells again.',
} as Record<string, string>)[V.value])
const say = computed(() => {
  const w = W[s.r], op = OP[w >> 12], a = w & 0xFFF
  if (s.r > 11) return `Address ${s.r} holds data: the number ${w}.`
  if (op === 'HALT') return 'HALT needs no address.'
  return V.value === 'Labels' ? `${op} ${L[a]}: ${L[a]} is the name of address ${a}.` : `Code ${bin(w >> 12, 4)} is ${op}. Address ${a} is ${bin(a, 8)}, or ${hx(a, 2)} in hex.`
})
</script>

<template>
  <div class="pv" @keydown.stop>
    <div class="pv-ctl"><button v-for="(v, i) in views" :key="v" type="button" :class="{ on: s.v === i }" :aria-pressed="s.v === i" @click="s.v = i">{{ v }}</button></div>
    <div class="pv-main">
      <div class="pv-l"><button v-for="i in 12" :key="i" type="button" :class="{ hot: s.r === i - 1 }" :aria-pressed="s.r === i - 1" @click="s.r = i - 1"><i>{{ show(i - 1)[0] }}</i>{{ show(i - 1)[1] }}</button></div>
      <div class="pv-r">
        <div class="pv-l"><button v-for="i in [12, 13, 14, 15, 16]" :key="i" type="button" :class="{ hot: s.r === i }" :aria-pressed="s.r === i" @click="s.r = i"><i>{{ show(i)[0] }}</i>{{ show(i)[1] }}</button></div>
        <div class="pv-w" aria-live="polite"><b>{{ V }}</b>{{ why }}</div>
      </div>
    </div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.pv { display: flex; flex-direction: column; gap: 7px; }
.pv-ctl { display: flex; gap: 8px; }
.pv-ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 15px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.pv-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.pv-main { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
.pv-l { display: flex; flex-direction: column; padding: 4px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.pv-l button { display: grid; grid-template-columns: 118px 1fr; height: 25px; padding: 0 8px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 25px; text-align: left; color: #0f172a; border: 0; border-radius: 6px; background: transparent; cursor: pointer; white-space: nowrap; }
.pv-l i { font-style: normal; color: var(--c-accent, #3730a3); }
.pv-l .hot { background: #fed7aa; font-weight: 700; }
.pv-r { display: flex; flex-direction: column; gap: 14px; }
.pv-r .pv-l { border-color: var(--c-accent-2, #c2410c); }
.pv-w { padding: 10px 16px; font-size: 21px; line-height: 1.4; border-radius: 12px; background: var(--c-accent-soft, #eef2ff); }
.pv-w b { display: block; }
.pv p { margin: 0 !important; padding: 5px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
