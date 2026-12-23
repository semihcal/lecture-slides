<script setup lang="ts">
// parseFile() from Assignment 7 on one sentence: lower() first, then
// re.findall("[a-z]+['-]?[a-z]+|[a-z]+", text). Each word found is coloured by
// the side of | that matched it. Results checked against Python 3.13 (week10-1).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const SAMPLES = [
  "Don't stop! The well-known Wombat is a WARRIOR.",
  "Rock'n'roll isn't dead, it's twenty-one.",
  'Once upon a midnight dreary, while I pondered, weak and weary,',
]
const LEFT = /^[a-z]+['-]?[a-z]+$/
const s = useSyncedState('parsefile', { text: SAMPLES[0], step: 0 })

const lower = computed(() => s.text.toLowerCase())
const words = computed(() => {
  const out: { w: string; at: number; left: boolean }[] = []
  for (const m of lower.value.matchAll(/[a-z]+['-]?[a-z]+|[a-z]+/g)) out.push({ w: m[0], at: m.index ?? 0, left: LEFT.test(m[0]) })
  return out
})
const parts = computed(() => {
  const out: { t: string; word: number }[] = []
  let last = 0
  words.value.forEach((w, k) => {
    if (w.at > last) out.push({ t: lower.value.slice(last, w.at), word: -1 })
    out.push({ t: w.w, word: k })
    last = w.at + w.w.length
  })
  if (last < lower.value.length) out.push({ t: lower.value.slice(last), word: -1 })
  return out
})
const pyStr = (x: string) => (x.includes("'") ? `"${x}"` : `'${x}'`)
const list = computed(() => `[${words.value.map(w => pyStr(w.w)).join(', ')}]`)
function setText(v: string) { s.text = v.slice(0, 70); s.step = 0 }
const message = computed(() => {
  if (s.step === 0) return 'The text as it is read from the file. Click lower() to start.'
  if (s.step === 1) return 'lower() makes every letter lower case, so the pattern only needs a to z.'
  const nl = words.value.filter(w => w.left).length
  return `findall() found ${words.value.length} words: ${nl} matched the left side of | (two or more letters, maybe one ' or - inside), ${words.value.length - nl} matched the right side (letters only, such as a one-letter word).`
})
</script>

<template>
  <div class="pf" @keydown.stop>
    <div class="pf-row">
      <span class="pf-lab">Samples</span>
      <button v-for="(t, i) in SAMPLES" :key="i" type="button" class="pf-s" :class="{ on: s.text === t }" @click="setText(t)">Sentence {{ i + 1 }}</button>
    </div>
    <div class="pf-row">
      <label for="pf-in" class="pf-lab">Or type</label>
      <input id="pf-in" :value="s.text" class="pf-in" spellcheck="false" autocomplete="off" @input="setText(($event.target as HTMLInputElement).value)" />
    </div>
    <div class="pf-steps" role="group" aria-label="Step">
      <button type="button" :class="{ on: s.step === 0 }" @click="s.step = 0">file.read()</button>
      <button type="button" :class="{ on: s.step === 1 }" @click="s.step = 1">.lower()</button>
      <button type="button" :class="{ on: s.step === 2 }" @click="s.step = 2">re.findall(…)</button>
    </div>
    <div class="pf-text" aria-hidden="true">
      <template v-if="s.step === 0">{{ s.text }}</template>
      <template v-else-if="s.step === 1">{{ lower }}</template>
      <template v-else><span v-for="(p, j) in parts" :key="j" :class="p.word < 0 ? '' : words[p.word].left ? 'l' : 'r'">{{ p.t }}</span></template>
    </div>
    <div v-if="s.step === 2" class="pf-key">
      <span class="l">left of |</span> <code>[a-z]+['-]?[a-z]+</code>
      <span class="r">right of |</span> <code>[a-z]+</code>
    </div>
    <p v-if="s.step === 2" class="pf-list">returns <code>{{ list }}</code></p>
    <p class="pf-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.pf { display: flex; flex-direction: column; gap: 10px; font-size: 20px; }
.pf-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.pf-lab { font-weight: 700; color: var(--c-accent, #3730a3); }
.pf-gap { margin-left: 14px; }
.pf-in { font-size: 18px; padding: 2px 8px; border: 2px solid #cbd5e1; border-radius: 6px; width: 640px; font-family: var(--slidev-font-mono, monospace); }
.pf-s, .pf-steps button { font-size: 18px; padding: 1px 12px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.pf-steps { display: flex; gap: 8px; }
.pf-steps button { font-family: var(--slidev-font-mono, monospace); }
.pf-s.on, .pf-steps button.on { border-color: var(--c-accent, #3730a3); color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); font-weight: 700; }
.pf-text { font-family: var(--slidev-font-mono, monospace); font-size: 22px; white-space: pre-wrap; padding: 8px 12px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; line-height: 1.8; }
.pf-text .l, .pf-key .l { background: #e0e7ff; outline: 2px solid #3730a3; border-radius: 3px; }
.pf-text .r, .pf-key .r { background: #ffedd5; outline: 2px solid #c2410c; border-radius: 3px; }
.pf-key { display: flex; gap: 10px; align-items: center; font-size: 18px; flex-wrap: wrap; }
.pf-key span { padding: 0 6px; }
.pf-key code { margin-right: 18px; }
.pf-list { margin: 0; font-size: 18px; }
.pf-list code { font-size: 18px; }
.pf-msg { margin: 0; min-height: 2.6em; }
</style>
