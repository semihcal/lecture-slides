<script setup lang="ts">
// Vigenère cipher, laid out like the lecture's BENCH example: the keyword
// repeats under the message (spaces are kept and do not use up a key letter),
// and each letter becomes (letter + key letter) mod 26, or minus for
// decryption. Click a column to see its arithmetic.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('vigeneredemo', {
  msg: 'A LIMERICK PACKS LAUGHS ANATOMICAL',
  key: 'BENCH',
  mode: 'enc' as 'enc' | 'dec',
  col: 2,
})

function onMsg(e: Event) { s.msg = (e.target as HTMLInputElement).value.toUpperCase().replace(/[^A-Z ]/g, '').slice(0, 34); s.col = Math.min(s.col, Math.max(0, s.msg.length - 1)) }
function onKey(e: Event) { const k = (e.target as HTMLInputElement).value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8); s.key = k || s.key }

const cols = computed(() => {
  let k = 0
  return [...s.msg].map((c) => {
    if (c === ' ') return { c, k: '', r: '', kv: 0, cv: 0, rv: 0 }
    const kc = s.key[k++ % s.key.length]
    const cv = c.charCodeAt(0) - 65
    const kv = kc.charCodeAt(0) - 65
    const rv = (((s.mode === 'enc' ? cv + kv : cv - kv) % 26) + 26) % 26
    return { c, k: kc, r: String.fromCharCode(rv + 65), kv, cv, rv }
  })
})
const result = computed(() => cols.value.map(x => (x.c === ' ' ? ' ' : x.r)).join(''))
const sel = computed(() => cols.value[s.col])
const explain = computed(() => {
  const x = sel.value
  if (!x) return ''
  if (x.c === ' ') return 'A space is kept as it is and does not use up a key letter.'
  const op = s.mode === 'enc' ? '+' : '−'
  const raw = s.mode === 'enc' ? x.cv + x.kv : x.cv - x.kv
  return `${x.c} (${x.cv}) ${op} ${x.k} (${x.kv}) = ${raw}; ${raw} mod 26 = ${x.rv}, which is ${x.r}.`
})
</script>

<template>
  <div class="vd" @keydown.stop>
    <div class="vd-row">
      <span class="vd-lab">{{ s.mode === 'enc' ? 'Plaintext' : 'Ciphertext' }}</span>
      <input :value="s.msg" class="vd-in" type="text" maxlength="34" spellcheck="false" aria-label="Message" @input="onMsg">
    </div>
    <div class="vd-row">
      <span class="vd-lab">Key</span>
      <input :value="s.key" class="vd-in key" type="text" maxlength="8" spellcheck="false" aria-label="Keyword" @input="onKey">
      <span class="vd-gap" />
      <button type="button" class="vd-pill" :class="{ on: s.mode === 'enc' }" :aria-pressed="s.mode === 'enc'" @click="s.mode = 'enc'">Encrypt</button>
      <button type="button" class="vd-pill" :class="{ on: s.mode === 'dec' }" :aria-pressed="s.mode === 'dec'" @click="s.mode = 'dec'">Decrypt</button>
    </div>

    <div class="vd-grid" role="group" aria-label="Columns: click one to see its arithmetic">
      <div class="vd-labels" aria-hidden="true"><span>key</span><span>{{ s.mode === 'enc' ? 'plain' : 'cipher' }}</span><span>{{ s.mode === 'enc' ? 'cipher' : 'plain' }}</span></div>
      <button
        v-for="(x, i) in cols" :key="i" type="button" class="vd-col" :class="{ sp: x.c === ' ', sel: s.col === i }"
        :aria-pressed="s.col === i" :aria-label="x.c === ' ' ? 'space' : `${x.c} with key ${x.k} gives ${x.r}`" @click="s.col = i"
      >
        <span class="k">{{ x.k }}</span><span class="m">{{ x.c === ' ' ? '' : x.c }}</span><span class="r">{{ x.r }}</span>
      </button>
    </div>

    <div class="vd-row"><span class="vd-lab">{{ s.mode === 'enc' ? 'Ciphertext' : 'Plaintext' }}</span><code class="vd-out">{{ result }}</code></div>
    <p class="vd-msg" aria-live="polite">Column {{ s.col + 1 }}: {{ explain }}</p>
  </div>
</template>

<style scoped>
.vd { display: flex; flex-direction: column; gap: 10px; }
.vd-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.vd-gap { width: 24px; }
.vd-lab { font-size: 18px; color: var(--c-muted, #475569); min-width: 92px; }
.vd-in { font-family: var(--slidev-font-mono, monospace); font-size: 20px; width: 520px; padding: 2px 8px; border: 2px solid #cbd5e1; border-radius: 8px; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); }
.vd-in.key { width: 150px; }
.vd-pill { font-family: inherit; font-size: 18px; padding: 1px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.vd-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.vd-grid { display: flex; gap: 1px; align-items: stretch; }
.vd-labels { display: flex; flex-direction: column; justify-content: space-around; width: 56px; font-size: 18px; color: var(--c-muted, #475569); }
.vd-col { display: flex; flex-direction: column; gap: 2px; width: 23px; padding: 2px 0; border: none; border-radius: 5px; background: transparent; cursor: pointer; font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; }
.vd-col span { height: 28px; display: flex; align-items: center; justify-content: center; border-radius: 4px; }
.vd-col .k { color: var(--c-muted, #475569); background: #f1f5f9; }
.vd-col .m { background: var(--c-accent-soft, #eef2ff); color: var(--c-ink, #0f172a); }
.vd-col .r { background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); }
.vd-col.sp span { background: transparent; }
.vd-col.sel { outline: 3px solid var(--c-accent, #3730a3); outline-offset: 0; }
.vd-out { font-family: var(--slidev-font-mono, monospace); font-size: 21px; font-weight: 700; background: none; padding: 0; white-space: pre; }
.vd-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 26px; }
</style>
