<script setup lang="ts">
// Build a list comprehension from parts and see the same list built with an
// append() loop beside it. Choose the iterable (range(10) or the planets list),
// an expression and an optional condition; both programs and the resulting
// list (as Python prints it) update together.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type V = number | string
type Opt = { code: string, f: (x: any) => V | boolean }
const PLANETS = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']
const SOURCES: Record<string, { code: string, v: string, items: V[], exprs: Opt[], conds: Opt[] }> = {
  range: {
    code: 'range(10)', v: 'i', items: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    exprs: [
      { code: 'i**2', f: (i: number) => i ** 2 },
      { code: 'i', f: (i: number) => i },
      { code: 'i * 10', f: (i: number) => i * 10 },
      { code: '2 * i + 1', f: (i: number) => 2 * i + 1 },
    ],
    conds: [
      { code: 'i % 2 == 1', f: (i: number) => i % 2 === 1 },
      { code: 'i > 5', f: (i: number) => i > 5 },
      { code: 'i % 3 == 0', f: (i: number) => i % 3 === 0 },
    ],
  },
  planets: {
    code: 'planets', v: 'p', items: PLANETS,
    exprs: [
      { code: 'p', f: (p: string) => p },
      { code: 'len(p)', f: (p: string) => p.length },
      { code: 'p[-1]', f: (p: string) => p[p.length - 1] },
      { code: 'p[0]', f: (p: string) => p[0] },
    ],
    conds: [
      { code: 'len(p) < 6', f: (p: string) => p.length < 6 },
      { code: "'u' in p", f: (p: string) => p.includes('u') },
      { code: "p[0] == 'M'", f: (p: string) => p[0] === 'M' },
    ],
  },
}

const s = useSyncedState('compbuilder', { src: 'range', expr: 0, cond: -1 })
const src = computed(() => SOURCES[s.src])
const expr = computed(() => src.value.exprs[s.expr])
const cond = computed(() => (s.cond >= 0 ? src.value.conds[s.cond] : null))
function setSrc(k: string) { s.src = k; s.expr = 0; s.cond = -1 }

const repr = (x: V) => (typeof x === 'string' ? `'${x}'` : String(x))
const result = computed(() => src.value.items.filter(x => !cond.value || cond.value.f(x)).map(x => expr.value.f(x) as V))
const resultText = computed(() => `[${result.value.map(repr).join(', ')}]`)
const comp = computed(() => `values = [${expr.value.code} for ${src.value.v} in ${src.value.code}${cond.value ? ` if ${cond.value.code}` : ''}]`)
const loop = computed(() => {
  const L = ['values = []', `for ${src.value.v} in ${src.value.code}:`]
  if (cond.value) L.push(`    if ${cond.value.code}:`, `        values.append(${expr.value.code})`)
  else L.push(`    values.append(${expr.value.code})`)
  return L
})
const message = computed(() => {
  const kept = src.value.items.filter(x => !cond.value || cond.value.f(x)).length
  const total = src.value.items.length
  return cond.value
    ? `${kept} of the ${total} items pass the condition ${cond.value.code}, so the list has ${kept} value${kept === 1 ? '' : 's'}, each ${expr.value.code} for one of them.`
    : `With no condition, every one of the ${total} items is used, so the list has ${total} values.`
})
</script>

<template>
  <div class="cb" @keydown.stop>
    <div v-if="s.src === 'planets'" class="cb-planets"><code>planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']</code></div>
    <div class="cb-row">
      <span class="cb-lab">iterable</span>
      <button v-for="(v, k) in SOURCES" :key="k" type="button" class="cb-pill" :class="{ on: s.src === k }" :aria-pressed="s.src === k" @click="setSrc(k as string)">{{ v.code }}</button>
    </div>
    <div class="cb-row">
      <span class="cb-lab">expression</span>
      <button v-for="(e, i) in src.exprs" :key="e.code" type="button" class="cb-pill" :class="{ on: s.expr === i }" :aria-pressed="s.expr === i" @click="s.expr = i">{{ e.code }}</button>
    </div>
    <div class="cb-row">
      <span class="cb-lab">if</span>
      <button type="button" class="cb-pill" :class="{ on: s.cond === -1 }" :aria-pressed="s.cond === -1" @click="s.cond = -1">(none)</button>
      <button v-for="(c, i) in src.conds" :key="c.code" type="button" class="cb-pill" :class="{ on: s.cond === i }" :aria-pressed="s.cond === i" @click="s.cond = i">{{ c.code }}</button>
    </div>

    <div class="cb-cols">
      <div class="cb-box">
        <div class="cb-h">append() loop</div>
        <pre>{{ loop.join('\n') }}</pre>
      </div>
      <div class="cb-box comp">
        <div class="cb-h">List comprehension</div>
        <pre>{{ comp }}</pre>
      </div>
    </div>
    <div class="cb-res"><span class="cb-lab">values is</span> <code>{{ resultText }}</code></div>
    <p class="cb-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.cb { display: flex; flex-direction: column; gap: 8px; }
.cb-planets { font-size: 18px; }
.cb-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.cb-lab { font-size: 18px; color: var(--c-muted, #475569); min-width: 96px; }
.cb-pill { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.cb-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.cb-cols { display: grid; grid-template-columns: 1fr 1.25fr; gap: 14px; margin-top: 4px; }
.cb-box { border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); overflow: hidden; }
.cb-box.comp { border-color: var(--c-accent-2, #c2410c); }
.cb-h { font-size: 18px; font-weight: 700; padding: 2px 10px; background: #f1f5f9; color: var(--c-muted, #475569); }
.cb-box.comp .cb-h { background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); }
.cb-box pre { margin: 0; padding: 6px 10px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; line-height: 1.4; white-space: pre-wrap; }
.cb-res { font-size: 20px; }
.cb-res code { font-weight: 700; }
.cb-msg { margin: 0; font-size: 19px; line-height: 1.35; }
</style>
