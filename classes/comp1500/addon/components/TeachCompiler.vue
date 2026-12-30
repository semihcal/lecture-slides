<script setup lang="ts">
// Three versions of the escape code in the C compiler: how a compiler learns \t and then keeps the knowledge in its machine code.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('teach-compiler', { v: 0 })
const V = ['Version X', 'Version X+1', 'Version X+2']
const last = [[], ["  if (c == 't') return 9;"], ["  if (c == 't') return '\\t';"]]
const L = computed(() => [String.raw`c = next();`, String.raw`if (c == '\') {`, String.raw`  c = next();`, String.raw`  if (c == '\') return '\\';`, String.raw`  if (c == 'n') return '\n';`, ...last[s.v], '}'])
const T = [
  { src: 'no \\t', mc: 'does not know \\t', say: 'The compiler understands \\n (new line), but not \\t (tab).' },
  { src: 'the number 9', mc: 'learns: \\t = 9', say: 'We teach it: 9 is the ASCII code of a tab. Then we compile this version.' },
  { src: 'no 9 anymore!', mc: 'still knows: \\t = 9', say: 'We remove the 9 and compile with X+1. The knowledge stays in the machine code!' },
]
</script>

<template>
  <div class="tch" @keydown.stop>
    <div class="ctl"><button v-for="(x, i) in V" :key="i" type="button" :class="{ on: s.v === i }" :aria-pressed="s.v === i" @click="s.v = i">{{ x }}</button></div>
    <div class="tch-b"><div class="cd"><div v-for="(l, i) in L" :key="i" :class="{ new: s.v && i === 5 }">{{ l }}</div></div>
      <div class="kn"><p><span>Source code</span><b>{{ T[s.v].src }}</b></p><p class="m"><span>Machine code</span><b>{{ T[s.v].mc }}</b></p></div></div>
    <p class="say" aria-live="polite">{{ T[s.v].say }}</p>
  </div>
</template>

<style scoped>
.tch { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.tch-b { display: grid; grid-template-columns: 500px 1fr; gap: 22px; }
.cd { min-height: 236px; padding: 12px 18px; font: 600 21px/1.5 var(--slidev-font-mono, monospace); white-space: pre; border: 2px solid #94a3b8; border-radius: 10px; background: #fff; color: #0f172a; } .cd .new { margin: 0 -10px; padding: 0 10px; background: #fed7aa; border-radius: 6px; }
.kn { display: flex; flex-direction: column; gap: 14px; } .tch .kn p { flex: 1; margin: 0 !important; padding: 12px 18px; border: 3px solid var(--c-accent, #3730a3); border-radius: 10px; background: #e0e7ff; } .tch .kn .m { border-color: var(--c-accent-2, #c2410c); background: #fff7ed; }
.kn span { display: block; font-size: 20px; } .kn b { font-size: 25px; }
</style>
