<script setup lang="ts">
// Step through a call to the min method: main calls min(x, y); the values
// are copied into a and b; the if runs; return hands the answer back and
// the method's variables disappear; main stores it in small.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('calldemo', { x: 7, y: 3, step: 0 })
const lt = computed(() => s.x < s.y)
const ans = computed(() => (lt.value ? s.x : s.y))
// step 0: about to call; 1: in min, a and b copied; 2: condition checked;
// 3: return executed, back in main; small stored.
const MSG = computed(() => [
  `main is about to run int small = min(x, y); with x = ${s.x} and y = ${s.y}.`,
  `The call jumps into min. The values are copied: a = ${s.x}, b = ${s.y}.`,
  `a < b is ${s.x} < ${s.y}, which is ${lt.value}, so the ${lt.value ? 'if' : 'else'} branch runs: return ${lt.value ? 'a' : 'b'};`,
  `return hands ${ans.value} back to main and min ends (a and b are gone). small = ${ans.value}.`,
][s.step])
function bump(k: 'x' | 'y', by: number) { s[k] = Math.max(-9, Math.min(9, s[k] + by)); s.step = 0 }
</script>

<template>
  <div class="cd" @keydown.stop>
    <div class="cd-vars">
      <span v-for="k in (['x', 'y'] as const)" :key="k" class="cd-var">
        <code>{{ k }}</code>
        <button type="button" :aria-label="`Decrease ${k}`" @click="bump(k, -1)">−</button>
        <b>{{ s[k] }}</b>
        <button type="button" :aria-label="`Increase ${k}`" @click="bump(k, 1)">+</button>
      </span>
    </div>
    <div class="cd-cols">
      <div class="cd-box" :class="{ act: s.step === 0 || s.step === 3 }">
        <div class="cd-h">
          main
        </div>
        <div class="cd-code" :class="{ cur: s.step === 0 || s.step === 3 }">
          int small = min(x, y);
        </div>
        <div class="cd-mem">
          <span>x = {{ s.x }}</span><span>y = {{ s.y }}</span><span>small = {{ s.step === 3 ? ans : '?' }}</span>
        </div>
      </div>
      <div class="cd-box" :class="{ act: s.step === 1 || s.step === 2, gone: s.step === 0 || s.step === 3 }">
        <div class="cd-h">
          min(int a, int b)
        </div>
        <div class="cd-code" :class="{ cur: s.step === 2 }">
          if (a &lt; b) return a;
        </div>
        <div class="cd-code" :class="{ cur: s.step === 2 && !lt }">
          else return b;
        </div>
        <div class="cd-mem">
          <template v-if="s.step === 1 || s.step === 2">
            <span>a = {{ s.x }}</span><span>b = {{ s.y }}</span>
          </template>
          <span v-else class="cd-none">no a or b right now</span>
        </div>
      </div>
    </div>
    <div class="cd-bar">
      <button type="button" :disabled="s.step >= 3" @click="s.step++">
        Next step
      </button>
      <button type="button" class="r" @click="s.step = 0">
        Reset
      </button>
    </div>
    <p class="cd-msg" aria-live="polite">
      {{ MSG }}
    </p>
  </div>
</template>

<style scoped>
.cd { display: flex; flex-direction: column; gap: 10px; }
.cd-vars { display: flex; gap: 24px; font-size: 20px; }
.cd-var { display: flex; align-items: center; gap: 6px; }
.cd-var button { width: 32px; font-size: 20px; border-radius: 8px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.cd-var b { font-family: var(--slidev-font-mono, monospace); min-width: 26px; text-align: center; }
.cd-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.cd-box { padding: 10px 14px; border: 3px solid #cbd5e1; border-radius: 12px; background: var(--c-paper, #fff); transition: all 0.3s; }
.cd-box.act { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.cd-box.gone { opacity: 0.55; border-style: dashed; }
.cd-h { font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; color: var(--c-accent, #3730a3); margin-bottom: 6px; }
.cd-code { font-family: var(--slidev-font-mono, monospace); font-size: 20px; padding: 2px 6px; border-left: 4px solid transparent; }
.cd-code.cur { border-left-color: var(--c-accent-2, #c2410c); font-weight: 700; }
.cd-mem { display: flex; gap: 14px; margin-top: 8px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; }
.cd-mem span { padding: 2px 8px; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; }
.cd-mem .cd-none { border: 0; font-family: var(--slidev-font-sans); color: var(--c-muted, #475569); padding: 2px 0; }
.cd-bar { display: flex; gap: 10px; }
.cd-bar button { font: inherit; font-size: 18px; padding: 3px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.cd-bar button.r { background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); }
.cd-bar button:disabled { opacity: 0.4; cursor: default; }
.cd-msg { margin: 0; font-size: 20px; padding: 6px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; min-height: 66px; }
</style>
