<script setup lang="ts">
// DNS lookup: the resolver asks the root, then .com, then the server of example.com.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const F = [
  { a: '', say: 'Maya types example.com. But computers find each other by number, not by name.' },
  { a: 'M176 120 H300', say: 'The laptop asks a DNS helper, the resolver: “What is the number of example.com?”' },
  { a: 'M476 96 L590 48', say: 'Root server: “I do not know it. Ask the servers for .com!”' },
  { a: 'M476 120 H590', say: 'Server for .com: “I do not know it. Ask the server of example.com!”' },
  { a: 'M476 144 L590 192', say: 'Server of example.com: “The number is 203.0.113.80.”' },
  { a: 'M300 120 H176', say: 'The resolver tells the laptop and remembers the answer for a while. Now the browser can start.' },
]
const s = useSyncedState('dns-lab', { k: 0 })
const srv = ['Root server', 'Server for .com', 'Server of example.com']
</script>

<template>
  <div class="dns" @keydown.stop>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= F.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <svg viewBox="0 0 868 242" role="img" :aria-label="F[s.k].say">
      <defs><marker id="dnsa" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c2410c" /></marker></defs>
      <path d="M176 120 H300 M476 96 L590 48 M476 120 H590 M476 144 L590 192" stroke="#cbd5e1" stroke-width="4" /><path v-if="F[s.k].a" :d="F[s.k].a" stroke="#c2410c" stroke-width="6" marker-end="url(#dnsa)" />
      <rect x="4" y="84" width="172" height="72" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="4" /><text x="90" y="116">Maya’s laptop</text><text x="90" y="142" class="ip">{{ s.k === 5 ? '203.0.113.80' : '?' }}</text>
      <rect x="300" y="84" width="176" height="72" rx="12" fill="#c7d2fe" stroke="#3730a3" stroke-width="4" /><text x="388" y="116">Resolver</text><text x="388" y="142" class="ip">{{ s.k >= 4 ? '203.0.113.80' : '?' }}</text>
      <g v-for="(n, i) in srv" :key="n"><rect x="590" :y="14 + i * 76" width="274" height="60" rx="12" :fill="s.k === i + 2 ? '#fed7aa' : '#fff'" stroke="#c2410c" stroke-width="4" /><text x="727" :y="51 + i * 76">{{ n }}</text></g>
    </svg>
    <p class="say" aria-live="polite">{{ F[s.k].say }}</p>
  </div>
</template>

<style scoped>
.dns { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.dns svg { display: block; width: 100%; height: 242px; }
.dns text { font-size: 21px; font-weight: 700; text-anchor: middle; fill: #0f172a; }
.dns .ip { font-family: var(--slidev-font-mono, monospace); font-size: 19px; }
</style>
