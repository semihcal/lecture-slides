<script setup lang="ts">
// Syntax table explorer: click a symbol from the lecture's table to test its
// example pattern on a few strings. Every match is highlighted, as
// re.findall() would find it; results checked against Python 3.13 (week10-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const ROWS = [
  { sym: '[]', pat: '[m-z]', tests: ['r', 'cat', 'HELLO'], msg: 'A set matches one character from the set: here one lower-case letter from m to z. Capital letters are different characters, so HELLO has no match.' },
  { sym: '\\', pat: '\\d', tests: ['room 101', 'no digits'], msg: 'A backslash starts a special sequence: \\d matches one digit, so room 101 has three separate matches.' },
  { sym: '.', pat: 'cr.p', tests: ['crap', 'crip', 'cr8p', 'crp', 'scrape'], msg: 'The dot matches exactly one character of any kind. crp has nothing between r and p, so it does not match; scrape contains crap.' },
  { sym: '^', pat: '^the', tests: ['the dog', 'bathe the cat', 'then'], msg: '^ means the match must be at the start. bathe the cat has the in the middle only; then starts with the, so it matches.' },
  { sym: '$', pat: 'dog$', tests: ['hot dog', 'dogs', 'dog days'], msg: '$ means the match must be at the end. Only hot dog ends with dog.' },
  { sym: '*', pat: 'hi*', tests: ['h', 'hi', 'hiii', 'ohio'], msg: '* repeats the character before it zero or more times, so a lone h already matches. It applies to the i only, not to hi.' },
  { sym: '+', pat: 'hi+', tests: ['h', 'hi', 'hiii'], msg: '+ repeats the character before it one or more times, so h alone does not match.' },
  { sym: '?', pat: 'team?', tests: ['tea', 'team', 'teams'], msg: '? makes the character before it optional: zero or one m. In teams the match is team, the s is left over.' },
  { sym: '{}', pat: 'he.{2}o', tests: ['hello', 'helpo', 'helo', 'heo'], msg: '{2} repeats the thing before it exactly twice: two characters of any kind between he and o.' },
  { sym: '|', pat: 'gray|grey', tests: ['gray', 'grey', 'groy'], msg: '| means either the pattern on the left or the pattern on the right.' },
]

const s = useSyncedState('regextable', { row: -1 })
const row = computed(() => (s.row < 0 ? null : ROWS[s.row]))

type Part = { t: string; hit: boolean }
function parts(pat: string, text: string): { parts: Part[]; n: number } {
  const re = new RegExp(pat, 'g')
  const out: Part[] = []
  let last = 0
  let n = 0
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0
    if (m[0] === '') continue
    if (i > last) out.push({ t: text.slice(last, i), hit: false })
    out.push({ t: m[0], hit: true })
    last = i + m[0].length
    n++
  }
  if (last < text.length) out.push({ t: text.slice(last), hit: false })
  return { parts: out, n }
}
const results = computed(() => (row.value ? row.value.tests.map(t => ({ text: t, ...parts(row.value!.pat, t) })) : []))
const message = computed(() => (row.value ? row.value.msg : 'Click a symbol to test its example pattern on some strings.'))
</script>

<template>
  <div class="rx" @keydown.stop>
    <div class="rx-syms" role="group" aria-label="Symbol">
      <button v-for="(r, i) in ROWS" :key="i" type="button" :class="{ on: s.row === i }" :aria-pressed="s.row === i" @click="s.row = i"><code>{{ r.sym }}</code></button>
    </div>
    <div v-if="row" class="rx-body">
      <p class="rx-pat">Pattern <code>'{{ row.pat }}'</code></p>
      <table class="rx-t">
        <thead><tr><th>string</th><th>matches (highlighted)</th><th>result</th></tr></thead>
        <tbody>
          <tr v-for="r in results" :key="r.text">
            <td><code>'{{ r.text }}'</code></td>
            <td class="rx-hl"><span v-for="(p, j) in r.parts" :key="j" :class="{ hit: p.hit }">{{ p.t }}</span></td>
            <td :class="r.n ? 'yes' : 'no'">{{ r.n ? (r.n === 1 ? '1 match' : r.n + ' matches') : 'no match' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="rx-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.rx { display: flex; flex-direction: column; gap: 10px; font-size: 20px; }
.rx-syms { display: flex; gap: 8px; flex-wrap: wrap; }
.rx-syms button { min-width: 56px; font-size: 22px; padding: 2px 12px; border: 2px solid #cbd5e1; border-radius: 8px; background: #fff; cursor: pointer; }
.rx-syms button code { background: none; padding: 0; font-size: 22px; }
.rx-syms button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.rx-pat { margin: 0; }
.rx-t { border-collapse: collapse; }
.rx-t th { text-align: left; padding: 2px 24px 2px 0; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); font-size: 18px; }
.rx-t td { padding: 3px 24px 3px 0; border-bottom: 1px solid #e2e8f0; }
.rx-t td code { background: none; padding: 0; }
.rx-hl { font-family: var(--slidev-font-mono, monospace); white-space: pre; }
.rx-hl .hit { background: #ffedd5; outline: 2px solid #c2410c; border-radius: 3px; margin: 0 1px; }
.yes { color: #047857; font-weight: 700; }
.no { color: #64748b; }
.rx-msg { margin: 0; min-height: 2.6em; }
</style>
