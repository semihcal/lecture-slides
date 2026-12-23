<script setup lang="ts">
// Shift and substitution ciphers on one slide with two tabs.
// Shift: key 0-25; the alphabet row and the shifted row show the mapping,
// and the message is encrypted (x + k) mod 26 or decrypted with -k.
// Substitution: a 26-letter key (the lecture's key to start with); encrypt
// maps A..Z to the key letter at the same index, decrypt maps back. The
// makeKey() panel builds a new random key one step at a time, as in the
// lecture's algorithm: pick a random index into the remaining alphabet,
// append that letter to the key, remove it with removeChar().
// Messages keep only the letters A-Z (upper-cased) and spaces.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ startTab?: 'shift' | 'sub' }>(), { startTab: 'shift' })
const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LECTURE_KEY = 'INOVZHAPTRGEUFDWSBQYLKMJCX'

const s = useSyncedState('substitutiondemo', {
  tab: props.startTab as 'shift' | 'sub',
  shift: 3,
  shiftMode: 'enc' as 'enc' | 'dec',
  shiftMsg: 'KILL EDWARD',
  key: LECTURE_KEY,
  subMode: 'enc' as 'enc' | 'dec',
  subMsg: 'MATH IS GREAT',
  // makeKey() in progress
  building: false,
  remaining: ALPHA,
  partial: '',
  lastIndex: -1,
})

const clean = (t: string) => t.toUpperCase().replace(/[^A-Z ]/g, '')
function onType(e: Event, k: 'shiftMsg' | 'subMsg') { s[k] = clean((e.target as HTMLInputElement).value).slice(0, 28) }
function stepShift(d: number) { s.shift = (s.shift + d + 26) % 26 }

// Shift
const shifted = computed(() => [...ALPHA].map((_, i) => ALPHA[(i + s.shift) % 26]))
const shiftOut = computed(() => {
  const k = s.shiftMode === 'enc' ? s.shift : -s.shift
  return [...s.shiftMsg].map(c => (c === ' ' ? ' ' : ALPHA[(((c.charCodeAt(0) - 65 + k) % 26) + 26) % 26])).join('')
})

// Substitution
const subOut = computed(() => [...s.subMsg].map((c) => {
  if (c === ' ') return ' '
  return s.subMode === 'enc' ? s.key[c.charCodeAt(0) - 65] : ALPHA[s.key.indexOf(c)]
}).join(''))
function startKey() { s.building = true; s.remaining = ALPHA; s.partial = ''; s.lastIndex = -1 }
function stepKey() {
  if (!s.remaining.length) return
  const index = Math.floor(Math.random() * s.remaining.length) // random.randint(0, len - 1)
  s.lastIndex = index
  s.partial += s.remaining[index]
  s.remaining = s.remaining.slice(0, index) + s.remaining.slice(index + 1)
  if (!s.remaining.length) { s.key = s.partial; s.building = false }
}
function finishKey() { while (s.remaining.length) stepKey() }
function lectureKey() { s.key = LECTURE_KEY; s.building = false; s.lastIndex = -1 }

const lit = (t: string) => `"${t}"`
const message = computed(() => {
  if (s.tab === 'shift') {
    const ex = 'A'
    return `Key ${s.shift}: every letter moves ${s.shift} places down the alphabet, so ${ex} becomes ${shifted.value[0]} and Z wraps around to ${shifted.value[25]}. ${s.shiftMode === 'enc' ? 'Encrypting' : `Decrypting (shifting by −${s.shift})`} ${lit(s.shiftMsg)} gives ${lit(shiftOut.value)}.`
  }
  if (s.building) {
    const n = s.partial.length
    return n === 0
      ? 'makeKey() starts with the whole alphabet and an empty key.'
      : `Step ${n}: random index ${s.lastIndex} picked ${s.partial[n - 1]}; it moves to the end of the key and removeChar() takes it out, leaving ${s.remaining.length} letters to choose from.`
  }
  return `${s.subMode === 'enc' ? 'Encrypting' : 'Decrypting'} ${lit(s.subMsg)} with ${s.key === LECTURE_KEY ? 'the lecture\'s key' : 'the new key'} gives ${lit(subOut.value)}. ${s.subMode === 'enc' ? 'Each letter is replaced by the key letter below it.' : 'Each letter is looked up in the key row and replaced by the letter above it.'}`
})
</script>

