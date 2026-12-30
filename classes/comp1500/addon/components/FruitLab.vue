<script setup lang="ts">
// The fruit model as a plot. mode "data": try a split by weight or bumpiness; "near": the 3 nearest neighbours; "line": move the boundary and count mistakes; "test": four new fruits.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type F = { w: number, b: number, o: boolean }
const props = defineProps<{ mode: 'data' | 'near' | 'line' | 'test' }>()
const D: F[] = [[130, 2], [150, 3], [160, 1], [170, 2], [180, 3], [190, 7], [200, 8], [215, 6], [230, 9], [245, 7]].map(([w, b], i) => ({ w, b, o: i > 4 }))
const NEW = [[205, 6], [155, 2], [185, 5]].map(([w, b]) => ({ w, b }))
const TEST: F[] = [[165, 2, 0], [220, 8, 1], [140, 3, 0], [210, 4, 1]].map(([w, b, o]) => ({ w, b, o: !!o }))
const s = useSyncedState(`fruit-${props.mode}`, { k: 0, n: 0, line: 8 })
const X = (w: number) => 56 + (w - 100) * 2.9, Y = (b: number) => 272 - b * 25.5
const near = computed(() => { const q = NEW[s.n]; return D.map((f, i) => ({ i, d: Math.hypot((f.w - q.w) / 160, (f.b - q.b) / 10) })).sort((a, b) => a.d - b.d).slice(0, 3).map(x => D[x.i]) })
const votes = computed(() => near.value.filter(f => f.o).length)
const name = (o: boolean) => o ? 'orange' : 'apple'
const bad = computed(() => D.filter(f => (f.b > s.line) !== f.o))
const cut = computed(() => props.mode === 'line' ? s.line : props.mode === 'test' ? 4.5 : props.mode === 'data' && s.k === 2 ? 4.5 : null)
const tests = computed(() => TEST.slice(0, s.k))
const right = computed(() => tests.value.filter(f => (f.b > 4.5) === f.o).length)
const say = computed(() => {
  if (props.mode === 'data') return ['Each fruit is one point. How can we split the two groups?', 'It works, but the gap is small: only 180 to 190 grams.', 'It works, and the gap is wide: 3 to 6. We choose bumpiness.'][s.k]
  if (props.mode === 'near') { const q = NEW[s.n]; return s.k ? `Nearest 3: ${votes.value} orange, ${3 - votes.value} apple. Prediction: ${name(votes.value > 1)}!` : `New fruit: ${q.w} g, bumpiness ${q.b}. What is it?` }
  if (props.mode === 'line') return bad.value.length ? `Line at ${s.line}: ${bad.value.length} ${bad.value.length === 1 ? 'mistake' : 'mistakes'}. Move the line!` : s.line === 4.5 ? 'Line at 4.5: no mistakes, and right in the middle. This is our model!' : `Line at ${s.line}: no mistakes! Can you put it in the middle of the gap?`
  if (!s.k) return 'Our model: above 4.5 is an orange. Is it right on new fruit?'
  const f = TEST[s.k - 1], p = f.b > 4.5
  return s.k === 4 ? 'This orange is very smooth, so the model is wrong. Accuracy: 3 of 4 = 75%.' : `${f.w} g, bumpiness ${f.b}: predicts ${name(p)}. Correct!`
})
const move = (d: number) => { s.line = Math.min(9.5, Math.max(0.5, s.line + d)) }
const learn = () => { s.line = bad.value.length ? s.line + (bad.value[0].o ? -0.5 : 0.5) : s.line + (s.line > 4.5 ? -0.5 : 0.5) }
</script>

