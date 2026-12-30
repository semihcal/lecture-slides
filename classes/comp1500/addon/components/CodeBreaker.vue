<script setup lang="ts">
// Break a shift cipher without the key: try key after key until the text makes sense.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const AZ = 'abcdefghijklmnopqrstuvwxyz'
const M = ['meet me after class', 'the exam is easy', 'pizza is in the lab']
const K = [7, 11, 5]
const s = useSyncedState('code-breaker', { m: 0, k: 0, a: 0 })
const mv = (t: string, k: number) => t.replace(/[a-z]/g, c => AZ[(AZ.indexOf(c) - k + 52) % 26])
const ct = computed(() => mv(M[s.m], K[s.m]))
const tr = computed(() => mv(ct.value, -s.k))
const pick = (i: number) => { s.m = i; s.k = 0; s.a = 0 }
const go = (n: number) => { s.k = (s.k + n + 26) % 26; s.a = 0 }
</script>

<template>
  <div class="cbr" @keydown.stop>
    <div class="ctl"><button v-for="(q, i) in M" :key="i" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="pick(i)">Message {{ i + 1 }}</button></div>
    <div class="cbr-b"><span>You see</span><b>{{ ct }}</b></div>
    <div class="cbr-b tr"><span>Key {{ s.k }}</span><b>{{ tr }}</b></div>
    <div class="ctl"><button type="button" class="go" @click="go(-1)">Previous key</button><button type="button" class="go" @click="go(1)">Next key</button><button type="button" @click="s.a = tr === M[s.m] ? 1 : 2">I can read it!</button></div>
    <p class="say" aria-live="polite"><template v-if="s.a === 1"><b>Broken!</b> The key was {{ K[s.m] }}. There are only 25 useful keys, so trying all of them is fast.</template><template v-else-if="s.a === 2"><b>Not yet.</b> This is not English. Try the next key.</template><template v-else>You do not know the key. Try one after the other.</template></p>
  </div>
</template>

<style scoped>
.cbr { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.cbr-b { display: flex; align-items: center; gap: 18px; padding: 10px 18px; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 12px; background: #fff7ed; }
.cbr-b span { width: 90px; font-size: 21px; font-weight: 700; } .cbr-b b { font: 700 28px var(--slidev-font-mono, monospace); }
.cbr-b.tr { border-color: var(--c-accent, #3730a3); background: #eef2ff; }
</style>
