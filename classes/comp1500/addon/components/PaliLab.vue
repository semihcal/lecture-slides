<script setup lang="ts">
// Is this word a palindrome? Compare the outer letters, then move toward the middle.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const words = ['LEVEL', 'NOON', 'HELLO', 'BANANA']
const s = useSyncedState('pali-lab', { w: 0, k: 0 })
const W = computed(() => words[s.w])
const half = computed(() => Math.floor(W.value.length / 2))
const bad = computed(() => { for (let i = 0; i < s.k && i < half.value; i++) if (W.value[i] !== W.value[W.value.length - 1 - i]) return i; return -1 })
const done = computed(() => bad.value >= 0 || s.k >= half.value)
const st = (i: number) => { const j = Math.min(i, W.value.length - 1 - i); if (j === bad.value) return 'no'; return j < s.k && j < half.value ? 'yes' : '' }
const say = computed(() => {
  if (!s.k) return 'Compare the first letter and the last letter.'
  if (bad.value >= 0) return `${W.value[bad.value]} and ${W.value[W.value.length - 1 - bad.value]} are different. ${W.value} is not a palindrome. Stop!`
  const l = W.value[s.k - 1]
  return `${l} and ${l} are the same. ${done.value ? `Every pair matches: ${W.value} is a palindrome!` : 'Move one step toward the middle.'}`
})
</script>

<template>
  <div class="pal" @keydown.stop>
    <div class="pl-ctl"><button v-for="(w, i) in words" :key="w" type="button" :class="{ on: s.w === i }" :aria-pressed="s.w === i" @click="s.w = i; s.k = 0">{{ w }}</button><button type="button" class="go" :disabled="done" @click="s.k++">Compare the next pair</button></div>
    <div class="pl-w"><span v-for="(l, i) in W" :key="i" :class="st(i)">{{ l }}<em>{{ st(i) === 'yes' ? '✓' : st(i) === 'no' ? '✗' : '' }}</em></span></div>
    <p aria-live="polite">{{ say }}</p>
  </div>
</template>

<style scoped>
.pal { display: flex; flex-direction: column; gap: 22px; }
.pl-ctl { display: flex; gap: 10px; }
.pl-ctl button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 18px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.pl-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.pl-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.pl-ctl button:disabled { opacity: 0.45; cursor: default; }
.pl-w { display: flex; justify-content: center; gap: 12px; }
.pl-w span { display: flex; flex-direction: column; align-items: center; width: 92px; height: 116px; padding-top: 8px; font-size: 48px; font-weight: 700; line-height: 1.2; border: 3px solid #94a3b8; border-radius: 14px; background: #fff; }
.pl-w em { font-style: normal; font-size: 26px; line-height: 1.2; }
.pl-w .yes { border-color: var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.pl-w .no { border-color: var(--c-accent-2, #c2410c); background: #fed7aa; }
.pal p { margin: 0 !important; padding: 8px 18px; font-size: 22px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
