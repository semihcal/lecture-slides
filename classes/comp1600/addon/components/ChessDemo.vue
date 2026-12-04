<script setup lang="ts">
// Chessboard with two nested loops: n x n squares on a [0, n] scale. A
// square is black when (row + col) is even. "Step" draws one square at a
// time in loop order; the slider sets n.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('chessdemo', { n: 8, drawn: 64 })
const total = computed(() => s.n * s.n)
const cells = computed(() => Array.from({ length: Math.min(s.drawn, total.value) }, (_, k) => {
  const row = Math.floor(k / s.n)
  const col = k % s.n
  return { row, col, black: (row + col) % 2 === 0 }
}))
const last = computed(() => cells.value[cells.value.length - 1])
function setN(n: number) { s.n = n; s.drawn = n * n }
const W = 280
const cw = computed(() => W / s.n)
</script>

<template>
  <div class="ch" @keydown.stop>
    <svg :viewBox="`0 0 ${W} ${W}`" class="ch-svg" role="img" :aria-label="`${s.n} by ${s.n} chessboard, ${cells.length} squares drawn`">
      <rect :width="W" :height="W" fill="#fff" />
      <rect
        v-for="c in cells" :key="`${c.row}-${c.col}`" :x="c.col * cw" :y="W - (c.row + 1) * cw" :width="cw" :height="cw"
        :fill="c.black ? '#000' : '#fff'" :stroke="last && c === last ? '#c2410c' : 'none'" stroke-width="3"
      />
    </svg>
    <div class="ch-side">
      <label class="ch-sl"><code>n = {{ s.n }}</code><input :value="s.n" type="range" min="2" max="10" step="1" aria-label="n" @input="setN(+($event.target as HTMLInputElement).value)"></label>
      <div class="ch-btns">
        <button type="button" @click="s.drawn = 0">Clear</button>
        <button type="button" :disabled="s.drawn >= total" @click="s.drawn++">Step</button>
        <button type="button" @click="s.drawn = total">Draw all</button>
      </div>
      <p class="ch-msg" aria-live="polite">
        <template v-if="last">
          row = {{ last.row }}, col = {{ last.col }}: ({{ last.row }} + {{ last.col }}) % 2 is {{ (last.row + last.col) % 2 }}, so <b>{{ last.black ? 'black' : 'white' }}</b>. {{ cells.length }} of {{ total }} squares.
        </template>
        <template v-else>
          Nothing drawn yet.
        </template>
      </p>
    </div>
  </div>
</template>

<style scoped>
.ch { display: grid; grid-template-columns: 280px 1fr; gap: 20px; align-items: start; }
.ch-svg { width: 280px; height: 280px; border: 2px solid #94a3b8; }
.ch-side { display: flex; flex-direction: column; gap: 12px; }
.ch-sl { display: flex; align-items: center; gap: 12px; font-size: 20px; }
.ch-sl input { flex: 1; accent-color: var(--c-accent, #3730a3); }
.ch-btns { display: flex; gap: 8px; }
.ch-btns button { font: inherit; font-size: 18px; padding: 3px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.ch-btns button:disabled { opacity: 0.4; cursor: default; }
.ch-msg { margin: 0; font-size: 19px; padding: 6px 12px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; }
</style>
