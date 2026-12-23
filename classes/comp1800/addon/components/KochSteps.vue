<script setup lang="ts">
// Bottom-up recursion: start with a line and, at every step, replace each
// line with a copy of the pattern (a line with a triangular bump: 4 lines, each
// a third as long). Step 0-4, synced between windows (week11-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const W = 720
const H = 260
const s = useSyncedState('kochsteps', { step: 0 })

type P = [number, number]
function koch(a: P, b: P, n: number, out: P[]) {
  if (n === 0) { out.push(b); return }
  const dx = (b[0] - a[0]) / 3
  const dy = (b[1] - a[1]) / 3
  const p1: P = [a[0] + dx, a[1] + dy]
  const p3: P = [a[0] + 2 * dx, a[1] + 2 * dy]
  const ang = -Math.PI / 3
  const p2: P = [p1[0] + dx * Math.cos(ang) - dy * Math.sin(ang), p1[1] + dx * Math.sin(ang) + dy * Math.cos(ang)]
  koch(a, p1, n - 1, out); koch(p1, p2, n - 1, out); koch(p2, p3, n - 1, out); koch(p3, b, n - 1, out)
}
const points = computed(() => {
  const a: P = [20, H - 30]
  const out: P[] = [a]
  koch(a, [W - 20, H - 30], s.step, out)
  return out.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
})
const lines = computed(() => 4 ** s.step)
const message = computed(() =>
  s.step === 0
    ? 'Step 0: the starting pattern is one straight line.'
    : `Step ${s.step}: each of the ${4 ** (s.step - 1)} line${s.step === 1 ? '' : 's'} from step ${s.step - 1} was replaced by a copy of the pattern, a third as long, so there are now ${lines.value} lines.`,
)
</script>

<template>
  <div class="ks" @keydown.stop>
    <div class="ks-btns" role="group" aria-label="Step">
      <button type="button" :disabled="s.step === 0" @click="s.step--">◀ Back</button>
      <button v-for="n in 5" :key="n" type="button" :class="{ on: s.step === n - 1 }" :aria-pressed="s.step === n - 1" @click="s.step = n - 1">Step {{ n - 1 }}</button>
      <button type="button" :disabled="s.step === 4" @click="s.step++">Next ▶</button>
      <span class="ks-count">{{ lines }} {{ lines === 1 ? 'line' : 'lines' }}</span>
    </div>
    <svg :viewBox="`0 0 ${W} ${H}`" class="ks-svg" role="img" :aria-label="`Pattern after step ${s.step}`">
      <polyline :points="points" fill="none" stroke="var(--c-accent, #3730a3)" stroke-width="3" stroke-linejoin="round" />
    </svg>
    <div class="ks-pattern">
      <span>The pattern:</span>
      <svg viewBox="0 0 120 44" width="120" height="44" aria-hidden="true"><polyline points="4,38 40,38 60,3.4 80,38 116,38" fill="none" stroke="#c2410c" stroke-width="3" /></svg>
      <span>every line becomes 4 lines, each a third as long</span>
    </div>
    <p class="ks-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.ks { display: flex; flex-direction: column; gap: 6px; font-size: 20px; }
.ks-btns { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.ks-btns button { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.ks-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.ks-btns button:disabled { opacity: 0.45; cursor: default; }
.ks-count { margin-left: 12px; font-weight: 700; color: #c2410c; }
.ks-svg { width: 100%; max-height: 140px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.ks-pattern { display: flex; align-items: center; gap: 12px; font-size: 18px; }
.ks-msg { margin: 0; min-height: 2.6em; }
</style>