<template>
  <div class="sd" @keydown.stop>
    <div class="sd-row" role="group" aria-label="Cipher">
      <button type="button" class="sd-pill" :class="{ on: s.tab === 'shift' }" :aria-pressed="s.tab === 'shift'" @click="s.tab = 'shift'">Shift cipher</button>
      <button type="button" class="sd-pill" :class="{ on: s.tab === 'sub' }" :aria-pressed="s.tab === 'sub'" @click="s.tab = 'sub'">Substitution cipher</button>
    </div>

    <div class="sd-table" aria-hidden="true">
      <div class="sd-tr"><span class="sd-th">plain</span><span v-for="c in ALPHA" :key="c" class="sd-c top">{{ c }}</span></div>
      <div class="sd-tr">
        <span class="sd-th">{{ s.tab === 'sub' ? 'key' : 'cipher' }}</span>
        <template v-if="s.tab === 'shift'"><span v-for="(c, i) in shifted" :key="i" class="sd-c bot">{{ c }}</span></template>
        <template v-else-if="!s.building"><span v-for="(c, i) in s.key" :key="i" class="sd-c bot">{{ c }}</span></template>
        <template v-else><span v-for="i in 26" :key="i" class="sd-c bot" :class="{ empty: i > s.partial.length }">{{ s.partial[i - 1] ?? '' }}</span></template>
      </div>
    </div>

    <template v-if="s.tab === 'shift'">
      <div class="sd-row">
        <span class="sd-lab">key</span>
        <button type="button" class="sd-step" aria-label="Decrease key" @click="stepShift(-1)">−</button>
        <span class="sd-val">{{ s.shift }}</span>
        <button type="button" class="sd-step" aria-label="Increase key" @click="stepShift(1)">+</button>
        <span class="sd-gap" />
        <button type="button" class="sd-pill small" :class="{ on: s.shiftMode === 'enc' }" :aria-pressed="s.shiftMode === 'enc'" @click="s.shiftMode = 'enc'">Encrypt</button>
        <button type="button" class="sd-pill small" :class="{ on: s.shiftMode === 'dec' }" :aria-pressed="s.shiftMode === 'dec'" @click="s.shiftMode = 'dec'">Decrypt</button>
      </div>
      <div class="sd-row">
        <span class="sd-lab">{{ s.shiftMode === 'enc' ? 'Plaintext' : 'Ciphertext' }}</span>
        <input :value="s.shiftMsg" class="sd-in" type="text" maxlength="28" spellcheck="false" aria-label="Message" @input="onType($event, 'shiftMsg')">
        <span class="sd-arrow">→</span><code class="sd-out">{{ shiftOut }}</code>
      </div>
    </template>

    <template v-else>
      <div class="sd-row">
        <template v-if="!s.building">
          <button type="button" class="sd-pill small" @click="startKey">New random key: makeKey()</button>
          <button v-if="s.key !== LECTURE_KEY" type="button" class="sd-pill small" @click="lectureKey">Lecture's key</button>
          <span class="sd-gap" />
          <button type="button" class="sd-pill small" :class="{ on: s.subMode === 'enc' }" :aria-pressed="s.subMode === 'enc'" @click="s.subMode = 'enc'">Encrypt</button>
          <button type="button" class="sd-pill small" :class="{ on: s.subMode === 'dec' }" :aria-pressed="s.subMode === 'dec'" @click="s.subMode = 'dec'">Decrypt</button>
        </template>
        <template v-else>
          <button type="button" class="sd-pill small on" @click="stepKey">Next step</button>
          <button type="button" class="sd-pill small" @click="finishKey">Finish</button>
          <span class="sd-lab">alphabet =</span><code class="sd-rem">"{{ s.remaining }}"</code>
        </template>
      </div>
      <div v-if="!s.building" class="sd-row">
        <span class="sd-lab">{{ s.subMode === 'enc' ? 'Plaintext' : 'Ciphertext' }}</span>
        <input :value="s.subMsg" class="sd-in" type="text" maxlength="28" spellcheck="false" aria-label="Message" @input="onType($event, 'subMsg')">
        <span class="sd-arrow">→</span><code class="sd-out">{{ subOut }}</code>
      </div>
    </template>

    <p class="sd-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.sd { display: flex; flex-direction: column; gap: 12px; }
.sd-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-height: 36px; }
.sd-gap { width: 24px; }
.sd-lab { font-size: 18px; color: var(--c-muted, #475569); }
.sd-pill { font-family: inherit; font-size: 18px; padding: 1px 14px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.sd-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.sd-step { font-family: var(--slidev-font-mono, monospace); font-size: 20px; min-width: 40px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.sd-val { font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; min-width: 34px; text-align: center; }
.sd-table { display: flex; flex-direction: column; gap: 3px; }
.sd-tr { display: grid; grid-template-columns: 70px repeat(26, 1fr); gap: 2px; align-items: center; }
.sd-th { font-size: 18px; color: var(--c-muted, #475569); }
.sd-c { height: 34px; display: flex; align-items: center; justify-content: center; font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; border-radius: 5px; border: 2px solid; }
.sd-c.top { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.sd-c.bot { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.sd-c.empty { border-style: dashed; background: #fff; }
.sd-in { font-family: var(--slidev-font-mono, monospace); font-size: 20px; width: 330px; padding: 2px 8px; border: 2px solid #cbd5e1; border-radius: 8px; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); }
.sd-arrow { color: var(--c-muted, #475569); font-size: 22px; }
.sd-out { font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; background: none; padding: 0; white-space: pre; }
.sd-rem { font-family: var(--slidev-font-mono, monospace); font-size: 19px; background: none; padding: 0; }
.sd-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 52px; }
</style>
