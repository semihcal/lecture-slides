<script setup lang="ts">
// Ken Thompson, step by step: which version of the C compiler is clean and which one has the Trojan horse?
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('trust-lab', { k: 0 })
const T = [
  { a: 'Start', src: 0, mc: 0, say: 'Source code and machine code of the compiler are clean.' },
  { a: 'Add the two bugs to the source code', src: 1, mc: 0, say: 'The source code is dirty. Anyone who reads it can see the trick.' },
  { a: 'Compile the compiler', src: 1, mc: 1, say: 'Now the machine code is dirty, too.' },
  { a: 'Remove the bugs from the source code', src: 0, mc: 1, say: 'The source code looks clean again. The machine code still has the bugs.' },
  { a: 'Compile the clean source code', src: 0, mc: 1, say: 'The dirty compiler sees that it compiles a compiler, and puts both bugs back in!' },
  { a: 'Compile the login program of Unix', src: 0, mc: 1, say: 'Login gets a secret back door. No source code shows a trace of it!' },
]
</script>

<template>
  <div class="trl" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <div class="trl-h"><b>Step</b><b>Source code</b><b>Machine code</b></div>
    <ol class="trl-t"><li v-for="(r, i) in T" :key="i" :class="{ now: i === s.k, off: i > s.k }"><span>{{ i + 1 }}. {{ r.a }}</span><b :class="{ d: r.src && i <= s.k }">{{ i > s.k ? '?' : r.src ? '✗ dirty' : '✓ clean' }}</b><b :class="{ d: r.mc && i <= s.k }">{{ i > s.k ? '?' : r.mc ? '✗ dirty' : '✓ clean' }}</b></li></ol>
    <p class="say" aria-live="polite">{{ T[s.k].say }}</p>
  </div>
</template>

<style scoped>
.trl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.trl { gap: 9px; } .trl-h, .trl .trl-t li { display: grid; grid-template-columns: 1fr 160px 160px; gap: 10px; align-items: center; } .trl-h { padding: 0 14px; font-size: 20px; } .trl-h b:not(:first-child) { text-align: center; }
.trl .trl-t { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.trl .trl-t li { margin: 0 0 5px !important; padding: 3px 14px !important; font-size: 21px; line-height: 1.4; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; color: #0f172a; }
.trl .trl-t .now { border-color: var(--c-accent, #3730a3); box-shadow: 0 0 0 1px var(--c-accent, #3730a3); } .trl .trl-t .off { background: #f1f5f9; }
.trl li b { text-align: center; border-radius: 6px; background: #e0e7ff; } .trl li .d { background: #fed7aa; } .trl .off b { background: none; }
</style>
