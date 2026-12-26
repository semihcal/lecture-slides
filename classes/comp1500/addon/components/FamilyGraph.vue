<script setup lang="ts">
// A family of functions, c·n (power 1) or c·n² (power 2), for c = 1/2, 1 and 2.
// Choose c and see that doubling n always has the same effect.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ power: 1 | 2 }>()
const cs = [0.5, 1, 2], names = ['½', '1', '2'], unit = props.power === 1 ? 'n' : 'n²'
const top = props.power === 1 ? 10 : 36, ticks = props.power === 1 ? [2, 4, 6, 8, 10] : [8, 16, 24, 32]
const s = useSyncedState(`family-${props.power}`, { c: 1 })
const f = (c: number, n: number) => c * n ** props.power
const px = (n: number) => 56 + 72 * n, py = (y: number) => 300 - (270 * y) / top
function curve(c: number) {
  const out: string[] = []
  for (let n = 0; n <= 4.601; n += 0.05) { const y = f(c, n); if (y > top) break; out.push(`${px(n).toFixed(1)},${py(y).toFixed(1)}`) }
  return out
}
const curves = cs.map(curve)
const label = (i: number) => { const [x, y] = curves[i].at(-1)!.split(',').map(Number); return { x: x + 6, y: y + (y < 45 ? 4 : 7) } }
const rows = computed(() => [1, 2, 4].map(n => ({ n, w: f(cs[s.c], n) })))
const fn = (i: number) => (i === 1 ? unit : `${names[i]}${unit}`)
</script>

<template>
  <div class="fg" @keydown.stop>
    <svg viewBox="0 0 470 336" role="img" :aria-label="power === 1 ? 'Three straight lines through zero: one half n, n and 2 n.' : 'Three curves that bend upward: one half n squared, n squared and 2 n squared.'">
      <path d="M56 14 V300 H440" fill="none" stroke="#0f172a" stroke-width="3" />
      <g v-for="y in ticks" :key="y"><path :d="`M50 ${py(y)} H56`" stroke="#0f172a" stroke-width="3" /><text x="44" :y="py(y) + 6" text-anchor="end">{{ y }}</text></g>
      <g v-for="n in 5" :key="n"><path :d="`M${px(n)} 300 V306`" stroke="#0f172a" stroke-width="3" /><text :x="px(n)" y="327" text-anchor="middle">{{ n }}</text></g>
      <text x="452" y="306" text-anchor="middle">n</text><text x="64" y="20">work</text>
      <polyline v-for="(c, i) in cs" :key="c" :points="curves[i].join(' ')" fill="none" :stroke="s.c === i ? '#c2410c' : '#94a3b8'" :stroke-width="s.c === i ? 6 : 3" />
      <text v-for="(c, i) in cs" :key="`t${c}`" :x="label(i).x" :y="label(i).y" :fill="s.c === i ? '#c2410c' : '#475569'">{{ fn(i) }}</text>
      <circle v-for="r in rows" :key="r.n" :cx="px(r.n)" :cy="py(r.w)" r="7" fill="#c2410c" />
    </svg>
    <div class="fg-r">
      <div class="fg-ctl"><b>work =</b><button v-for="(c, i) in cs" :key="c" type="button" :class="{ on: s.c === i }" :aria-pressed="s.c === i" @click="s.c = i">{{ fn(i) }}</button></div>
      <div class="fg-t" aria-live="polite"><div><b>n</b><b>work</b></div><template v-for="(r, i) in rows" :key="r.n"><p v-if="i">n × 2 <b>→ work × {{ 2 ** power }}</b></p><div><span>{{ r.n }}</span><span>{{ r.w }}</span></div></template></div>
    </div>
  </div>
</template>

<style scoped>
.fg { display: grid; grid-template-columns: 1.15fr 1fr; gap: 26px; align-items: center; }
.fg svg { display: block; width: 100%; }
.fg text { font-size: 19px; font-weight: 700; }
.fg-ctl { display: flex; gap: 10px; align-items: center; margin-bottom: 14px; font-size: 22px; }
.fg button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 15px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.fg .on { background: var(--c-accent, #3730a3); color: #fff; }
.fg-t div { display: grid; grid-template-columns: 1fr 1fr; padding: 5px 0; font-size: 24px; text-align: center; border: 2px solid var(--c-accent, #3730a3); border-radius: 9px; background: #fff; }
.fg-t div:first-child { margin-bottom: 8px; border-color: transparent; background: var(--c-accent-soft, #eef2ff); }
.fg-t p { margin: 4px 0 !important; font-size: 20px; text-align: center; color: var(--c-accent-2, #c2410c); }
</style>
