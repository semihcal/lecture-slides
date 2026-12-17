<script setup lang="ts">
// Two transposition ciphers from the lecture, on one slide with two tabs.
// Rail fence (as the lecture defines it): keep only letters, upper case,
// write them down the rails column by column, pad the last column with
// X, J, Q, Z, then read the rails left to right.
// Even-odd shuffle: characters at even indexes, characters at odd indexes,
// ciphertext = odd + even; decryption interleaves them back.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const PAD = 'XJQZ'
const s = useSyncedState('cipherdemo', {
  tab: 'rail' as 'rail' | 'evenodd',
  railMsg: 'WE ARE DISCOVERED, FLEE AT ONCE',
  rails: 3,
  eoMsg: 'My hovercraft is full of eels',
})

function onType(e: Event, key: 'railMsg' | 'eoMsg') { s[key] = (e.target as HTMLInputElement).value.slice(0, 32) }
function stepRails(d: number) { s.rails = Math.max(2, Math.min(5, s.rails + d)) }

// Rail fence
const letters = computed(() => s.railMsg.toUpperCase().replace(/[^A-Z]/g, ''))
const cols = computed(() => Math.max(1, Math.ceil(letters.value.length / s.rails)))
const grid = computed(() => {
  const cells: { ch: string, pad: boolean }[][] = Array.from({ length: s.rails }, () => [])
  let k = 0
  for (let c = 0; c < cols.value; c++) {
    for (let r = 0; r < s.rails; r++) {
      const i = c * s.rails + r
      if (i < letters.value.length) cells[r].push({ ch: letters.value[i], pad: false })
      else cells[r].push({ ch: PAD[k++ % PAD.length], pad: true })
    }
  }
  return cells
})
const railCipher = computed(() => grid.value.map(row => row.map(c => c.ch).join('')).join(''))
const padCount = computed(() => grid.value.flat().filter(c => c.pad).length)

// Even-odd
const eoChars = computed(() => [...s.eoMsg])
const even = computed(() => eoChars.value.filter((_, i) => i % 2 === 0).join(''))
const odd = computed(() => eoChars.value.filter((_, i) => i % 2 === 1).join(''))
const eoCipher = computed(() => odd.value + even.value)
const decrypted = computed(() => {
  const c = eoCipher.value
  const half = Math.floor(c.length / 2)
  const o = c.slice(0, half)
  const e = c.slice(half)
  let r = ''
  for (let i = 0; i < half; i++) r += e[i] + o[i]
  if (e.length > half) r += e[half]
  return r
})
const show = (c: string) => (c === ' ' ? '␣' : c)
const lit = (t: string) => `'${t}'`

const message = computed(() => {
  if (s.tab === 'rail') {
    const n = letters.value.length
    return `${n} letters on ${s.rails} rails fill ${cols.value} column${cols.value === 1 ? '' : 's'}${padCount.value ? `, so ${padCount.value} filler letter${padCount.value === 1 ? '' : 's'} (dashed) complete${padCount.value === 1 ? 's' : ''} the last column` : ''}. Reading each rail left to right gives the ciphertext.`
  }
  return `Even indexes give ${lit(even.value)}; odd indexes give ${lit(odd.value)}. The ciphertext is odd + even, and decrypting it gives back ${decrypted.value === s.eoMsg ? 'the original message' : lit(decrypted.value)}.`
})
</script>

