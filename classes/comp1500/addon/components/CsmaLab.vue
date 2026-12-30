<script setup lang="ts">
// Two devices share one channel: listen first, and what happens when both start together.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { t: 'One after the other', f: [
    ['', '', 'A and B share one channel. Rule: listen first, then send.'],
    ['listen', '', 'A listens. The channel is free.'],
    ['send', 'listen', 'A sends its frame. B wants to send too, listens and hears A.'],
    ['send', 'wait', 'The channel is busy, so B waits.'],
    ['', 'listen', 'A is done. B listens again: free!'],
    ['', 'send', 'B sends its frame. Both frames arrived.']] },
  { t: 'Both at the same time', f: [
    ['', '', 'Now A and B want to send at exactly the same moment.'],
    ['listen', 'listen', 'Both listen. Both think that the channel is free.'],
    ['crash', 'crash', 'Collision! Both signals mix, and both frames are destroyed.'],
    ['listen', 'wait', 'Each one waits for a random time. A has the shorter time and listens again.'],
    ['send', 'wait', 'A sends its frame again, and this time it works.'],
    ['', 'send', 'B listened, found the channel free, and sends. Both frames arrived.']] },
]
const T: Record<string, string> = { listen: 'listens', send: 'SENDS', wait: 'waits', crash: '✗ crash' }
const s = useSyncedState('csma-lab', { m: 0, k: 0 })
const F = computed(() => M[s.m].f)
</script>

<template>
  <div class="csm" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.t" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.k = 0">{{ m.t }}</button><button type="button" class="go" :disabled="s.k >= F.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <div class="csm-g" role="img" :aria-label="`Timeline up to step ${s.k}. ${F[s.k][2]}`">
      <template v-for="(d, r) in ['Device A', 'Device B']" :key="d"><b>{{ d }}</b><div v-for="k in 5" :key="k" :class="k <= s.k ? F[k][r] : ''">{{ k <= s.k ? T[F[k][r]] : '' }}</div></template>
    </div>
    <div class="csm-t">time →</div>
    <p class="say" aria-live="polite">{{ F[s.k][2] }}</p>
  </div>
</template>

<style scoped>
.csm { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.csm-g { display: grid; grid-template-columns: 120px repeat(5, 1fr); gap: 10px; align-items: center; font-size: 22px; }
.csm-g div { display: grid; place-items: center; height: 74px; border: 2px dashed #cbd5e1; border-radius: 10px; background: #fff; font-weight: 600; }
.csm-g .listen { border: 2px solid var(--c-accent, #3730a3); background: #eef2ff; } .csm-g .send { border: 3px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; }
.csm-g .wait { border: 2px solid #475569; background: #e2e8f0; } .csm-g .crash { border: 3px solid var(--c-accent-2, #c2410c); background: #fed7aa; }
.csm-t { margin: -6px 0 0 130px; font-size: 19px; color: #475569; }
</style>
