<script setup lang="ts">
// A real 2-3-2 neural network that learns the ten fruits. Each click trains it a little more; line width shows the strength.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const D = [[130, 2], [150, 3], [160, 1], [170, 2], [180, 3], [190, 7], [200, 8], [215, 6], [230, 9], [245, 7]].map(([w, b], i) => ({ x: [(w - 185) / 60, (b - 4.5) / 4], y: i > 4 ? 1 : 0 }))
const N = 6
const s = useSyncedState('neuron-lab', { k: 0 })
function run(x: number[], a: number[][], c: number[][]) {
  const h = [0, 1, 2].map(j => Math.tanh(a[0][j] * x[0] + a[1][j] * x[1]))
  const z = [0, 1].map(o => h.reduce((t, v, j) => t + v * c[j][o], 0))
  const e = z.map(Math.exp)
  return { h, p: e.map(v => v / (e[0] + e[1])) }
}
// Plain gradient descent from the same starting strengths every time.
const net = computed(() => {
  const a = [[-0.4, 0.7, -0.5], [0.6, -0.7, 0.7]], c = [[0.7, 0.2], [-0.8, 0.6], [0.3, -0.4]]
  for (let e = 0; e < s.k * 3; e++) for (const d of D) {
    const { h, p } = run(d.x, a, c), g = p.map((v, o) => v - (o === d.y ? 1 : 0))
    const gh = [0, 1, 2].map(j => (g[0] * c[j][0] + g[1] * c[j][1]) * (1 - h[j] * h[j]))
    for (let j = 0; j < 3; j++) { for (let o = 0; o < 2; o++) c[j][o] -= 0.02 * g[o] * h[j]; for (let i = 0; i < 2; i++) a[i][j] -= 0.02 * gh[j] * d.x[i] }
  }
  return { a, c, ok: D.filter(d => (run(d.x, a, c).p[1] > 0.5 ? 1 : 0) === d.y).length, p: run([(205 - 185) / 60, (6 - 4.5) / 4], a, c).p }
})
const IY = [84, 196], HY = [44, 140, 236]
const wd = (v: number) => Math.max(1, Math.min(13, Math.abs(v) * 6))
const pc = (v: number) => `${Math.round(v * 100)}%`
const say = computed(() => `${s.k ? `After ${s.k} ${s.k === 1 ? 'round' : 'rounds'}` : 'Before training'}: ${net.value.ok} of 10 training fruits are right.${s.k === N ? ' Well trained!' : ''}`)
</script>

<template>
  <div class="nrl" @keydown.stop>
    <svg viewBox="0 0 868 282" role="img" :aria-label="`Neural network with 2 inputs, 3 hidden neurons and 2 outputs. For the new fruit, apple ${pc(net.p[0])}, orange ${pc(net.p[1])}.`" text-anchor="middle" fill="#0f172a">
      <template v-for="(y, i) in IY" :key="'i' + i"><path v-for="(h, j) in HY" :key="j" :d="`M220 ${y} L434 ${h}`" :stroke="net.a[i][j] > 0 ? '#3730a3' : '#c2410c'" :stroke-width="wd(net.a[i][j])" :stroke-dasharray="net.a[i][j] > 0 ? 'none' : '12 7'" /></template>
      <template v-for="(h, j) in HY" :key="'h' + j"><path v-for="(y, o) in IY" :key="o" :d="`M434 ${h} L640 ${y}`" :stroke="net.c[j][o] > 0 ? '#3730a3' : '#c2410c'" :stroke-width="wd(net.c[j][o])" :stroke-dasharray="net.c[j][o] > 0 ? 'none' : '12 7'" /></template>
      <g stroke="#0f172a" stroke-width="3"><circle v-for="y in IY" :key="'a' + y" cx="220" :cy="y" r="24" fill="#fff" /><circle v-for="y in HY" :key="'b' + y" cx="434" :cy="y" r="24" fill="#e0e7ff" /><circle v-for="y in IY" :key="'c' + y" cx="640" :cy="y" r="24" fill="#fed7aa" /></g>
      <g style="font-size: 21px; font-weight: 700"><text x="184" y="80" style="text-anchor: end">Weight</text><text x="184" y="192" style="text-anchor: end">Bumpiness</text><text x="678" y="80" style="text-anchor: start">Apple {{ pc(net.p[0]) }}</text><text x="678" y="192" style="text-anchor: start">Orange {{ pc(net.p[1]) }}</text></g>
      <g style="font-size: 19px"><text x="184" y="104" style="text-anchor: end">205 g</text><text x="184" y="216" style="text-anchor: end">6</text><text x="220" y="276">Input</text><text x="434" y="280">Hidden</text><text x="640" y="276">Output</text></g>
    </svg>
    <div class="ctl"><button type="button" class="go" :disabled="s.k >= N" @click="s.k++">Train one round</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button><span class="k">Thick line = strong. Dashed = counts against.</span></div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.nrl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.nrl { gap: 10px; } .nrl svg { display: block; width: 100%; height: 282px; } .nrl .k { font-size: 19px; }
</style>
