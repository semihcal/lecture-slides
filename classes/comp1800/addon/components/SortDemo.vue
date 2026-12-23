<script setup lang="ts">
// Sorting a list of (letter, frequency) tuples: sort() compares the tuples
// themselves (first item first), sort(key=second) sorts by what second()
// returns, and reverse=True flips the order. Results from Python 3.13 (week09-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Pair = [string, number]
const START: Pair[] = [['A', 0.08167], ['E', 0.12702], ['T', 0.09056], ['Z', 0.00074], ['O', 0.07507], ['N', 0.06749]]
const CALLS = [
  { code: 'things.sort()', by: 'first', rev: false, msg: 'Without key, Python compares the tuples themselves, first item first: alphabetical by letter.' },
  { code: 'things.sort(key=second)', by: 'second', rev: false, msg: 'With key=second, Python sorts by what second(pair) returns, the frequency: least common first.' },
  { code: 'things.sort(key=second, reverse=True)', by: 'second', rev: true, msg: 'reverse=True flips the order: most common first, which is what a frequency attack needs.' },
] as const

const s = useSyncedState('sortdemo', { call: -1 })
const list = computed<Pair[]>(() => {
  if (s.call < 0) return START
  const c = CALLS[s.call]
  const out = [...START]
  out.sort((a, b) => (c.by === 'first' ? a[0].localeCompare(b[0]) : a[1] - b[1]))
  if (c.rev) out.reverse()
  return out
})
const fmt = (p: Pair) => `('${p[0]}', ${p[1]})`
const message = computed(() => (s.call < 0 ? 'The list in its original order. Pick a call to sort it.' : CALLS[s.call].msg))
</script>

<template>
  <div class="sd2" @keydown.stop>
    <pre class="sd2-def"><code>def second(pair):
    return pair[1]</code></pre>
    <div class="sd2-btns" role="group" aria-label="Sort call">
      <button v-for="(c, i) in CALLS" :key="i" type="button" :class="{ on: s.call === i }" :aria-pressed="s.call === i" @click="s.call = i"><code>{{ c.code }}</code></button>
      <button type="button" class="sd2-reset" :disabled="s.call < 0" @click="s.call = -1">Original order</button>
    </div>
    <table class="sd2-t">
      <thead><tr><th>index</th><th>item in things</th><th><code>second(item)</code></th></tr></thead>
      <tbody>
        <tr v-for="(p, i) in list" :key="p[0]">
          <td>{{ i }}</td>
          <td><code :class="{ key: s.call === 0 }">{{ fmt(p) }}</code></td>
          <td><code :class="{ key: s.call > 0 }">{{ p[1] }}</code></td>
        </tr>
      </tbody>
    </table>
    <p class="sd2-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.sd2 { display: flex; flex-direction: column; gap: 8px; font-size: 18px; }
.sd2-def { margin: 0; font-size: 18px; line-height: 1.35; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; padding: 4px 12px; }
.sd2-btns { display: flex; gap: 6px; flex-wrap: wrap; }
.sd2-btns button { font-size: 18px; padding: 1px 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.sd2-btns button code { background: none; padding: 0; font-size: 18px; }
.sd2-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.sd2-reset:disabled { opacity: 0.45; cursor: default; }
.sd2-t { border-collapse: collapse; font-size: 18px; }
.sd2-t th { text-align: left; padding: 1px 16px 1px 0; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.sd2-t th code { background: none; padding: 0; color: inherit; }
.sd2-t td { padding: 0 16px 0 0; border-bottom: 1px solid #e2e8f0; }
.sd2-t td code { background: none; padding: 0 4px; font-size: 18px; border-radius: 4px; }
.sd2-t td code.key { background: #ffedd5; outline: 1px solid #c2410c; }
.sd2-msg { margin: 0; min-height: 2.8em; }
</style>
