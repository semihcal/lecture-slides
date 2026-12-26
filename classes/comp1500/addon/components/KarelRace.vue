<script setup lang="ts">
// Karel the Robot runs a steeplechase one instruction at a time and shows which
// instruction is being carried out inside which. `still` shows only the race and the path.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

defineProps<{ still?: boolean }>()
type Step = { x: number, y: number, d: number, at: string[], n: number }
// walls: avenue left of the hurdle -> height in blocks
const races = [{ walls: { 2: 2, 4: 1, 5: 1, 7: 3, 9: 1, 11: 2 }, end: 12 }, { walls: { 1: 1, 3: 4, 6: 2, 8: 1 }, end: 10 }] as { walls: Record<number, number>, end: number }[]
const dirs = ['east', 'north', 'west', 'south']
function run({ walls, end }: (typeof races)[0]) {
  const out: Step[] = []
  let x = 1, y = 1, d = 0, n = 0
  const wall = () => (walls[x] ?? 0) >= y
  const act = (name: string, at: string[]) => {
    if (name === 'move') { if (d === 0) x++; else if (d === 1) y++; else if (d === 3) y-- } else if (name === 'turnleft') d = (d + 1) % 4
    else if (name === 'turnright') d = (d + 3) % 4
    out.push({ x, y, d, at: [...at, name], n })
  }
  while (x !== end) {
    n++
    const a = ['advance-one-block']
    if (!wall()) { act('move', a); continue }
    const j = [...a, 'jump']
    act('turnleft', j)
    while (wall()) act('move', [...j, 'jump-up'])
    for (const o of ['turnright', 'move', 'turnright']) act(o, [...j, 'cross-over'])
    while (y > 1) act('move', [...j, 'fall-down'])
    act('turnleft', j)
  }
  n++; act('turnoff', [])
  return out
}
const s = useSyncedState('karel-race', { r: 0, k: 0 })
const race = computed(() => races[s.r])
const steps = computed(() => run(race.value))
const start: Step = { x: 1, y: 1, d: 0, at: [], n: 0 }
const now = computed(() => steps.value[s.k - 1] ?? start)
const px = (x: number) => 62 + 68 * (x - 1), py = (y: number) => 218 - 42 * (y - 1)
const path = (k: number) => [start, ...steps.value.slice(0, k)].map(p => `${px(p.x)},${py(p.y)}`).join(' ')
const over = computed(() => s.k === steps.value.length)
function block() {
  const n = steps.value[s.k].n
  let k = s.k
  while (k < steps.value.length && steps.value[k].n <= n) k++
  s.k = k
}
</script>

<template>
  <div class="ka" @keydown.stop>
    <div v-if="!still" class="ka-ctl"><button type="button" class="go" :disabled="over" @click="s.k++">Next step</button><button type="button" class="go" :disabled="over" @click="block">Next block</button><button type="button" :disabled="over" @click="s.k = steps.length">Run to the finish</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button><button v-for="i in 2" :key="i" type="button" :class="{ on: s.r === i - 1 }" :aria-pressed="s.r === i - 1" @click="s.r = i - 1; s.k = 0">Race {{ i }}</button></div>
    <svg viewBox="0 22 880 248" role="img" :aria-label="`A race track with ${Object.keys(race.walls).length} hurdles of different heights. Karel starts at avenue 1, street 1. A beeper marks the finish at avenue ${race.end}.`">
      <g v-for="y in 5" :key="`s${y}`"><path :d="`M40 ${py(y)} H860`" stroke="#cbd5e1" stroke-width="2" /><text x="16" :y="py(y) + 7" class="ka-n">{{ y }}</text></g>
      <g v-for="x in 12" :key="`a${x}`"><path :d="`M${px(x)} 30 V239`" stroke="#cbd5e1" stroke-width="2" /><text :x="px(x)" y="264" class="ka-n">{{ x }}</text></g>
      <path d="M36 239 H862 M36 239 V26" stroke="#0f172a" stroke-width="6" fill="none" />
      <path v-for="(h, a) in race.walls" :key="a" :d="`M${px(+a) + 34} 239 V${py(h) - 21}`" stroke="#0f172a" stroke-width="8" />
      <polyline :points="path(still ? steps.length : s.k)" fill="none" stroke="#c2410c" stroke-width="5" stroke-linejoin="round" />
      <circle :cx="px(race.end)" :cy="py(1)" r="15" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /><text :x="px(race.end)" :y="py(1) + 6" class="ka-n">B</text>
      <path d="M22 0 L-16 -17 L-7 0 L-16 17 Z" fill="#3730a3" stroke="#fff" stroke-width="2" :transform="`translate(${px(still ? 1 : now.x)} ${py(still ? 1 : now.y)}) rotate(${-90 * (still ? 0 : now.d)})`" />
    </svg>
    <template v-if="!still">
      <div class="ka-at"><b>Now:</b><span>race</span><template v-for="(a, i) in now.at" :key="i"><i>›</i><span :class="{ on: i === now.at.length - 1 }">{{ a }}</span></template></div>
      <p aria-live="polite">{{ over ? `Finished! Karel found the beeper after ${steps.length - 1} steps and turned off.` : `Step ${s.k}: Karel is at avenue ${now.x}, street ${now.y}, facing ${dirs[now.d]}.` }}</p>
    </template>
  </div>
</template>

<style scoped>
.ka { display: flex; flex-direction: column; gap: 10px; }
.ka-ctl { display: flex; gap: 9px; }
.ka-ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ka-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ka-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ka-ctl button:disabled { opacity: 0.45; cursor: default; }
.ka svg { display: block; width: 100%; }
.ka-n { font-size: 18px; font-weight: 700; text-anchor: middle; fill: #0f172a; }
.ka-at { display: flex; gap: 8px; align-items: center; height: 34px; font-size: 19px; }
.ka-at span { padding: 1px 12px; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; background: var(--c-accent-soft, #eef2ff); }
.ka-at .on { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; font-weight: 700; }
.ka-at i { font-style: normal; }
.ka p { margin: 0 !important; padding: 4px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
