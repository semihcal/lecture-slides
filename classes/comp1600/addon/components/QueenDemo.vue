<script setup lang="ts">
// An 8 x 8 char board with one black queen 'Q' and one white pawn 'p'.
// Choose which piece to move, then click a square. The three danger tests
// from the algorithm are checked and shown; the queen's lines are shaded.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('queendemo', { q: [1, 4], p: [4, 2], moving: 'p' })
const sameRow = computed(() => s.q[0] === s.p[0])
const sameCol = computed(() => s.q[1] === s.p[1])
const diag = computed(() => Math.abs(s.q[0] - s.p[0]) === Math.abs(s.q[1] - s.p[1]))
const danger = computed(() => sameRow.value || sameCol.value || diag.value)
const onLine = (r: number, c: number) => r === s.q[0] || c === s.q[1] || Math.abs(r - s.q[0]) === Math.abs(c - s.q[1])
function place(r: number, c: number) {
  const other = s.moving === 'q' ? s.p : s.q
  if (other[0] === r && other[1] === c)
    return
  if (s.moving === 'q')
    s.q = [r, c]
  else
    s.p = [r, c]
}
const piece = (r: number, c: number) => (s.q[0] === r && s.q[1] === c ? 'Q' : s.p[0] === r && s.p[1] === c ? 'p' : '')
</script>

<template>
  <div class="qd" @keydown.stop>
    <div class="qd-board" role="grid" aria-label="Chessboard">
      <template v-for="r in 8" :key="r">
        <button
          v-for="c in 8" :key="`${r}-${c}`" type="button" class="qd-sq"
          :class="{ dark: (r + c) % 2 === 1, line: onLine(r - 1, c - 1) }"
          :aria-label="`row ${r - 1}, column ${c - 1}${piece(r - 1, c - 1) ? `: ${piece(r - 1, c - 1)}` : ''}`" @click="place(r - 1, c - 1)"
        >
          <span v-if="piece(r - 1, c - 1)" class="qd-pc" :class="piece(r - 1, c - 1) === 'Q' ? 'q' : 'p'">{{ piece(r - 1, c - 1) }}</span>
        </button>
      </template>
    </div>
    <div class="qd-side">
      <div class="qd-pick" role="group" aria-label="Piece to move">
        <span>Click a square to move the</span>
        <button type="button" :class="{ on: s.moving === 'q' }" :aria-pressed="s.moving === 'q'" @click="s.moving = 'q'">queen Q</button>
        <button type="button" :class="{ on: s.moving === 'p' }" :aria-pressed="s.moving === 'p'" @click="s.moving = 'p'">pawn p</button>
      </div>
      <div class="qd-pos">
        queen at row {{ s.q[0] }}, col {{ s.q[1] }} · pawn at row {{ s.p[0] }}, col {{ s.p[1] }}
      </div>
      <div class="qd-tests">
        <div :class="{ t: sameRow }">
          same row: {{ s.q[0] }} == {{ s.p[0] }} is <b>{{ sameRow }}</b>
        </div>
        <div :class="{ t: sameCol }">
          same column: {{ s.q[1] }} == {{ s.p[1] }} is <b>{{ sameCol }}</b>
        </div>
        <div :class="{ t: diag }">
          diagonal: |{{ s.q[0] - s.p[0] }}| == |{{ s.q[1] - s.p[1] }}| is <b>{{ diag }}</b>
        </div>
      </div>
      <p class="qd-out" :class="{ d: danger }" aria-live="polite">
        {{ danger ? 'The pawn is in danger.' : 'The pawn is safe.' }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.qd { display: grid; grid-template-columns: 300px 1fr; gap: 20px; align-items: start; }
.qd-board { display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(8, 1fr); width: 300px; height: 300px; border: 2px solid #475569; }
.qd-sq { border: 0; padding: 0; min-width: 0; min-height: 0; overflow: hidden; background: #f8fafc; cursor: pointer; display: grid; place-items: center; }
.qd-sq.dark { background: #cbd5e1; }
.qd-sq.line { background: #fde7d8; }
.qd-sq.dark.line { background: #f7c9a8; }
.qd-pc { font-family: var(--slidev-font-mono, monospace); font-size: 26px; font-weight: 700; line-height: 1; }
.qd-pc.q { color: #0f172a; }
.qd-pc.p { color: var(--c-accent, #3730a3); }
.qd-side { display: flex; flex-direction: column; gap: 10px; }
.qd-pick { display: flex; align-items: center; gap: 8px; font-size: 19px; flex-wrap: wrap; }
.qd-pick button { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 2px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.qd-pick button.on { background: var(--c-accent, #3730a3); color: #fff; }
.qd-pos { font-size: 19px; color: var(--c-muted, #475569); }
.qd-tests { font-family: var(--slidev-font-mono, monospace); font-size: 19px; line-height: 1.6; }
.qd-tests .t { color: var(--c-accent-2, #c2410c); font-weight: 700; }
.qd-out { margin: 0; font-size: 22px; padding: 6px 14px; border: 2px solid #15803d; border-radius: 10px; }
.qd-out.d { border: 2px solid #b91c1c; font-weight: 700; }
</style>
