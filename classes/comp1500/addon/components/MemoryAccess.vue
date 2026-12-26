<script setup lang="ts">
// Fetch from or store to one of eight cells, step by step through the MAR,
// the decoder, the fetch/store controller and the MDR.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const NEW = 42
const s = useSyncedState('memory-access', { op: 'fetch', at: 3, k: 0, old: 0, cells: [12, 7, 200, 65, 0, 31, 99, 18] })
const last = computed(() => (s.op === 'fetch' ? 3 : 4))
const line = computed(() => s.k >= last.value - 1)
const mdr = computed(() => (s.op === 'fetch' ? (s.k >= 3 ? s.cells[s.at] : '') : s.k >= 2 ? NEW : ''))
const say = computed(() => {
  if (!s.k) return 'Choose fetch or store, click a memory cell, and press “Next step”.'
  if (s.k === 1) return `The address, ${s.at}, goes into the MAR.`
  if (s.op === 'store' && s.k === 2) return `The new value, ${NEW}, goes into the MDR.`
  if (s.k === last.value - 1) return `The decoder turns on the line for address ${s.at}.`
  return s.op === 'fetch' ? `The controller copies ${s.cells[s.at]} into the MDR. The cell still holds ${s.cells[s.at]}.` : `The controller writes ${NEW} to address ${s.at}. The old value, ${s.old}, is gone.`
})
function start(op: string, at: number) {
  s.op = op
  s.at = at
  s.k = 0
}
function next() {
  s.k++
  if (s.op === 'store' && s.k === 4) {
    s.old = s.cells[s.at]
    s.cells = s.cells.map((v, i) => (i === s.at ? NEW : v))
  }
}
</script>

<template>
  <div class="fs-lab" @keydown.stop>
    <div class="mx-ctl"><button type="button" :class="{ on: s.op === 'fetch' }" :aria-pressed="s.op === 'fetch'" @click="start('fetch', s.at)">Fetch</button><button type="button" :class="{ on: s.op === 'store' }" :aria-pressed="s.op === 'store'" @click="start('store', s.at)">Store {{ NEW }}</button><button type="button" class="go" :disabled="s.k === last" @click="next">Next step</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div>
    <div class="mx-main">
      <div class="mx-col">
        <div class="mx-reg" :class="{ hot: s.k === 1 }"><b>MAR</b><span>which address?</span><i>{{ s.k ? s.at : '–' }}</i></div>
        <div class="mx-reg" :class="{ hot: s.op === 'fetch' ? s.k === 3 : s.k === 2 }"><b>MDR</b><span>which data?</span><i>{{ mdr === '' ? '–' : mdr }}</i></div>
      </div>
      <div class="mx-col mid">
        <div class="mx-box" :class="{ hot: s.k === last - 1 }"><b>Decoder</b><span>{{ line ? `line ${s.at} is on →` : 'waiting' }}</span></div>
        <div class="mx-box" :class="{ hot: s.k === last }"><b>Fetch/store controller</b><span>{{ s.k < last ? `signal: ${s.op}` : s.op === 'fetch' ? '← cell to MDR' : 'MDR to cell →' }}</span></div>
      </div>
      <div class="mx-mem" role="group" aria-label="Memory cells"><button v-for="(v, i) in s.cells" :key="i" type="button" :class="{ pick: s.at === i, hot: s.at === i && line }" :aria-pressed="s.at === i" :aria-label="`Address ${i}, value ${v}`" @click="start(s.op, i)"><span>{{ i }}</span><b>{{ v }}</b></button></div>
    </div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.fs-lab { display: flex; flex-direction: column; gap: 12px; }
.mx-ctl { display: flex; gap: 10px; }
.mx-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.mx-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.mx-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.mx-ctl button:disabled { opacity: 0.45; cursor: default; }
.mx-main { display: grid; grid-template-columns: 1fr 1.35fr 0.9fr; gap: 30px; }
.mx-col { display: grid; grid-template-rows: 1fr 1fr; gap: 14px; }
.mx-reg, .mx-box { display: flex; flex-direction: column; justify-content: center; align-items: center; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: var(--c-accent-soft, #eef2ff); font-size: 19px; line-height: 1.35; }
.mx-reg b, .mx-box b { font-size: 23px; }
.mx-reg i { min-width: 80px; margin-top: 4px; text-align: center; font-style: normal; font-size: 26px; font-weight: 700; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; }
.fs-lab .hot { border-color: var(--c-accent-2, #c2410c) !important; background: #fed7aa !important; }
.mx-mem { display: flex; flex-direction: column; gap: 3px; }
.mx-mem button { display: grid; grid-template-columns: 50px 1fr; height: 32px; padding: 0; align-items: center; font: inherit; font-size: 20px; line-height: 1; border: 2px solid #94a3b8; border-radius: 7px; background: #fff; cursor: pointer; }
.mx-mem span { color: var(--c-accent, #3730a3); font-weight: 700; }
.mx-mem .pick { border: 3px solid var(--c-accent-2, #c2410c); }
.fs-lab p { margin: 0 !important; padding: 8px 18px; font-size: 22px; border-left: 6px solid var(--c-accent, #3730a3); border-radius: 8px; background: var(--c-accent-soft, #eef2ff); }
</style>
