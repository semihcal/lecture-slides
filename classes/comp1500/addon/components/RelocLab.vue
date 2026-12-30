<script setup lang="ts">
// Virtual to physical address with the relocation register.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const P = [['A', 100], ['B', 400]] as [string, number][]
const V = [0, 5, 42]
const s = useSyncedState('reloc-lab', { p: 0, v: 0 })
const st = computed(() => P[s.p][1])
</script>

<template>
  <div class="rel" @keydown.stop>
    <div class="ctl"><span>Running:</span><button v-for="(p, i) in P" :key="p[0]" type="button" :class="{ on: s.p === i }" :aria-pressed="s.p === i" @click="s.p = i">Process {{ p[0] }}</button><span class="gap">It asks for address:</span><button v-for="(v, i) in V" :key="v" type="button" :class="{ on: s.v === i }" :aria-pressed="s.v === i" @click="s.v = i">{{ v }}</button></div>
    <div class="rel-e"><div><small>Relocation register</small><b>{{ st }}</b></div><i>+</i><div><small>Virtual address</small><b>{{ V[s.v] }}</b></div><i>=</i><div class="hot"><small>Physical address</small><b>{{ st + V[s.v] }}</b></div></div>
    <svg viewBox="0 0 868 104" role="img" :aria-label="`Memory from 0 to 600. Process A starts at 100, process B at 400. The arrow points to ${st + V[s.v]}.`">
      <rect x="4" y="34" width="860" height="42" fill="#fff" stroke="#0f172a" stroke-width="2" />
      <rect x="147" y="34" width="215" height="42" :fill="s.p === 0 ? '#c7d2fe' : '#eef2ff'" stroke="#3730a3" stroke-width="3" /><text x="254" y="63" text-anchor="middle">Process A</text>
      <rect x="577" y="34" width="215" height="42" :fill="s.p === 1 ? '#c7d2fe' : '#eef2ff'" stroke="#3730a3" stroke-width="3" /><text x="684" y="63" text-anchor="middle">Process B</text>
      <text x="4" y="98">0</text><text x="147" y="98" text-anchor="middle">100</text><text x="577" y="98" text-anchor="middle">400</text>
      <path :d="`M${4 + (st + V[s.v]) * 1.4333} 32 l-11 -24 h22 z`" fill="#c2410c" />
    </svg>
    <p class="say" aria-live="polite">Process {{ P[s.p][0] }} says “address {{ V[s.v] }}”. The hardware goes to <b>{{ st + V[s.v] }}</b>.</p>
  </div>
</template>

<style scoped>
.rel { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ctl span { font-size: 20px; } .ctl .gap { margin-left: 22px; }
.rel-e { display: flex; justify-content: center; align-items: center; gap: 18px; }
.rel-e div { width: 230px; padding: 10px; text-align: center; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.rel-e .hot { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.rel-e small { display: block; font-size: 19px; }
.rel-e b { font-family: var(--slidev-font-mono, monospace); font-size: 36px; line-height: 1.2; }
.rel-e i { font-style: normal; font-size: 34px; font-weight: 700; }
.rel svg { display: block; width: 100%; }
.rel text { font-size: 20px; font-weight: 600; fill: #0f172a; }
</style>
