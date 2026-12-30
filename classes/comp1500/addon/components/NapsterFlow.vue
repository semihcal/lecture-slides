<script setup lang="ts">
// How Napster worked in three steps: ask the server, get the answer, copy the song directly from the other user.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('napster-flow', { k: 0 })
const T = ['User A wants a song. User B has it. How does A find B?', '1. Ask: “Who has this song?”', '2. Answer: “User B has it.”', '3. Share: the song goes directly from B to A. It never touches the server!']
</script>

<template>
  <div class="nap" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= T.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <svg viewBox="0 0 860 270" role="img" aria-label="The Napster server at the top with a list of songs, User A at the bottom left and User B at the bottom right" text-anchor="middle" fill="#0f172a">
      <defs><marker id="nap-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker><marker id="nap-b" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c2410c" /></marker></defs>
      <rect x="290" y="6" width="280" height="80" rx="12" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="430" y="40" style="font-size: 23px; font-weight: 700">Napster server</text><text x="430" y="68" style="font-size: 20px">list: who has which song</text>
      <rect x="10" y="180" width="220" height="80" rx="12" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="120" y="214" style="font-size: 23px; font-weight: 700">User A</text><text x="120" y="242" style="font-size: 20px">{{ s.k > 2 ? '♪ has a copy' : 'wants a song' }}</text>
      <rect x="630" y="180" width="220" height="80" rx="12" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="740" y="214" style="font-size: 23px; font-weight: 700">User B</text><text x="740" y="242" style="font-size: 20px">♪ has the song</text>
      <g v-if="s.k === 1"><path d="M130 176 L286 62" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#nap-a)" /><text x="150" y="104" style="font-size: 22px; font-weight: 700">Who has it?</text></g>
      <g v-if="s.k === 2"><path d="M290 62 L134 176" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#nap-a)" /><text x="160" y="104" style="font-size: 22px; font-weight: 700">User B!</text></g>
      <g v-if="s.k === 3"><path d="M626 220 L236 220" fill="none" stroke="#c2410c" stroke-width="7" marker-end="url(#nap-b)" /><text x="430" y="204" style="font-size: 22px; font-weight: 700">♪ the song file</text></g>
    </svg>
    <p class="say" aria-live="polite">{{ T[s.k] }}</p>
  </div>
</template>

<style scoped>
.nap { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.nap svg { display: block; width: 100%; height: 270px; }
</style>