<template>
  <div class="frl" @keydown.stop>
    <div class="frl-b">
      <svg viewBox="0 0 540 326" role="img" :aria-label="`Plot of weight and bumpiness. Apples are circles, low on the left. Oranges are triangles, high on the right. ${say}`" text-anchor="middle" fill="#0f172a">
        <rect x="56" y="6" width="470" height="266" fill="#fff" stroke="#94a3b8" stroke-width="2" />
        <text v-for="x in [100, 180, 260]" :key="x" :x="X(x)" y="293" style="font-size: 18px">{{ x }}</text><text v-for="y in [0, 5, 10]" :key="'y' + y" x="42" :y="Y(y) + 6" style="font-size: 18px; text-anchor: end">{{ y }}</text>
        <text x="291" y="318" style="font-size: 19px; font-weight: 700">Weight (grams)</text><text transform="translate(16 139) rotate(-90)" style="font-size: 19px; font-weight: 700">Bumpiness</text>
        <path v-if="mode === 'data' && s.k === 1" :d="`M${X(185)} 6 V272`" stroke="#0f172a" stroke-width="4" stroke-dasharray="10 7" />
        <template v-if="cut !== null"><path :d="`M56 ${Y(cut)} H526`" stroke="#0f172a" stroke-width="4" stroke-dasharray="10 7" /><text x="64" :y="Y(cut) - 8" style="font-size: 18px; font-weight: 700; text-anchor: start">{{ cut }}</text></template>
        <template v-if="mode === 'near' && s.k"><path v-for="(f, i) in near" :key="i" :d="`M${X(NEW[s.n].w)} ${Y(NEW[s.n].b)} L${X(f.w)} ${Y(f.b)}`" stroke="#0f172a" stroke-width="3" /></template>
        <g :opacity="mode === 'test' ? 0.3 : 1"><template v-for="(f, i) in D" :key="i"><circle v-if="!f.o" :cx="X(f.w)" :cy="Y(f.b)" r="10" fill="#3730a3" /><path v-else :d="`M${X(f.w)} ${Y(f.b) - 13} l13 23 h-26 Z`" fill="#c2410c" /><circle v-if="mode === 'line' && bad.includes(f)" :cx="X(f.w)" :cy="Y(f.b)" r="19" fill="none" stroke="#0f172a" stroke-width="3" /></template></g>
        <template v-if="mode === 'test'"><template v-for="(f, i) in tests" :key="'t' + i"><circle v-if="!f.o" :cx="X(f.w)" :cy="Y(f.b)" r="11" fill="#3730a3" /><path v-else :d="`M${X(f.w)} ${Y(f.b) - 14} l14 25 h-28 Z`" fill="#c2410c" /><circle v-if="i === s.k - 1" :cx="X(f.w)" :cy="Y(f.b)" r="21" fill="none" stroke="#0f172a" stroke-width="3" /></template></template>
        <g v-if="mode === 'near'" :transform="`translate(${X(NEW[s.n].w)} ${Y(NEW[s.n].b)})`"><path d="M0 -19 L19 0 L0 19 L-19 0 Z" fill="#fff" stroke="#0f172a" stroke-width="3" /><text y="7" style="font-size: 20px; font-weight: 700">?</text></g>
      </svg>
      <div class="frl-p">
        <div class="lg"><span><svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="10" fill="#3730a3" /></svg>Apple</span><span><svg viewBox="0 0 26 26"><path d="M13 1 l12 23 h-24 Z" fill="#c2410c" /></svg>Orange</span></div>
        <div v-if="mode === 'data'" class="ctl"><button type="button" :class="{ on: s.k === 1 }" :aria-pressed="s.k === 1" @click="s.k = 1">Split by weight</button><button type="button" :class="{ on: s.k === 2 }" :aria-pressed="s.k === 2" @click="s.k = 2">Split by bumpiness</button></div>
        <div v-else-if="mode === 'near'" class="ctl"><button v-for="i in 3" :key="i" type="button" :class="{ on: s.n === i - 1 }" :aria-pressed="s.n === i - 1" @click="s.n = i - 1; s.k = 0">Fruit {{ i }}</button><button type="button" class="go" :disabled="s.k > 0" @click="s.k = 1">Find the 3 nearest</button></div>
        <div v-else-if="mode === 'line'" class="ctl"><button type="button" class="go" :disabled="s.line >= 9.5" @click="move(0.5)">Line up</button><button type="button" class="go" :disabled="s.line <= 0.5" @click="move(-0.5)">Line down</button><button type="button" :disabled="s.line === 4.5" @click="learn">Computer: one step</button><button type="button" @click="s.line = 8">Start again</button></div>
        <template v-else><table><tbody><tr v-for="(f, i) in TEST" :key="i"><td>{{ f.w }} g, {{ f.b }}</td><td>{{ i < s.k ? ((f.b > 4.5) === f.o ? '✓ right' : '✗ wrong') : '?' }}</td></tr></tbody></table><div class="ctl"><button type="button" class="go" :disabled="s.k >= 4" @click="s.k++">Next fruit</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button></div></template>
      </div>
    </div>
    <p class="say" aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.frl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.frl { gap: 8px; } .frl-b { display: grid; grid-template-columns: 540px 1fr; gap: 24px; align-items: center; } .frl-b > svg { display: block; width: 540px; height: 326px; }
.frl-p { display: flex; flex-direction: column; gap: 14px; } .lg { display: flex; gap: 22px; font-size: 21px; font-weight: 700; } .lg span { display: flex; align-items: center; gap: 8px; } .lg svg { width: 26px; height: 26px; }
.frl table { margin: 0 !important; font-size: 20px; } .frl td { padding: 4px 10px !important; white-space: nowrap; }
</style>
