<script setup lang="ts">
// The three-line swap, one line at a time: x, y and temp as boxes. A
// toggle shows the broken two-line version (x = y; y = x;) that loses x.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('swapdemo', { step: 0, broken: false })
const LINES = computed(() => (s.broken ? ['x = y;', 'y = x;'] : ['int temp = x;', 'x = y;', 'y = temp;']))
// Values after each step, starting from x = 5, y = 9.
const state = computed(() => {
  let x: number | string = 5
  let y: number | string = 9
  let temp: number | string = ''
  for (let k = 0; k < s.step; k++) {
    const l = LINES.value[k]
    if (l === 'int temp = x;')
      temp = x
    else if (l === 'x = y;')
      x = y
    else if (l === 'y = temp;')
      y = temp
    else if (l === 'y = x;')
      y = x
  }
  return { x, y, temp }
})
const changed = (name: string) => s.step > 0 && LINES.value[s.step - 1].replace('int ', '').startsWith(name)
const msg = computed(() => {
  if (s.step === 0)
    return 'Start: x is 5 and y is 9.'
  if (s.step < LINES.value.length)
    return `Ran ${LINES.value[s.step - 1]}`
  return s.broken
    ? 'Both are 9: the 5 was overwritten before it was saved anywhere.'
    : 'Swapped: x is 9 and y is 5.'
})
function toggle() {
  s.broken = !s.broken
  s.step = 0
}
</script>

<template>
  <div class="sw" @keydown.stop>
    <div class="sw-cols">
      <div class="sw-code">
        <div v-for="(l, k) in LINES" :key="l" :class="{ done: k < s.step, next: k === s.step }">
          {{ l }}
        </div>
      </div>
      <div class="sw-boxes">
        <div v-for="name in ['x', 'y', 'temp']" :key="name" class="sw-box" :class="{ ch: changed(name), off: s.broken && name === 'temp' }">
          <b>{{ (state as any)[name] }}</b>
          <span>{{ name }}</span>
        </div>
      </div>
    </div>
    <div class="sw-bar">
      <button type="button" :disabled="s.step >= LINES.length" @click="s.step++">
        Run next line
      </button>
      <button type="button" class="r" @click="s.step = 0">
        Reset
      </button>
      <label><input type="checkbox" :checked="s.broken" @change="toggle"> try it without temp</label>
    </div>
    <p class="sw-msg" :class="{ bad: s.broken && s.step === LINES.length }" aria-live="polite">
      {{ msg }}
    </p>
  </div>
</template>

<style scoped>
.sw { display: flex; flex-direction: column; gap: 12px; }
.sw-cols { display: grid; grid-template-columns: 1fr 1.4fr; gap: 20px; align-items: center; }
.sw-code { font-family: var(--slidev-font-mono, monospace); font-size: 24px; line-height: 1.8; padding: 10px 16px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); }
.sw-code > div { border-left: 4px solid transparent; padding-left: 8px; color: var(--c-muted, #475569); }
.sw-code .done { color: var(--c-ink, #0f172a); }
.sw-code .next { border-left-color: var(--c-accent-2, #c2410c); color: var(--c-ink, #0f172a); font-weight: 700; }
.sw-boxes { display: flex; gap: 18px; justify-content: center; }
.sw-box { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.sw-box b { width: 96px; height: 80px; display: grid; place-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 34px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: var(--c-accent-soft, #eef2ff); transition: background 0.3s; }
.sw-box.ch b { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.sw-box.off b { border-style: dashed; border-color: #cbd5e1; background: var(--c-paper, #fff); }
.sw-box span { font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; color: var(--c-accent, #3730a3); }
.sw-bar { display: flex; align-items: center; gap: 12px; font-size: 19px; }
.sw-bar button { font: inherit; font-size: 18px; padding: 3px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.sw-bar button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.sw-bar button:disabled { opacity: 0.4; cursor: default; }
.sw-bar label { display: flex; align-items: center; gap: 6px; margin-left: 10px; }
.sw-bar input { width: 18px; height: 18px; accent-color: #b91c1c; }
.sw-msg { margin: 0; font-size: 22px; padding: 6px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; }
.sw-msg.bad { border: 2px dashed #b91c1c; }
</style>
