<script setup lang="ts">
// One byte, 10110001, read with five different rules.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const rules = [
  { t: 'Unsigned integer', v: '177', say: 'The rule for whole numbers with no minus sign: 0, 1, 2, 3 and so on.' },
  { t: 'Sign & magnitude integer', v: '–49', say: 'The first bit is the sign (1 means minus). The other seven bits are the size.' },
  { t: 'Two’s complement integer', v: '–79', say: 'Another rule for negative numbers. It is the one computers use today.' },
  { t: 'Extended ASCII character', v: '±', say: 'Every number stands for a character. Number 177 is the plus-minus sign.' },
  { t: 'Hexadecimal number', v: 'B1', say: 'A shorter way to write the same bits: one symbol for every four bits.' },
]
const s = useSyncedState('one-byte', { k: -1, seen: [] as number[] })
const r = computed(() => rules[s.k])
function pick(k: number) {
  s.k = k
  if (!s.seen.includes(k)) s.seen = [...s.seen, k]
}
</script>

<template>
  <div class="ob" @keydown.stop>
    <div class="ob-bits" role="img" aria-label="The bits 1 0 1 1 0 0 0 1"><span v-for="(b, i) in '10110001'" :key="i">{{ b }}</span></div>
    <div class="ob-row">
      <div class="ob-rules">
        <b>Choose a rule:</b>
        <button v-for="(x, k) in rules" :key="x.t" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="pick(k)">{{ x.t }}</button>
      </div>
      <div class="ob-out" aria-live="polite">
        <template v-if="r"><div class="big">{{ r.v }}</div><p>{{ r.say }}</p><p class="n">{{ s.seen.length }} of 5 rules tried. The bits never changed.</p></template>
        <template v-else><div class="big">?</div><p>The bits alone do not tell you.</p></template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ob-bits { display: flex; justify-content: center; gap: 8px; margin-bottom: 18px; }
.ob-bits span { width: 58px; height: 62px; display: grid; place-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 34px; font-weight: 700; border: 3px solid var(--c-accent, #3730a3); border-radius: 10px; background: #eef2ff; }
.ob-row { display: grid; grid-template-columns: 340px 1fr; gap: 28px; }
.ob-rules { display: flex; flex-direction: column; gap: 9px; font-size: 20px; }
.ob button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.ob button.on { background: var(--c-accent, #3730a3); color: #fff; }
.ob-out { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 10px 26px; text-align: center; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 16px; background: #fff7ed; }
.ob-out .big { font-size: 76px; font-weight: 700; line-height: 1.1; color: var(--c-accent-2, #c2410c); }
.ob-out p { margin: 8px 0 0 !important; font-size: 22px; line-height: 1.35; }
.ob-out .n { font-size: 19px; }
</style>
