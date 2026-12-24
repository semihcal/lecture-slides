<script setup lang="ts">
// Practice: one statement at a time, click the group it belongs to.
// Used for the building blocks, "can a computer do it?" and "which property
// is broken?" activities. `bin` is the zero-based index into `bins`.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{
  bins: string[]
  items: { text: string, bin: number, why: string }[]
}>()

const s = useSyncedState('sortit', { i: 0, picked: null as number | null, solved: [] as number[] })
const item = computed(() => props.items[s.i])
const right = computed(() => s.picked === item.value.bin)

function pick(b: number) {
  s.picked = b
  if (b === item.value.bin && !s.solved.includes(s.i))
    s.solved = [...s.solved, s.i]
}
function go(i: number) {
  s.i = i
  s.picked = null
}
</script>

<template>
  <div class="si" @keydown.stop>
    <div class="si-top">
      <button
        v-for="(_, k) in items" :key="k" type="button" class="si-dot"
        :class="{ on: k === s.i, ok: s.solved.includes(k) }"
        :aria-label="`Statement ${k + 1}${s.solved.includes(k) ? ', solved' : ''}`"
        :aria-current="k === s.i ? 'step' : undefined"
        @click="go(k)"
      >{{ s.solved.includes(k) ? '✓' : k + 1 }}</button>
      <span class="si-count">{{ s.solved.length }} of {{ items.length }} solved</span>
    </div>
    <div class="si-item">{{ item.text }}</div>
    <div class="si-bins" role="group" aria-label="Choose a group">
      <button
        v-for="(b, k) in bins" :key="b" type="button" class="si-bin"
        :class="{ right: s.picked === k && right, wrong: s.picked === k && !right }"
        @click="pick(k)"
      >{{ s.picked === k ? (right ? '✓ ' : '✗ ') : '' }}{{ b }}</button>
    </div>
    <div class="si-foot">
      <p class="si-msg" aria-live="polite">
        <template v-if="s.picked === null">Choose the best match.</template>
        <template v-else-if="right"><b>Yes!</b> {{ item.why }}</template>
        <template v-else><b>Not quite.</b> Try another one.</template>
      </p>
      <button v-if="right && s.i < items.length - 1" type="button" class="si-next" @click="go(s.i + 1)">Next →</button>
    </div>
  </div>
</template>

<style scoped>
.si { display: flex; flex-direction: column; gap: 14px; }
.si button { font: inherit; cursor: pointer; }
.si-top { display: flex; align-items: center; gap: 8px; }
.si-dot { width: 36px; height: 36px; border-radius: 50%; border: 2px solid var(--c-line, #94a3b8); background: #fff; font-size: 18px !important; font-weight: 700; line-height: 1; }
.si-dot.ok { background: var(--c-accent-soft, #eef2ff); border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); }
.si-dot.on { outline: 3px solid var(--c-accent, #3730a3); outline-offset: 2px; }
.si-count { margin-left: 10px; font-size: 18px; color: var(--c-muted, #475569); }
.si-item { display: grid; place-items: center; min-height: 104px; padding: 12px 24px; text-align: center; font-size: 28px; line-height: 1.3; font-weight: 600; background: #fff; border: 2px solid #cbd5e1; border-radius: 16px; }
.si-bins { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.si-bin { flex: 1 1 auto; padding: 8px 14px; font-size: 20px !important; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; color: var(--c-accent, #3730a3); }
.si-bin.right { background: var(--c-accent, #3730a3); color: #fff; }
.si-bin.wrong { border: 2px dashed var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); }
.si-foot { display: flex; align-items: flex-start; gap: 20px; min-height: 62px; }
.si-msg { flex: 1; margin: 0 !important; font-size: 21px; }
.si-next { flex: none; padding: 6px 20px; font-size: 20px !important; font-weight: 700; border: 0; border-radius: 999px; background: var(--c-accent-2, #c2410c); color: #fff; }
</style>
