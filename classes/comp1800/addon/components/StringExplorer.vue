<script setup lang="ts">
// String indexing and slicing explorer. Pick a word; it is drawn as one box
// per character with its positive index above and negative index below.
// Index mode: pick i (including values past either end) and see word[i] or
// the IndexError Python gives. Slice mode: pick start and end (each can be
// left off) and see word[start:end] highlighted, with end - start = length.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const WORDS = ['dysfunctional', 'Harry Potter', 'wombat', 'bookkeeper']
const s = useSyncedState('stringexplorer', {
  w: 0, mode: 'index' as 'index' | 'slice', i: 4, start: 3, end: 6, noStart: false, noEnd: false,
})

const word = computed(() => WORDS[s.w])
const n = computed(() => word.value.length)
const chars = computed(() => [...word.value])

function pickWord(k: number) {
  s.w = k
  s.i = Math.min(s.i, n.value)
  s.start = Math.min(s.start, n.value)
  s.end = Math.min(s.end, n.value)
  if (s.start > s.end) s.start = s.end
}
function stepI(d: number) { s.i = Math.max(-n.value - 2, Math.min(n.value + 1, s.i + d)) }
function stepStart(d: number) { s.start = Math.max(0, Math.min(n.value, s.start + d)) }
function stepEnd(d: number) { s.end = Math.max(0, Math.min(n.value, s.end + d)) }

const idxOk = computed(() => s.i >= -n.value && s.i < n.value)
const idxPos = computed(() => (s.i < 0 ? s.i + n.value : s.i))
const a = computed(() => (s.noStart ? 0 : s.start))
const b = computed(() => (s.noEnd ? n.value : s.end))
const sliceVal = computed(() => word.value.slice(a.value, b.value))

function selected(k: number) {
  if (s.mode === 'index') return idxOk.value && k === idxPos.value
  return k >= a.value && k < b.value
}
const lit = (t: string) => `'${t}'`
const expr = computed(() => (s.mode === 'index'
  ? `word[${s.i}]`
  : `word[${s.noStart ? '' : s.start}:${s.noEnd ? '' : s.end}]`))
const result = computed(() => {
  if (s.mode === 'index') return idxOk.value ? lit(word.value[idxPos.value]) : 'IndexError: string index out of range'
  return lit(sliceVal.value)
})
const isErr = computed(() => s.mode === 'index' && !idxOk.value)
const show = (c: string) => (c === ' ' ? '␣' : c)

const message = computed(() => {
  const len = n.value
  if (s.mode === 'index') {
    if (!idxOk.value) return `${lit(word.value)} has ${len} characters, so the indexes go from 0 to ${len - 1} and from −1 to −${len}. Index ${s.i} is past the ${s.i < 0 ? 'beginning' : 'end'}, so Python stops with an error.`
    return s.i < 0
      ? `Index ${s.i} counts from the back: −1 is the last character, so ${s.i} is the same as ${len} − ${-s.i} = ${idxPos.value}.`
      : `Indexes start at 0, so index ${s.i} is character number ${s.i + 1} from the front. The last index is ${len} − 1 = ${len - 1}.`
  }
  const parts = []
  if (s.noStart) parts.push('start left off, so Python uses 0')
  if (s.noEnd) parts.push(`end left off, so Python uses the length, ${len}`)
  const joined = parts.join('; ')
  const pre = parts.length ? `${joined[0].toUpperCase()}${joined.slice(1)}. ` : ''
  return `${pre}The slice starts at ${a.value} and stops just before ${b.value}: ${b.value} − ${a.value} = ${Math.max(0, b.value - a.value)} character${b.value - a.value === 1 ? '' : 's'}.`
})
</script>

