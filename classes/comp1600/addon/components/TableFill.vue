<script setup lang="ts">
// The 5 x 10 table filled by the nested loops on the slide:
// table[i][j] = label; label++. Step fills one cell, Row fills the rest of
// the row, All fills everything. Clicking a filled cell shows table[i][j].
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const R = 5
const C = 10
const s = useSyncedState('tablefill', { filled: 0, pick: null as null | number[] })
const val = (i: number, j: number) => i * C + j + 1
const isFilled = (i: number, j: number) => i * C + j < s.filled
const cur = computed(() => (s.filled > 0 ? [Math.floor((s.filled - 1) / C), (s.filled - 1) % C] : null))
function step(n: number) { s.filled = Math.min(R * C, s.filled + n) }
function row() { s.filled = Math.min(R * C, (Math.floor(s.filled / C) + 1) * C) }
const msg = computed(() => {
  if (s.pick)
    return `table[${s.pick[0]}][${s.pick[1]}] is ${val(s.pick[0], s.pick[1])}: row ${s.pick[0]}, column ${s.pick[1]}.`
  if (!cur.value)
    return 'A new int[5][10] is all 0. Step runs the inner loop body once.'
  const [i, j] = cur.value
  return `i = ${i}, j = ${j}: table[${i}][${j}] = ${val(i, j)}; label is now ${val(i, j) + 1}.`
})
function pick(i: number, j: number) { if (isFilled(i, j)) s.pick = [i, j] }
</script>

<template>
  <div class="tf" @keydown.stop>
    <div class="tf-grid">
      <span />
      <span v-for="j in C" :key="'h' + j" class="tf-h">{{ j - 1 }}</span>
      <template v-for="i in R" :key="'r' + i">
        <span class="tf-h">{{ i - 1 }}</span>
        <button
          v-for="j in C" :key="`${i}-${j}`" type="button" class="tf-c"
          :class="{ f: isFilled(i - 1, j - 1), cur: cur && cur[0] === i - 1 && cur[1] === j - 1, pk: s.pick && s.pick[0] === i - 1 && s.pick[1] === j - 1 }"
          :aria-label="`table[${i - 1}][${j - 1}]`" @click="pick(i - 1, j - 1)"
        >
          {{ isFilled(i - 1, j - 1) ? val(i - 1, j - 1) : 0 }}
        </button>
      </template>
    </div>
    <div class="tf-bar">
      <button type="button" :disabled="s.filled >= R * C" @click="step(1); s.pick = null">Step</button>
      <button type="button" :disabled="s.filled >= R * C" @click="row(); s.pick = null">Finish row</button>
      <button type="button" :disabled="s.filled >= R * C" @click="step(50); s.pick = null">All</button>
      <button type="button" class="r" @click="s.filled = 0; s.pick = null">Reset</button>
    </div>
    <p class="tf-msg" aria-live="polite">
      {{ msg }}
    </p>
  </div>
</template>

<style scoped>
.tf { display: flex; flex-direction: column; gap: 10px; }
.tf-grid { display: grid; grid-template-columns: 28px repeat(10, 1fr); gap: 3px; }
.tf-h { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); text-align: center; align-self: center; }
.tf-c { font-family: var(--slidev-font-mono, monospace); font-size: 19px; height: 40px; border: 1px solid #cbd5e1; border-radius: 6px; background: var(--c-paper, #fff); color: #94a3b8; cursor: pointer; padding: 0; }
.tf-c.f { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); color: var(--c-ink, #0f172a); font-weight: 700; }
.tf-c.cur { outline: 3px solid var(--c-accent-2, #c2410c); }
.tf-c.pk { background: var(--c-accent-2-soft, #fff7ed); outline: 3px solid var(--c-accent-2, #c2410c); }
.tf-bar { display: flex; gap: 8px; }
.tf-bar button { font: inherit; font-size: 18px; padding: 3px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.tf-bar button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.tf-bar button:disabled { opacity: 0.4; cursor: default; }
.tf-msg { margin: 0; font-size: 20px; padding: 6px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; }
</style>
