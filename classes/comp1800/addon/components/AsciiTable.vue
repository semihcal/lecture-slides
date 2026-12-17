<script setup lang="ts">
// The printable ASCII characters (32-126) as a 16-column grid, each with its
// number. Click a character to see ord() and chr() for it (and its position
// in the alphabet for a letter). The range buttons shade the digits, the
// upper-case letters or the lower-case letters to show they are contiguous.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type Range = '' | 'digit' | 'upper' | 'lower'
const RANGES: { id: Exclude<Range, ''>, label: string, lo: number, hi: number }[] = [
  { id: 'digit', label: 'digits 48–57', lo: 48, hi: 57 },
  { id: 'upper', label: 'A–Z 65–90', lo: 65, hi: 90 },
  { id: 'lower', label: 'a–z 97–122', lo: 97, hi: 122 },
]
const CODES = Array.from({ length: 96 }, (_, i) => 32 + i) // 32..127

const s = useSyncedState('asciitable', { code: 97, range: '' as Range })

const inRange = (n: number) => {
  const r = RANGES.find(x => x.id === s.range)
  return !!r && n >= r.lo && n <= r.hi
}
const show = (n: number) => (n === 32 ? '␣' : n === 127 ? '' : String.fromCharCode(n))
const ch = computed(() => String.fromCharCode(s.code))
const pyLit = (c: string) => (c === "'" ? `"'"` : c === '\\' ? `'\\\\'` : `'${c}'`)

const offset = computed(() => {
  if (s.code >= 97 && s.code <= 122) return `ord(${pyLit(ch.value)}) - ord('a') + 1 → ${s.code - 97 + 1}`
  if (s.code >= 65 && s.code <= 90) return `ord(${pyLit(ch.value)}) - ord('A') + 1 → ${s.code - 65 + 1}`
  if (s.code >= 48 && s.code <= 57) return `ord(${pyLit(ch.value)}) - ord('0') → ${s.code - 48}`
  return ''
})
const message = computed(() => {
  const name = s.code === 32 ? 'the space character' : `the character ${pyLit(ch.value)}`
  let m = `${name[0].toUpperCase()}${name.slice(1)} is number ${s.code}.`
  if (s.code >= 97 && s.code <= 122) m += ` Letter ${s.code - 96}; upper case is 32 lower, at ${s.code - 32}.`
  else if (s.code >= 65 && s.code <= 90) m += ` Letter ${s.code - 64}; lower case is 32 higher, at ${s.code + 32}.`
  else if (s.code >= 48 && s.code <= 57) m += ` The digit characters are not the numbers 0–9: '0' is 48.`
  return m
})
</script>

<template>
  <div class="at" @keydown.stop>
    <div class="at-grid" role="group" aria-label="ASCII characters 32 to 126">
      <button
        v-for="n in CODES" :key="n" type="button" class="at-cell"
        :class="{ sel: s.code === n, rng: inRange(n), del: n === 127 }" :disabled="n === 127"
        :aria-pressed="s.code === n" :aria-label="n === 127 ? 'not printable' : `${n === 32 ? 'space' : show(n)}, ${n}`"
        @click="s.code = n"
      >
        <span class="at-ch">{{ show(n) }}</span><span class="at-n">{{ n === 127 ? '' : n }}</span>
      </button>
    </div>

    <div class="at-bottom">
      <div class="at-info">
        <div><code>ord({{ pyLit(ch) }})</code> → <code>{{ s.code }}</code></div>
        <div><code>chr({{ s.code }})</code> → <code>{{ pyLit(ch) }}</code></div>
        <div v-if="offset"><code>{{ offset }}</code></div>
      </div>
      <div class="at-ranges" role="group" aria-label="Shade a range">
        <span class="at-lab">Shade</span>
        <button v-for="r in RANGES" :key="r.id" type="button" class="at-pill" :class="{ on: s.range === r.id }" :aria-pressed="s.range === r.id" @click="s.range = s.range === r.id ? '' : r.id">{{ r.label }}</button>
      </div>
    </div>
    <p class="at-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.at { display: flex; flex-direction: column; gap: 8px; }
.at-grid { display: grid; grid-template-columns: repeat(16, 1fr); gap: 3px; }
.at-cell { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 40px; padding: 0; border: 1px solid #cbd5e1; border-radius: 6px; background: var(--c-paper, #fff); cursor: pointer; font: inherit; line-height: 1.05; }
.at-cell.rng { background: var(--c-accent-soft, #eef2ff); border-color: var(--c-accent, #3730a3); }
.at-cell.sel { outline: 3px solid var(--c-accent-2, #c2410c); outline-offset: 1px; background: var(--c-accent-2-soft, #fff7ed); }
.at-cell.del { visibility: hidden; }
.at-ch { font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; color: var(--c-ink, #0f172a); }
.at-n { font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1; color: var(--c-muted, #475569); }
.at-bottom { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
.at-info { font-size: 20px; line-height: 1.4; }
.at-info code { font-family: var(--slidev-font-mono, monospace); background: none; padding: 0; }
.at-ranges { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: flex-end; max-width: 420px; }
.at-lab { font-size: 18px; color: var(--c-muted, #475569); }
.at-pill { font-size: 18px; padding: 0 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; font-family: inherit; }
.at-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.at-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 26px; }
</style>
