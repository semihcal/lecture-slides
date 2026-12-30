<script setup lang="ts">
// A robot that hears your prediction and then does the opposite: nobody can predict it out loud.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('opposite-bot', { p: -1, n: 0 })
const say = (p: number) => { s.p = p; s.n++ }
</script>

<template>
  <div class="obt" @keydown.stop>
    <p class="q">Predict what the robot will do. It <b>hears</b> you!</p>
    <div class="ctl"><button type="button" class="go" @click="say(1)">&ldquo;You will raise your arm&rdquo;</button><button type="button" class="go" @click="say(0)">&ldquo;You will not raise your arm&rdquo;</button><button type="button" :disabled="!s.n" @click="s.p = -1; s.n = 0">Start again</button></div>
    <svg viewBox="0 0 868 220" role="img" :aria-label="s.p < 0 ? 'A robot waits' : s.p ? 'The robot keeps its arms down' : 'The robot raises its arm'" text-anchor="middle" fill="#0f172a">
      <g stroke="#3730a3" stroke-width="5" fill="#e0e7ff"><path d="M434 14 V32" /><rect x="384" y="32" width="100" height="66" rx="12" /><rect x="372" y="106" width="124" height="90" rx="12" /></g>
      <circle cx="412" cy="62" r="8" /><circle cx="456" cy="62" r="8" /><path d="M416 82 H452" stroke="#0f172a" stroke-width="4" />
      <path d="M370 122 L336 180" stroke="#3730a3" stroke-width="14" stroke-linecap="round" /><path :d="s.p === 0 ? 'M498 122 L540 50' : 'M498 122 L532 180'" stroke="#c2410c" stroke-width="14" stroke-linecap="round" />
      <text x="170" y="92" style="font-size: 24px; font-weight: 700">{{ s.p < 0 ? '' : 'You said:' }}</text><text x="170" y="124" style="font-size: 24px">{{ s.p < 0 ? '' : s.p ? 'arm up' : 'arm not up' }}</text>
      <text x="694" y="92" style="font-size: 24px; font-weight: 700">{{ s.p < 0 ? '' : 'It does:' }}</text><text x="694" y="124" style="font-size: 24px">{{ s.p < 0 ? '' : s.p ? 'arm not up' : 'arm up' }}</text>
    </svg>
    <p class="say" aria-live="polite"><template v-if="s.p < 0">What will it do?</template><template v-else><b>Correct predictions: 0 of {{ s.n }}.</b> {{ s.n > 1 ? 'You can never win: it always does the opposite.' : 'Wrong! Try the other one.' }}</template></p>
  </div>
</template>

<style scoped>
.obt { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.obt .q { margin: 0 !important; font-size: 25px; } .obt svg { display: block; width: 100%; height: 215px; }
</style>
