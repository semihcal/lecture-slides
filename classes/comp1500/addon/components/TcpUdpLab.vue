<script setup lang="ts">
// The same three-piece message with TCP and with UDP; piece 2 gets lost.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const W = ['SEE', 'YOU', 'AT 6']
// arrow: r = to the right, l = to the left, x = lost on the way
const M = [
  { t: 'TCP', f: [
    { d: '', x: '', got: [], say: 'Maya’s message has three pieces. TCP will take care of each one.' },
    { d: 'b', x: 'Ready? – Ready!', got: [], say: 'First, both sides set up a connection.' },
    { d: 'r', x: '1: SEE', got: [0], say: 'Piece 1 arrives. Leo’s side confirms it.' },
    { d: 'x', x: '2: YOU', got: [0], say: 'Piece 2 gets lost on the way!' },
    { d: 'r', x: '3: AT 6', got: [0, 2], say: 'Piece 3 arrives. TCP notices that number 2 is missing and holds piece 3 back.' },
    { d: 'l', x: 'I still need 2', got: [0, 2], say: 'Leo’s side tells Maya’s side what is missing.' },
    { d: 'r', x: '2: YOU (again)', got: [0, 1, 2], say: 'Piece 2 is sent again. Now the app gets the complete message, in order.' }] },
  { t: 'UDP', f: [
    { d: '', x: '', got: [], say: 'The same message with UDP. There is no connection: it just starts.' },
    { d: 'r', x: 'SEE', got: [0], say: 'Piece 1 arrives. Nobody confirms it.' },
    { d: 'x', x: 'YOU', got: [0], say: 'Piece 2 gets lost. UDP does not notice.' },
    { d: 'r', x: 'AT 6', got: [0, 2], say: 'Done already! Fast and simple, but one piece is missing.' }] },
] as { t: string, f: { d: string, x: string, got: number[], say: string }[] }[]
const s = useSyncedState('tcp-udp', { m: 0, k: 0 })
const F = computed(() => M[s.m].f)
const c = computed(() => F.value[s.k])
</script>

<template>
  <div class="tul" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.t" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.k = 0">{{ m.t }}</button><button type="button" class="go" :disabled="s.k >= F.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <svg viewBox="0 0 868 216" role="img" :aria-label="`${M[s.m].t}. On the way: ${c.x || 'nothing'}. Leo has: ${c.got.map(i => W[i]).join(' ') || 'nothing'}.`">
      <defs><marker id="tula" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#c2410c" /></marker></defs>
      <rect x="4" y="10" width="190" height="196" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" /><text x="99" y="42" class="h">Maya sends</text>
      <rect x="674" y="10" width="190" height="196" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="4" /><text x="769" y="42" class="h">Leo has</text>
      <g v-for="(x, i) in W" :key="x"><rect x="40" :y="58 + i * 47" width="118" height="39" rx="8" fill="#fff" stroke="#3730a3" stroke-width="2" /><text x="99" :y="85 + i * 47">{{ x }}</text><rect x="710" :y="58 + i * 47" width="118" height="39" rx="8" :fill="c.got.includes(i) ? '#fed7aa' : '#fff'" stroke="#c2410c" stroke-width="2" :stroke-dasharray="c.got.includes(i) ? '0' : '6 5'" /><text x="769" :y="85 + i * 47">{{ c.got.includes(i) ? x : '?' }}</text></g>
      <g v-if="c.d"><path v-if="c.d === 'x'" d="M204 120 H470" stroke="#c2410c" stroke-width="6" stroke-dasharray="12 8" /><path v-else d="M204 120 H664" stroke="#c2410c" stroke-width="6" :marker-end="c.d !== 'l' ? 'url(#tula)' : undefined" :marker-start="c.d !== 'r' ? 'url(#tula)' : undefined" /><text v-if="c.d === 'x'" x="496" y="131" class="x">✗ lost</text><text y="96" class="h" :x="c.d === 'x' ? 340 : 434">{{ c.x }}</text></g>
    </svg>
    <p class="say" aria-live="polite">{{ c.say }}</p>
  </div>
</template>

<style scoped>
.tul { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.tul svg { display: block; width: 100%; height: 216px; }
.tul text { font-size: 21px; font-weight: 600; text-anchor: middle; fill: #0f172a; } .tul .h { font-size: 23px; font-weight: 700; } .tul .x { font-size: 25px; font-weight: 700; text-anchor: start; fill: #c2410c; }
</style>
