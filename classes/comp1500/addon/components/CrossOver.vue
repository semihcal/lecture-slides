<script setup lang="ts">
// A linear and a quadratic function: move n and see which one needs less work, before and after they cross.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const pairs = [{ a: 10, b: 0.25, name: '10n and 0.25n²', ns: [10, 20, 40, 60, 80, 100], max: 100, top: 2500 }, { a: 100, b: 1, name: '100n and n²', ns: [25, 50, 100, 150, 200, 250], max: 250, top: 62500 }]
const s = useSyncedState('cross-over', { p: 0, k: 0 })
const P = computed(() => pairs[s.p])
const n = computed(() => P.value.ns[s.k])
const lin = computed(() => P.value.a * n.value), quad = computed(() => P.value.b * n.value ** 2)
const px = (x: number) => 40 + (460 * x) / P.value.max, py = (y: number) => 270 - (250 * y) / P.value.top
const curve = computed(() => Array.from({ length: 101 }, (_, i) => (i * P.value.max) / 100).map(x => `${px(x)},${py(P.value.b * x * x)}`).join(' '))
const fmt = (x: number) => x.toLocaleString('en-US')
const fa = computed(() => `${P.value.a}n`), fb = computed(() => (P.value.b === 1 ? 'n²' : `${P.value.b}n²`))
const say = computed(() => (lin.value === quad.value ? `They cross at n = ${n.value}: the same work.` : lin.value > quad.value ? `For n = ${n.value}, the quadratic one needs less work.` : `For n = ${n.value}, the linear one wins, and it will always win from here.`))
</script>

<template>
  <div class="xo" @keydown.stop>
    <div class="xo-ctl"><button v-for="(q, i) in pairs" :key="q.name" type="button" :class="{ on: s.p === i }" :aria-pressed="s.p === i" @click="s.p = i; s.k = 0">{{ q.name }}</button><b>n =</b><button v-for="(x, i) in P.ns" :key="x" type="button" class="nn" :class="{ on: s.k === i }" :aria-pressed="s.k === i" @click="s.k = i">{{ x }}</button></div>
    <div class="xo-main">
      <svg viewBox="0 0 590 304" role="img" :aria-label="`A straight line, ${fa}, and a curve, ${fb}. The curve starts lower, crosses the line at n = ${P.a / P.b}, and is higher after that.`">
        <path d="M40 14 V270 H520" fill="none" stroke="#0f172a" stroke-width="3" /><text x="536" y="277">n</text><text x="48" y="22">work</text>
        <polyline :points="`${px(0)},${py(0)} ${px(P.max)},${py(P.a * P.max)}`" fill="none" stroke="#3730a3" stroke-width="5" /><polyline :points="curve" fill="none" stroke="#c2410c" stroke-width="5" />
        <text x="514" :y="py(P.a * P.max) + 6" fill="#3730a3">{{ fa }}</text><text x="514" :y="py(P.b * P.max ** 2) + 8" fill="#c2410c">{{ fb }}</text>
        <path :d="`M${px(n)} 270 V${py(Math.max(lin, quad))}`" stroke="#0f172a" stroke-width="2" stroke-dasharray="6 5" /><circle :cx="px(n)" :cy="py(lin)" r="8" fill="#3730a3" /><circle :cx="px(n)" :cy="py(quad)" r="8" fill="#c2410c" /><text :x="px(n)" y="295" text-anchor="middle">{{ n }}</text>
      </svg>
      <div class="xo-v" aria-live="polite"><div><b>Linear: {{ fa }}</b><span>{{ fmt(lin) }}</span></div><div class="q"><b>Quadratic: {{ fb }}</b><span>{{ fmt(quad) }}</span></div></div>
    </div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.xo { display: flex; flex-direction: column; gap: 12px; }
.xo-ctl { display: flex; gap: 8px; align-items: center; font-size: 21px; }
.xo-ctl b { margin-left: 14px; }
.xo button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 15px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.xo .nn { padding: 3px 11px; }
.xo .on { background: var(--c-accent, #3730a3); color: #fff; }
.xo-main { display: grid; grid-template-columns: 1.9fr 1fr; gap: 20px; align-items: center; }
.xo svg { display: block; width: 100%; }
.xo text { font-size: 21px; font-weight: 700; }
.xo-v { display: flex; flex-direction: column; gap: 14px; }
.xo-v div { display: flex; flex-direction: column; padding: 10px 16px; font-size: 20px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.xo-v .q { border-color: var(--c-accent-2, #c2410c); }
.xo-v span { font-size: 32px; font-weight: 700; }
.xo p { margin: 0 !important; padding: 6px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
