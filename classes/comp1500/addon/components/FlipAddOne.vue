<script setup lang="ts">
// Two's complement in 4 bits: write the positive number, flip, add 1.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('flip-add-one', { v: 6, n: 0 })
const b = (v: number) => (v & 15).toString(2).padStart(4, '0')
const rows = computed(() => [
  { t: `Start with +${s.v}`, b: b(s.v), say: 'The first bit is 0: positive' },
  { t: 'Flip all the bits', b: b(~s.v), say: '0 becomes 1, and 1 becomes 0' },
  { t: 'Add 1', b: b(-s.v), say: `This is –${s.v}. The first bit is 1: negative` },
])
</script>

<template>
  <div class="fa" @keydown.stop>
    <div class="fa-ctl"><span>Make it negative:</span><button v-for="v in 7" :key="v" type="button" :class="{ on: s.v === v }" :aria-pressed="s.v === v" @click="s.v = v; s.n = 0">{{ v }}</button></div>
    <div class="fa-rows" aria-live="polite">
      <div v-for="(r, i) in rows" :key="i" class="fa-r" :class="{ hid: i > s.n, last: i === 2 }" :aria-hidden="i > s.n">
        <b>{{ i + 1 }}. {{ r.t }}</b><div class="bits"><span v-for="(x, k) in r.b" :key="k">{{ x }}</span></div><span>{{ r.say }}</span>
      </div>
    </div>
    <div class="fa-ctl"><button type="button" class="go" :disabled="s.n === 2" @click="s.n++">Next step</button><button type="button" :disabled="!s.n" @click="s.n = 0">Start again</button></div>
  </div>
</template>

<style scoped>
.fa { display: flex; flex-direction: column; gap: 18px; }
.fa-ctl { display: flex; align-items: center; gap: 10px; font-size: 22px; }
.fa button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.fa button.on { background: var(--c-accent, #3730a3); color: #fff; }
.fa button:disabled { opacity: 0.45; cursor: default; }
.fa .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.fa-rows { display: flex; flex-direction: column; gap: 10px; }
.fa-r { display: grid; grid-template-columns: 210px 220px 1fr; align-items: center; gap: 20px; padding: 10px 18px; font-size: 21px; border: 2px solid #cbd5e1; border-radius: 14px; background: #fff; }
.fa-r.last { border: 3px solid var(--c-accent-2, #c2410c); background: #fff7ed; }
.fa-r.hid { visibility: hidden; }
.bits { display: flex; gap: 6px; }
.bits span { width: 46px; height: 50px; display: grid; place-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 28px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; background: #eef2ff; }
</style>