<template>
  <div class="se" @keydown.stop>
    <div class="se-row" role="group" aria-label="Word">
      <span class="se-lab">word =</span>
      <button v-for="(t, k) in WORDS" :key="t" type="button" class="se-pill" :class="{ on: s.w === k }" :aria-pressed="s.w === k" @click="pickWord(k)">'{{ t }}'</button>
    </div>

    <div class="se-boxes" aria-hidden="true">
      <div v-for="(c, k) in chars" :key="k" class="se-cell" :class="{ sel: selected(k) }">
        <span class="se-pos">{{ k }}</span>
        <span class="se-ch" :class="{ sp: c === ' ' }">{{ show(c) }}</span>
        <span class="se-neg">{{ k - n }}</span>
      </div>
    </div>

    <div class="se-row">
      <div class="se-mode" role="group" aria-label="Mode">
        <button type="button" class="se-pill" :class="{ on: s.mode === 'index' }" :aria-pressed="s.mode === 'index'" @click="s.mode = 'index'">Index</button>
        <button type="button" class="se-pill" :class="{ on: s.mode === 'slice' }" :aria-pressed="s.mode === 'slice'" @click="s.mode = 'slice'">Slice</button>
      </div>
      <template v-if="s.mode === 'index'">
        <span class="se-lab">i</span>
        <button type="button" class="se-step" aria-label="Decrease index" @click="stepI(-1)">−</button>
        <span class="se-val">{{ s.i }}</span>
        <button type="button" class="se-step" aria-label="Increase index" @click="stepI(1)">+</button>
      </template>
      <template v-else>
        <span class="se-lab">start</span>
        <button type="button" class="se-step" aria-label="Decrease start" :disabled="s.noStart" @click="stepStart(-1)">−</button>
        <span class="se-val" :class="{ off: s.noStart }">{{ s.noStart ? '·' : s.start }}</span>
        <button type="button" class="se-step" aria-label="Increase start" :disabled="s.noStart" @click="stepStart(1)">+</button>
        <button type="button" class="se-pill small" :aria-pressed="s.noStart" :class="{ on: s.noStart }" @click="s.noStart = !s.noStart">leave off</button>
        <span class="se-lab">end</span>
        <button type="button" class="se-step" aria-label="Decrease end" :disabled="s.noEnd" @click="stepEnd(-1)">−</button>
        <span class="se-val" :class="{ off: s.noEnd }">{{ s.noEnd ? '·' : s.end }}</span>
        <button type="button" class="se-step" aria-label="Increase end" :disabled="s.noEnd" @click="stepEnd(1)">+</button>
        <button type="button" class="se-pill small" :aria-pressed="s.noEnd" :class="{ on: s.noEnd }" @click="s.noEnd = !s.noEnd">leave off</button>
      </template>
    </div>

    <div class="se-res" :class="{ err: isErr }">
      <code>{{ expr }}</code><span class="se-arrow">→</span><code>{{ result }}</code>
    </div>
    <p class="se-msg" aria-live="polite">{{ expr }} gives {{ result }}. {{ message }}</p>
  </div>
</template>

<style scoped>
.se { display: flex; flex-direction: column; gap: 12px; }
.se-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.se-lab { font-family: var(--slidev-font-mono, monospace); font-size: 20px; color: var(--c-muted, #475569); }
.se-pill { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.se-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.se-pill.small { font-family: var(--slidev-font-sans); }
.se-mode { display: flex; gap: 6px; margin-right: 14px; }
.se-step { font-family: var(--slidev-font-mono, monospace); font-size: 20px; min-width: 40px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.se-step:disabled { opacity: 0.35; cursor: default; }
.se-val { font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; min-width: 40px; text-align: center; }
.se-val.off { color: var(--c-muted, #475569); }
.se-boxes { display: flex; gap: 4px; }
.se-cell { display: flex; flex-direction: column; align-items: center; width: 54px; }
.se-pos, .se-neg { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); line-height: 1.3; }
.se-pos { color: var(--c-accent, #3730a3); }
.se-ch { width: 54px; height: 54px; display: flex; align-items: center; justify-content: center; font-family: var(--slidev-font-mono, monospace); font-size: 28px; border: 2px solid #cbd5e1; border-radius: 8px; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); }
.se-ch.sp { color: var(--c-muted, #475569); }
.se-cell.sel .se-ch { background: var(--c-accent-2-soft, #fff7ed); border: 3px solid var(--c-accent-2, #c2410c); font-weight: 700; }
.se-res { display: flex; align-items: center; gap: 14px; font-size: 26px; padding: 4px 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: var(--c-paper, #fff); align-self: flex-start; }
.se-res code { font-family: var(--slidev-font-mono, monospace); background: none; padding: 0; }
.se-res.err code:last-child { color: var(--c-accent-2, #c2410c); }
.se-arrow { color: var(--c-muted, #475569); }
.se-msg { margin: 0; font-size: 20px; line-height: 1.35; min-height: 54px; }
</style>
