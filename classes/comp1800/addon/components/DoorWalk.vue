<script setup lang="ts">
// Walking to the door, recursively: each click is one more call of the same
// problem. Not at the door yet (recursive case): take one step, and what is
// left is the same problem, smaller. At the door (base case): done (week11-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const STEPS = 5
const X0 = 70
const STEP = 110
const DOOR = X0 + STEPS * STEP + 30
const s = useSyncedState('doorwalk', { done: 0 })

const left = computed(() => STEPS - s.done)
const px = computed(() => X0 + s.done * STEP)
const calls = computed(() => Array.from({ length: s.done + 1 }, (_, k) => STEPS - k))
const message = computed(() =>
  left.value === 0
    ? 'Base case: you are at the door, so you are done! No more problems to solve.'
    : `Recursive case: ${left.value} step${left.value === 1 ? '' : 's'} from the door, not there yet. Take one step toward the door; what is left is the same problem, one step smaller.`,
)
</script>

<template>
  <div class="dw" @keydown.stop>
    <div class="dw-btns">
      <button type="button" :disabled="left === 0" @click="s.done++">Solve the problem: next call ▶</button>
      <button type="button" :disabled="s.done === 0" @click="s.done = 0">Start over</button>
    </div>
    <svg :viewBox="`0 0 ${DOOR + 90} 250`" class="dw-svg" role="img" :aria-label="`The person is ${left} steps from the door`">
      <!-- problem boxes: each one covers what is left to walk -->
      <g v-for="(c, k) in calls" :key="k">
        <rect :x="X0 + k * STEP - 40" :y="16 + k * 6" :width="DOOR + 60 - (X0 + k * STEP - 40)" :height="214 - k * 12" rx="10" fill="none" stroke="#c2410c" stroke-width="2" :stroke-dasharray="k === calls.length - 1 ? '' : '6 5'" :opacity="k === calls.length - 1 ? 1 : 0.55" />
        <text :x="X0 + k * STEP - 30" :y="40 + k * 6" style="font-size: 18px" fill="#c2410c" :font-weight="k === calls.length - 1 ? 700 : 400">Problem</text>
      </g>
      <!-- floor and footprints -->
      <line x1="10" y1="200" :x2="DOOR + 80" y2="200" stroke="#94a3b8" stroke-width="3" />
      <g v-for="k in s.done" :key="'f' + k"><ellipse :cx="X0 + (k - 1) * STEP + 55" cy="208" rx="9" ry="4" fill="#cbd5e1" /></g>
      <!-- door -->
      <rect :x="DOOR" y="70" width="70" height="130" rx="3" fill="#a16207" stroke="#713f12" stroke-width="3" />
      <circle :cx="DOOR + 14" cy="140" r="5" fill="#fde68a" />
      <!-- person -->
      <g :transform="`translate(${px},0)`">
        <circle cx="0" cy="110" r="14" fill="#3730a3" />
        <line x1="0" y1="124" x2="0" y2="165" stroke="#3730a3" stroke-width="6" stroke-linecap="round" />
        <line x1="0" y1="138" x2="-16" y2="152" stroke="#3730a3" stroke-width="5" stroke-linecap="round" />
        <line x1="0" y1="138" x2="16" y2="150" stroke="#3730a3" stroke-width="5" stroke-linecap="round" />
        <line x1="0" y1="165" x2="-12" y2="198" stroke="#3730a3" stroke-width="5" stroke-linecap="round" />
        <line x1="0" y1="165" x2="14" y2="198" stroke="#3730a3" stroke-width="5" stroke-linecap="round" />
      </g>
    </svg>
    <ol class="dw-calls">
      <li v-for="(c, k) in calls" :key="k" :class="{ cur: k === calls.length - 1 }">{{ c }} step{{ c === 1 ? '' : 's' }} away → {{ c === 0 ? "done!" : 'step' }}</li>
    </ol>
    <p class="dw-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.dw { display: flex; flex-direction: column; gap: 6px; font-size: 18px; }
.dw-btns { display: flex; gap: 8px; }
.dw-btns button { font-size: 18px; padding: 2px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; font-weight: 700; }
.dw-btns button:disabled { opacity: 0.45; cursor: default; }
.dw-svg { width: 100%; max-height: 220px; }
.dw-calls { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 4px 10px; }
.dw-calls li { color: #64748b; line-height: 1.35; border: 1px solid #e2e8f0; border-radius: 6px; padding: 0 8px; }
.dw-calls li.cur { color: #1e293b; font-weight: 700; }
.dw-msg { margin: 0; min-height: 2.6em; font-size: 20px; }
</style>
