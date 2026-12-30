<script setup lang="ts">
// A working Enigma (rotors I, II, III, reflector B, start D A Q, cable H-L): type letters, watch the rotors step, then type the cipher text back.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'
import { AZ, START, run } from '../enigma'

const ROWS = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML']
const s = useSyncedState('enigma-sim', { t: '', back: false })
const R = computed(() => run(s.t, START))
const old = computed(() => run(s.t.slice(0, -1), START).s)
const lamp = computed(() => R.value.out.slice(-1))
const press = (c: string) => { if (s.t.length < 16) s.t += c }
const back = () => { s.t = R.value.out; s.back = true }
const zero = () => { s.t = ''; s.back = false }
const say = computed(() => {
  const n = s.t.length
  if (!n) return 'The start state is D A Q. Press a key.'
  if (s.back) return 'Same start state, and you type the cipher text: the plain text comes back!'
  const c = s.t[n - 1], m = R.value.s[1] !== old.value[1]
  return `${c} became ${lamp.value}. ` + (m ? 'The right rotor reached its notch, so the middle rotor stepped, too!' : 'First the right rotor stepped, then the lamp lit up.')
})
</script>

<template>
  <div class="ens" @keydown.stop>
    <div class="ens-t"><div class="ens-r"><span v-for="(x, i) in R.s" :key="i" :class="{ mv: s.t && x !== old[i] }"><b>{{ AZ[x] }}</b><i>{{ ['Left', 'Middle', 'Right'][i] }}</i></span></div>
      <div class="ens-p"><p><span>You type</span><b>{{ s.t || '–' }}</b></p><p class="o"><span>Lamps</span><b>{{ R.out || '–' }}</b></p></div></div>
    <div class="ens-k"><div v-for="r in ROWS" :key="r"><button v-for="c in r" :key="c" type="button" :class="{ lit: c === lamp }" :aria-label="`Press ${c}`" @click="press(c)">{{ c }}</button></div></div>
    <div class="ctl"><button type="button" :disabled="!s.t" @click="zero">Start again (D A Q)</button><button type="button" class="go" :disabled="!s.t || s.back" @click="back">Start again, type the cipher text</button></div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.ens { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ens { gap: 11px; } .ens-t { display: flex; gap: 26px; align-items: center; }
.ens-r { display: flex; gap: 10px; } .ens-r span { display: flex; flex-direction: column; align-items: center; width: 76px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #e0e7ff; } .ens-r b { font-size: 32px; line-height: 1.3; } .ens-r i { font-size: 18px; font-style: normal; }
.ens-r .mv { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.ens-p { flex: 1; } .ens .ens-p p { display: flex; gap: 14px; margin: 0 0 6px !important; padding: 2px 14px; font-size: 21px; line-height: 1.5; border-radius: 8px; background: #e0e7ff; } .ens .ens-p .o { background: #fed7aa; } .ens-p span { width: 90px; } .ens-p b { font: 700 24px var(--slidev-font-mono, monospace); letter-spacing: 3px; }
.ens-k { display: flex; flex-direction: column; gap: 7px; align-items: center; } .ens-k div { display: flex; gap: 9px; }
.ens-k button { width: 46px; height: 42px; font: inherit; font-size: 21px; font-weight: 700; border: 2px solid #475569; border-radius: 50%; background: #fff; color: #0f172a; cursor: pointer; } .ens-k .lit { background: #fde047; border: 4px solid var(--c-accent-2, #c2410c); }
</style>
