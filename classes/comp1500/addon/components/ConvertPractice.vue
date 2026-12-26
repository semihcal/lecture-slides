<script setup lang="ts">
// Conversion exercises: type an answer, check it, and see the steps.
// items: { q, a, steps }; label: what the answer is, e.g. "in decimal".
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ id: string, label: string, items: { q: string, a: string, steps: string[] }[] }>()
const s = useSyncedState(`convert-${props.id}`, { k: 0, t: props.items.map(() => ''), r: props.items.map(() => '') })
const it = computed(() => props.items[s.k])
const res = computed(() => s.r[s.k])
function put(key: 't' | 'r', v: string) {
  const a = [...s[key]]
  a[s.k] = v
  s[key] = a
}
function check() {
  const v = s.t[s.k].replace(/[\s,]/g, '').replace(/^0+(?=.)/, '')
  put('r', !v ? '' : v === it.value.a ? 'right' : 'wrong')
}
</script>

<template>
  <div class="cp" @keydown.stop>
    <div class="cp-tabs"><button v-for="(x, k) in items" :key="x.q" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k">{{ s.r[k] === 'right' ? '✓ ' : '' }}{{ x.q }}</button></div>
    <div class="cp-q">
      <span class="num">{{ it.q }}</span><span>=</span>
      <input :value="s.t[s.k]" type="text" inputmode="numeric" autocomplete="off" :aria-label="`${it.q} ${label}`" @input="put('t', ($event.target as HTMLInputElement).value); put('r', '')" @keydown.enter="check">
      <span>{{ label }}</span>
      <button type="button" @click="check">Check</button><button type="button" @click="put('r', 'shown')">Show steps</button>
    </div>
    <div class="cp-out" aria-live="polite">
      <p v-if="res === 'right'" class="good">Yes! {{ it.q }} = {{ it.a }}</p>
      <p v-else-if="res === 'wrong'" class="bad">Not quite. Try again, or show the steps.</p>
      <p v-else-if="!res">Work it out on paper first.</p>
      <template v-if="res === 'right' || res === 'shown'"><p v-for="x in it.steps" :key="x" class="st">{{ x }}</p></template>
    </div>
  </div>
</template>

<style scoped>
.cp { display: flex; flex-direction: column; gap: 18px; }
.cp-tabs, .cp-q { display: flex; align-items: center; gap: 12px; font-size: 22px; }
.cp button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.cp button.on { background: var(--c-accent, #3730a3); color: #fff; }
.cp-q { padding: 16px 20px; border: 2px solid #cbd5e1; border-radius: 14px; background: #fff; white-space: nowrap; }
.cp-q .num { font-family: var(--slidev-font-mono, monospace); font-size: 34px; font-weight: 700; }
.cp-q input { width: 190px; padding: 4px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 28px; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 10px; background: #fff; color: #0f172a; }
.cp-out p { margin: 0 0 6px !important; font-size: 23px; line-height: 1.4; }
.cp-out .st { font-family: var(--slidev-font-mono, monospace); font-size: 21px; }
.cp-out .good { font-weight: 700; color: #166534; }
.cp-out .bad { font-weight: 700; color: #b91c1c; }
</style>
