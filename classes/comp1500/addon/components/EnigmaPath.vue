<script setup lang="ts">
// One keypress through Enigma, stage by stage, with the real letters (start D A Q, cable H-L).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'
import { START, path, step } from '../enigma'

const s = useSyncedState('enigma-path', { k: 0, c: 'A' })
const L = computed(() => path(s.c, step(START)))
const B = ['Key', 'Plugboard', 'Right rotor', 'Middle rotor', 'Left rotor', 'Reflector', 'Left rotor', 'Middle rotor', 'Right rotor', 'Plugboard', 'Lamp']
const at = (i: number) => (i === 10 ? L.value[9] : L.value[i])
const T = computed(() => B.map((_, i) => {
  const a = at(Math.max(0, i - 1)), b = at(i)
  if (i === 0) return `You press ${b}. This closes a circuit, and current flows.`
  if (i === 1 || i === 9) return a === b ? `${a} has no cable, so it stays ${b}.` : `A cable joins ${a} and ${b}, so ${a} becomes ${b}.`
  if (i === 5) return `The reflector swaps ${a} and ${b}, and sends the current back.`
  if (i === 10) return `Lamp ${b} lights up. ${s.c} became ${b}!`
  return `${i > 5 ? 'On the way back, the' : 'The'} ${B[i].toLowerCase()} changes ${a} to ${b}.`
}))
const pick = (c: string) => { s.c = c; s.k = 0 }
const cell = (i: number) => ({ gridColumn: i <= 5 ? i + 1 : 11 - i, gridRow: i <= 5 ? 1 : 2 })
</script>

<template>
  <div class="enp" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button><b class="enp-l">Press key</b><button v-for="c in ['A', 'H', 'S']" :key="c" type="button" :class="{ on: s.c === c }" :aria-pressed="s.c === c" @click="pick(c)">{{ c }}</button></div>
    <div class="enp-g"><div v-for="(b, i) in B" :key="i" class="bx" :class="{ now: i === s.k, off: i > s.k, back: i > 5 }" :style="cell(i)"><span>{{ b }}</span><b>{{ i <= s.k ? at(i) : '?' }}</b><i v-if="i !== 5 && i !== 10" aria-hidden="true">{{ i < 5 ? '→' : '←' }}</i></div><div class="turn" aria-hidden="true">↵ back</div></div>
    <p class="say" aria-live="polite"><b>{{ s.k + 1 }} of 11:</b> {{ T[s.k] }}</p>
  </div>
</template>

<style scoped>
.enp { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.enp-l { margin-left: auto; font-size: 22px; }
.enp-g { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px 22px; }
.bx { position: relative; display: flex; flex-direction: column; align-items: center; height: 100px; padding-top: 10px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #e0e7ff; color: #0f172a; }
.bx span { font-size: 18px; font-weight: 600; white-space: nowrap; } .bx b { font-size: 34px; line-height: 1.35; }
.bx.back { border-color: var(--c-accent-2, #c2410c); background: #fff7ed; } .bx.off { border-color: #94a3b8; background: #f8fafc; }
.bx.now { outline: 4px solid #0f172a; outline-offset: 2px; }
.bx i { position: absolute; top: 34px; right: -23px; width: 20px; font-size: 21px; font-style: normal; font-weight: 700; text-align: center; } .bx.back i { right: auto; left: -23px; }
.turn { grid-column: 6; grid-row: 2; align-self: center; font-size: 22px; font-weight: 700; text-align: center; color: var(--c-accent-2, #c2410c); }
</style>
