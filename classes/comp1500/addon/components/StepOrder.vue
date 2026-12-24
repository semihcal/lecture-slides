<script setup lang="ts">
// Put the sandwich steps in order, then let a very literal robot follow them.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const steps = ['Put the slices together', 'Spread the jelly', 'Take two slices of bread', 'Spread the peanut butter']
const [CLOSE, JELLY, BREAD, PB] = [0, 1, 2, 3]
const s = useSyncedState('steporder', { order: [] as number[], ran: false })

function add(k: number) {
  if (!s.order.includes(k))
    s.order = [...s.order, k]
  s.ran = false
}
function undo() {
  s.order = s.order.slice(0, -1)
  s.ran = false
}
function reset() {
  s.order = []
  s.ran = false
}

const outcome = computed(() => {
  const at = (k: number) => s.order.indexOf(k)
  const first = s.order[0]
  if (first === CLOSE)
    return { ok: false, text: 'Step 1 fails: there are no slices to put together yet.' }
  if (first !== BREAD)
    return { ok: false, text: `Step 1 fails: there is no bread yet, so the ${first === PB ? 'peanut butter' : 'jelly'} lands on the table!` }
  if (at(CLOSE) !== 3)
    return { ok: false, text: 'The sandwich is closed too early, so the next spread goes on the outside!' }
  if (at(PB) > at(JELLY))
    return { ok: true, text: 'A sandwich! Jelly first also works. What matters is that the robot always knows which step is next.' }
  return { ok: true, text: 'A sandwich! At every point, the robot knew which step came next.' }
})
</script>

<template>
  <div class="so" @keydown.stop>
    <div class="so-pool" role="group" aria-label="Steps to choose from">
      <button v-for="(t, k) in steps" :key="k" type="button" :disabled="s.order.includes(k)" @click="add(k)">{{ t }}</button>
    </div>
    <ol class="so-list" aria-label="Your order">
      <li v-for="n in 4" :key="n" :class="{ empty: s.order[n - 1] === undefined }">
        <b>{{ n }}</b><span>{{ s.order[n - 1] === undefined ? 'click a step' : steps[s.order[n - 1]] }}</span>
      </li>
    </ol>
    <div class="so-ctl">
      <button type="button" class="run" :disabled="s.order.length < 4" @click="s.ran = true">Run the robot</button>
      <button type="button" :disabled="!s.order.length" @click="undo">Undo</button>
      <button type="button" :disabled="!s.order.length" @click="reset">Start over</button>
    </div>
    <p class="so-msg" :class="{ ok: s.ran && outcome.ok, bad: s.ran && !outcome.ok }" aria-live="polite">
      <template v-if="s.ran"><b>{{ outcome.ok ? '✓' : '✗ Oops.' }}</b> {{ outcome.text }}</template>
      <template v-else>Click the steps in the order the robot should do them.</template>
    </p>
  </div>
</template>

<style scoped>
.so { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 14px; }
.so button { font: inherit; font-size: 18px; font-weight: 600; padding: 6px 12px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.so button:disabled { border-style: dashed; border-color: #94a3b8; color: #64748b; background: #f1f5f9; cursor: default; }
.so-pool { display: flex; flex-direction: column; gap: 8px; }
.so-pool button { height: 52px; padding: 0 10px; line-height: 1.15; text-align: left; }
.so-list { list-style: none !important; margin: 0; padding: 0 !important; display: flex; flex-direction: column; gap: 8px; }
.so-list li { display: flex; align-items: center; gap: 10px; height: 52px; margin: 0 !important; padding: 0 10px; font-size: 18px; line-height: 1.2 !important; border: 2px solid #cbd5e1; border-radius: 10px; background: #fff; }
.so-list li.empty { border-style: dashed; color: var(--c-muted, #475569); }
.so-list b { color: var(--c-accent-2, #c2410c); font-size: 22px; }
.so-ctl { grid-column: 1 / -1; display: flex; gap: 10px; }
.so-ctl .run:not(:disabled) { background: var(--c-accent, #3730a3); color: #fff; }
.so-msg { grid-column: 1 / -1; margin: 0 !important; min-height: 68px; padding: 6px 14px; font-size: 19px; line-height: 1.35 !important; border: 2px solid #cbd5e1; border-radius: 10px; background: #fff; }
.so-msg.ok { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.so-msg.bad { border: 2px dashed var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
</style>