<template>
  <div class="cd" @keydown.stop>
    <div class="cd-row" role="group" aria-label="Cipher">
      <button type="button" class="cd-pill" :class="{ on: s.tab === 'rail' }" :aria-pressed="s.tab === 'rail'" @click="s.tab = 'rail'">Rail fence</button>
      <button type="button" class="cd-pill" :class="{ on: s.tab === 'evenodd' }" :aria-pressed="s.tab === 'evenodd'" @click="s.tab = 'evenodd'">Even-odd shuffle</button>
    </div>

    <template v-if="s.tab === 'rail'">
      <div class="cd-row">
        <span class="cd-lab">Plaintext</span>
        <input :value="s.railMsg" class="cd-in" type="text" maxlength="32" spellcheck="false" aria-label="Plaintext" @input="onType($event, 'railMsg')">
        <span class="cd-lab">rails</span>
        <button type="button" class="cd-step" aria-label="Fewer rails" @click="stepRails(-1)">−</button>
        <span class="cd-val">{{ s.rails }}</span>
        <button type="button" class="cd-step" aria-label="More rails" @click="stepRails(1)">+</button>
      </div>
      <div class="cd-grid" aria-hidden="true">
        <div v-for="(row, r) in grid" :key="r" class="cd-rail">
          <span class="cd-rlab">rail {{ r + 1 }}</span>
          <span v-for="(c, k) in row" :key="k" class="cd-cell" :class="{ pad: c.pad, [`r${r % 2}`]: true }">{{ c.ch }}</span>
        </div>
      </div>
      <div class="cd-out"><span class="cd-lab">Ciphertext</span><code>{{ railCipher }}</code></div>
    </template>

    <template v-else>
      <div class="cd-row">
        <span class="cd-lab">Plaintext</span>
        <input :value="s.eoMsg" class="cd-in" type="text" maxlength="32" spellcheck="false" aria-label="Plaintext" @input="onType($event, 'eoMsg')">
      </div>
      <div class="cd-chars" aria-hidden="true">
        <div v-for="(c, i) in eoChars" :key="i" class="cd-ch" :class="i % 2 === 0 ? 'ev' : 'od'">
          <span class="cd-i">{{ i }}</span><span class="cd-box">{{ show(c) }}</span>
        </div>
      </div>
      <div class="cd-lines">
        <div><span class="cd-tag ev">even</span><code>{{ lit(even) }}</code></div>
        <div><span class="cd-tag od">odd</span><code>{{ lit(odd) }}</code></div>
        <div><span class="cd-tag">cipher</span><code>{{ lit(eoCipher) }}</code></div>
        <div><span class="cd-tag">decrypt</span><code>{{ lit(decrypted) }}</code></div>
      </div>
    </template>

    <p class="cd-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.cd { display: flex; flex-direction: column; gap: 10px; }
.cd-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.cd-lab { font-size: 18px; color: var(--c-muted, #475569); }
.cd-pill { font-size: 18px; padding: 1px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; font-family: inherit; }
.cd-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.cd-in { font-family: var(--slidev-font-mono, monospace); font-size: 19px; width: 430px; padding: 2px 8px; border: 2px solid #cbd5e1; border-radius: 8px; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); }
.cd-step { font-family: var(--slidev-font-mono, monospace); font-size: 20px; min-width: 40px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.cd-val { font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; min-width: 28px; text-align: center; }
.cd-grid { display: flex; flex-direction: column; gap: 4px; }
.cd-rail { display: flex; align-items: center; gap: 4px; }
.cd-rlab { width: 64px; font-size: 18px; color: var(--c-muted, #475569); }
.cd-cell { width: 38px; height: 38px; display: flex; align-items: center; justify-content: center; font-family: var(--slidev-font-mono, monospace); font-size: 21px; font-weight: 700; border-radius: 6px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); color: var(--c-ink, #0f172a); }
.cd-cell.r1 { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.cd-cell.pad { border-style: dashed; background: #fff; color: var(--c-muted, #475569); font-weight: 400; }
.cd-out { display: flex; align-items: center; gap: 12px; }
.cd-out code, .cd-lines code { font-family: var(--slidev-font-mono, monospace); font-size: 21px; background: none; padding: 0; white-space: pre; }
.cd-chars { display: flex; flex-wrap: wrap; gap: 3px; }
.cd-ch { display: flex; flex-direction: column; align-items: center; width: 28px; }
.cd-i { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); line-height: 1.2; }
.cd-box { width: 28px; height: 34px; display: flex; align-items: center; justify-content: center; font-family: var(--slidev-font-mono, monospace); font-size: 20px; border-radius: 5px; border: 2px solid; }
.cd-ch.ev .cd-box { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.cd-ch.od .cd-box { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.cd-lines { display: flex; flex-direction: column; gap: 2px; }
.cd-lines > div { display: flex; align-items: center; gap: 10px; }
.cd-tag { width: 84px; font-size: 18px; font-weight: 600; color: var(--c-muted, #475569); }
.cd-tag.ev { color: var(--c-accent, #3730a3); }
.cd-tag.od { color: var(--c-accent-2, #c2410c); }
.cd-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 50px; }
</style>
