<script setup lang="ts">
// Rail fence cipher as the lecture defines it: the message is written down the
// rails column by column (character i goes on rail i % number), padded with
// X, J, Q, Z, ... to fill the last column, then read rail by rail. Clicking a
// cell shows its plaintext position (column · number + row) and its ciphertext
// index (row · length + column), the decryption formula (week09-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const PAD = 'XJQZ'
const PRESETS = ['WEAREDISCOVEREDFLEEATONCE', 'ATTACK AT DAWN', 'THE EAGLE HAS LANDED']
const s = useSyncedState('railfencegrid', { msg: PRESETS[0], number: 3, sel: null as null | [number, number] })

function clean(t: string) { return t.toUpperCase().replace(/[^A-Z ]/g, '').slice(0, 36) }
function onInput(e: Event) { s.msg = clean((e.target as HTMLInputElement).value); s.sel = null }
function setNumber(n: number) { s.number = n; s.sel = null }

const padded = computed(() => {
  let t = s.msg
  let k = 0
  while (t.length % s.number !== 0) t += PAD[k++ % PAD.length]
  return t
})
const padCount = computed(() => padded.value.length - s.msg.length)
const length = computed(() => padded.value.length / s.number)
// grid[row][column] = plaintext index
const grid = computed(() => {
  const g: number[][] = []
  for (let r = 0; r < s.number; r++) {
    g.push([])
    for (let c = 0; c < length.value; c++) g[r].push(c * s.number + r)
  }
  return g
})
const cipher = computed(() => grid.value.map(row => row.map(i => padded.value[i]).join('')).join(''))
const show = (ch: string) => (ch === ' ' ? '␣' : ch)
const selInfo = computed(() => {
  if (!s.sel) return null
  const [r, c] = s.sel
  const p = c * s.number + r
  return { r, c, p, idx: r * length.value + c, ch: padded.value[p] }
})
const message = computed(() => {
  const i = selInfo.value
  if (!i) return `${padded.value.length} characters on ${s.number} rails of length ${length.value}${padCount.value ? `, padded with ${padCount.value} extra letter${padCount.value > 1 ? 's' : ''}` : ''}. Click a cell.`
  return `'${show(i.ch)}' is plaintext character ${i.p} (column ${i.c} × ${s.number} + row ${i.r}); in the ciphertext it is at index row × length + column = ${i.r} × ${length.value} + ${i.c} = ${i.idx}.`
})
</script>

<template>
  <div class="rf" @keydown.stop>
    <div class="rf-row">
      <label class="rf-k" for="rf-msg">Message</label>
      <input id="rf-msg" class="rf-in" :value="s.msg" maxlength="36" @input="onInput">
      <span class="rf-k">Rails</span>
      <div class="rf-btns" role="group" aria-label="Number of rails">
        <button v-for="n in [2, 3, 4, 5, 6]" :key="n" type="button" :class="{ on: s.number === n }" :aria-pressed="s.number === n" @click="setNumber(n)">{{ n }}</button>
      </div>
    </div>
    <div class="rf-row">
      <span class="rf-k">Try</span>
      <div class="rf-btns" role="group" aria-label="Sample messages">
        <button v-for="p in PRESETS" :key="p" type="button" @click="s.msg = p; s.sel = null">{{ p }}</button>
      </div>
    </div>

    <div class="rf-grid" role="grid" :aria-label="`Rails grid, ${s.number} rows`">
      <div class="rf-head"><span class="rf-lab" /><span v-for="c in length" :key="c" class="rf-col">{{ c - 1 }}</span></div>
      <div v-for="(row, r) in grid" :key="r" class="rf-r">
        <span class="rf-lab">row {{ r }}</span>
        <button
          v-for="(p, c) in row" :key="c" type="button" class="rf-cell"
          :class="{ pad: p >= s.msg.length, sel: s.sel && s.sel[0] === r && s.sel[1] === c, [`r${r % 3}`]: true }"
          :aria-label="`row ${r}, column ${c}: ${padded[p] === ' ' ? 'space' : padded[p]}`"
          @click="s.sel = [r, c]"
        >
          <span class="rf-ch">{{ show(padded[p]) }}</span>
        </button>
      </div>
    </div>

    <div class="rf-out">
      <span class="rf-k">Ciphertext</span>
      <code>
        <span v-for="(row, r) in grid" :key="r" :class="`seg r${r % 3}`">
          <span v-for="(p, c) in row" :key="c" :class="{ hit: selInfo && selInfo.r === r && selInfo.c === c }">{{ show(padded[p]) }}</span>
        </span>
      </code>
    </div>
    <p class="rf-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.rf { display: flex; flex-direction: column; gap: 8px; font-size: 18px; }
.rf-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.rf-k { font-weight: 700; }
.rf-in { flex: 1; min-width: 220px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 2px 8px; border: 2px solid #94a3b8; border-radius: 6px; }
.rf-btns { display: flex; gap: 4px; flex-wrap: wrap; }
.rf-btns button { font-size: 18px; padding: 1px 10px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; font-family: var(--slidev-font-mono, monospace); }
.rf-btns button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); font-weight: 700; background: var(--c-accent-soft, #eef2ff); }
.rf-grid { display: flex; flex-direction: column; gap: 3px; overflow-x: auto; }
.rf-head, .rf-r { display: flex; gap: 3px; align-items: center; }
.rf-lab { width: 62px; flex: none; font-size: 18px; color: var(--c-muted, #475569); }
.rf-col { width: 34px; flex: none; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.rf-cell { width: 34px; height: 38px; flex: none; padding: 0; border: 2px solid #94a3b8; border-radius: 5px; background: #fff; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1; }
.rf-ch { font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; }
.rf-cell.r0, .seg.r0 { background: #eef2ff; border-color: #6366f1; }
.rf-cell.r1, .seg.r1 { background: #fff7ed; border-color: #ea580c; }
.rf-cell.r2, .seg.r2 { background: #ecfdf5; border-color: #059669; }
.rf-cell.pad { opacity: 0.55; border-style: dashed; }
.rf-cell.sel { outline: 3px solid #111827; outline-offset: 1px; }
.rf-out { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.rf-out code { font-size: 20px; background: none; padding: 0; letter-spacing: 1px; }
.seg { padding: 1px 2px; border-radius: 4px; border: 1px solid; }
.hit { outline: 2px solid #111827; border-radius: 2px; }
.rf-msg { margin: 0; min-height: 2.8em; }
</style>
