<script setup lang="ts">
// Connect every network directly, or let all of them meet in one place.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const NS = [3, 5, 8, 12]
const s = useSyncedState('mesh-lab', { n: 5 })
const pt = computed(() => Array.from({ length: s.n }, (_, i) => { const a = i / s.n * 2 * Math.PI - Math.PI / 2; return [140 + 100 * Math.cos(a), 118 + 98 * Math.sin(a)] }))
const all = computed(() => pt.value.flatMap((a, i) => pt.value.slice(i + 1).map(b => `M${a.join(' ')} L${b.join(' ')}`)))
</script>

<template>
  <div class="msh" @keydown.stop>
    <div class="ctl"><span>Number of networks:</span><button v-for="n in NS" :key="n" type="button" :class="{ on: s.n === n }" :aria-pressed="s.n === n" @click="s.n = n">{{ n }}</button></div>
    <div class="msh-g">
      <figure><figcaption>Everybody to everybody</figcaption><svg viewBox="0 0 280 236" role="img" :aria-label="`${s.n} networks, all connected directly: ${all.length} lines.`"><path v-for="d in all" :key="d" :d="d" stroke="#3730a3" stroke-width="2.5" /><circle v-for="(p, i) in pt" :key="i" :cx="p[0]" :cy="p[1]" r="14" fill="#c7d2fe" stroke="#3730a3" stroke-width="4" /></svg><p><b class="a">{{ all.length }}</b> connections</p></figure>
      <figure><figcaption>Meet in the middle</figcaption><svg viewBox="0 0 280 236" role="img" :aria-label="`${s.n} networks connected to one meeting point: ${s.n} lines.`"><path v-for="(p, i) in pt" :key="i" :d="`M140 118 L${p.join(' ')}`" stroke="#c2410c" stroke-width="3" /><circle v-for="(p, i) in pt" :key="`c${i}`" :cx="p[0]" :cy="p[1]" r="14" fill="#c7d2fe" stroke="#3730a3" stroke-width="4" /><circle cx="140" cy="118" r="28" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /></svg><p><b class="b">{{ s.n }}</b> connections</p></figure>
    </div>
    <p class="say" aria-live="polite">{{ s.n }} × {{ s.n - 1 }} ÷ 2 = <b>{{ all.length }}</b>. For one million networks: almost <b>500 billion</b>!</p>
  </div>
</template>

<style scoped>
.msh { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.msh { gap: 10px; }
.msh-g { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.msh figure { margin: 0; padding: 8px 12px; border: 2px solid #cbd5e1; border-radius: 14px; background: #fff; text-align: center; }
.msh figcaption { font-size: 21px; font-weight: 700; }
.msh svg { display: block; width: 100%; height: 208px; }
.msh figure p { margin: 0 !important; font-size: 22px; line-height: 1.3; }
.msh .a { font-size: 27px; color: #3730a3; } .msh .b { font-size: 27px; color: #c2410c; }
</style>
