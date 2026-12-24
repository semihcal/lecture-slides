<script setup lang="ts">
// Binary search (always halts) next to "keep picking at random until you get
// lucky" (never halts when the number is missing). One check per click.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const list = [8, 12, 17, 25, 31, 44, 60]
const targets = [17, 60, 20]
const start = () => ({ lo: 0, hi: list.length - 1, at: -1, checks: 0, done: false })
const s = useSyncedState('searchhalts', { lucky: false, target: 17, ...start() })

function reset(patch: { lucky?: boolean, target?: number } = {}) {
  Object.assign(s, patch, start())
}
function check() {
  if (s.done)
    return
  if (s.lucky) {
    s.at = Math.floor(Math.random() * list.length)
    s.checks++
    s.done = list[s.at] === s.target
    return
  }
  s.at = Math.floor((s.lo + s.hi) / 2)
  s.checks++
  const v = list[s.at]
  if (v === s.target)
    s.done = true
  else if (v < s.target)
    s.lo = s.at + 1
  else
    s.hi = s.at - 1
  if (s.lo > s.hi)
    s.done = true
}
const found = computed(() => s.done && list[s.at] === s.target)
const out = (i: number) => !s.lucky && !(found.value && i === s.at) && (i < s.lo || i > s.hi)
const message = computed(() => {
  const n = `${s.checks} check${s.checks === 1 ? '' : 's'}`
  if (found.value)
    return `✓ It halts. Result: ${s.target} is at position ${s.at + 1}, after ${n}.`
  if (s.done)
    return `✓ It halts. Result: “not found”, after ${n}. No numbers are left to check.`
  if (!s.checks)
    return s.lucky ? 'Rule: pick any box at random. Repeat until you get lucky.' : 'Rule: check the middle box. If it is not the number, throw away the half that cannot contain it. Repeat.'
  const v = list[s.at]
  if (s.lucky)
    return `Picked ${v}. Not lucky yet, after ${n}.${s.checks >= 5 && s.target === 20 ? ' ✗ 20 is not here, so this will never stop!' : ' Pick again…'}`
  return `${v} is too ${v < s.target ? 'small' : 'big'}, so everything to its ${v < s.target ? 'left' : 'right'} is out too.`
})
</script>

<template>
  <div class="sh" @keydown.stop>
    <div class="sh-row">
      <span class="sh-lab">Method</span>
      <button type="button" :class="{ on: !s.lucky }" :aria-pressed="!s.lucky" @click="reset({ lucky: false })">Binary search</button>
      <button type="button" :class="{ on: s.lucky }" :aria-pressed="s.lucky" @click="reset({ lucky: true })">Until you get lucky</button>
      <span class="sh-lab gap">Find</span>
      <button v-for="t in targets" :key="t" type="button" :class="{ on: s.target === t }" :aria-pressed="s.target === t" @click="reset({ target: t })">{{ t }}</button>
    </div>
    <div class="sh-list" role="img" :aria-label="`Sorted list: ${list.join(', ')}`">
      <div v-for="(v, i) in list" :key="i" class="sh-cell" :class="{ out: out(i), at: s.at === i, hit: found && s.at === i }">
        <span class="sh-pos">{{ i + 1 }}</span>
        <span class="sh-box">{{ v }}</span>
        <span class="sh-tag">{{ s.at === i ? (found ? '✓ found' : 'checked') : out(i) ? 'out' : '' }}</span>
      </div>
    </div>
    <div class="sh-row">
      <button type="button" class="go" :disabled="s.done" @click="check">{{ s.lucky ? 'Pick one at random' : 'Check the middle' }}</button>
      <button type="button" @click="reset()">Start over</button>
      <span class="sh-lab gap">Checks so far: <b>{{ s.checks }}</b></span>
    </div>
    <p class="sh-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.sh { display: flex; flex-direction: column; gap: 16px; }
.sh-row { display: flex; align-items: center; gap: 10px; }
.sh-lab { font-size: 20px; color: var(--c-muted, #475569); }
.sh-lab.gap { margin-left: 20px; }
.sh button { font: inherit; font-size: 20px; font-weight: 600; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.sh button.on, .sh button.go { background: var(--c-accent, #3730a3); color: #fff; }
.sh button.go:disabled { background: #f1f5f9; border: 2px dashed #94a3b8; color: #64748b; cursor: default; }
.sh-list { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; }
.sh-cell { display: flex; flex-direction: column; align-items: center; font-size: 18px; }
.sh-pos { color: var(--c-muted, #475569); }
.sh-box { width: 100%; text-align: center; padding: 14px 0; font-size: 30px; font-weight: 700; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.sh-tag { min-height: 27px; font-weight: 700; color: var(--c-accent-2, #c2410c); }
.sh-cell.out .sh-box { border: 3px dashed #94a3b8; color: #64748b; background: #f1f5f9; text-decoration: line-through; }
.sh-cell.out .sh-tag { color: var(--c-muted, #475569); }
.sh-cell.at .sh-box { border: 4px solid var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.sh-cell.hit .sh-box { border: 4px solid var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.sh-cell.hit .sh-tag { color: var(--c-accent, #3730a3); }
.sh-msg { margin: 0 !important; min-height: 78px; padding: 10px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
