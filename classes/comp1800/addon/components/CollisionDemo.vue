<script setup lang="ts">
// Name collision: math and cmath both define sqrt(). Three versions of the same
// program (math then cmath with *, cmath then math with *, or plain imports
// with module names) and what sqrt(4) and sqrt(-1) print in Python 3.13
// (week07-3).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const VERSIONS = [
  {
    label: 'math, then cmath',
    code: ['from math import *', 'from cmath import *', 'print(sqrt(4))', 'print(sqrt(-1))'],
    out: ['(2+0j)', '1j'],
    err: '',
    msg: 'The second import replaced the name sqrt: it now means cmath\'s sqrt(), which gives complex numbers, so sqrt(4) prints (2+0j) instead of 2.0.',
  },
  {
    label: 'cmath, then math',
    code: ['from cmath import *', 'from math import *', 'print(sqrt(4))', 'print(sqrt(-1))'],
    out: ['2.0'],
    err: 'ValueError: math domain error',
    msg: 'Now math\'s sqrt() came last and won. sqrt(4) prints 2.0, but sqrt(-1) stops the program: math\'s sqrt() has no answer for a negative number. Only the order of two lines changed.',
  },
  {
    label: 'import math, import cmath',
    code: ['import math', 'import cmath', 'print(math.sqrt(4))', 'print(cmath.sqrt(-1))'],
    out: ['2.0', '1j'],
    err: '',
    msg: 'Each sqrt() stays inside its own module\'s namespace, so math.sqrt and cmath.sqrt never collide, and the code says which one it means.',
  },
]
const s = useSyncedState('collisiondemo', { v: 0 })
const v = computed(() => VERSIONS[s.v])
</script>

<template>
  <div class="cd" @keydown.stop>
    <div class="cd-btns" role="group" aria-label="Program version">
      <button v-for="(x, i) in VERSIONS" :key="i" type="button" :class="{ on: s.v === i }" :aria-pressed="s.v === i" @click="s.v = i">{{ x.label }}</button>
    </div>
    <div class="cd-main">
      <div class="cd-box">
        <div class="cd-cap">Program</div>
        <pre><code><template v-for="(l, i) in v.code" :key="i">{{ l }}
</template></code></pre>
      </div>
      <div class="cd-box">
        <div class="cd-cap">Output</div>
        <pre><code><span v-for="(l, i) in v.out" :key="i" class="cd-line">{{ l }}</span><span v-if="v.err" class="cd-line cd-err">{{ v.err }}</span></code></pre>
      </div>
    </div>
    <p class="cd-msg" aria-live="polite">{{ v.msg }}</p>
  </div>
</template>

<style scoped>
.cd { display: flex; flex-direction: column; gap: 10px; font-size: 18px; }
.cd-btns { display: flex; flex-wrap: wrap; gap: 6px; }
.cd-btns button { font-size: 18px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.cd-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.cd-main { display: grid; grid-template-columns: 1.3fr 1fr; gap: 12px; }
.cd-box { border: 2px solid #e2e8f0; border-radius: 8px; padding: 6px 12px; }
.cd-cap { color: var(--c-muted, #475569); font-weight: 700; }
.cd-box pre { margin: 4px 0 0; font-size: 20px; line-height: 1.45; background: none; white-space: pre-wrap; }
.cd-line { display: block; }
.cd-err { color: #c2410c; font-weight: 700; }
.cd-msg { margin: 0; min-height: 2.8em; }
</style>
