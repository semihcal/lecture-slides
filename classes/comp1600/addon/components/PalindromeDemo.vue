<script setup lang="ts">
// Type a String; the isPalindrome loop compares charAt(i) with
// charAt(n - 1 - i) for i from 0 to n/2 - 1, stopping at the first
// mismatch. Each comparison is shown, matching pairs in indigo and the
// mismatch in red.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('palindromedemo', { word: 'radar' })
const n = computed(() => s.word.length)
const checks = computed(() => {
  const out: { i: number, j: number, ok: boolean }[] = []
  for (let i = 0; i < Math.floor(n.value / 2); i++) {
    const j = n.value - 1 - i
    const ok = s.word[i] === s.word[j]
    out.push({ i, j, ok })
    if (!ok)
      break
  }
  return out
})
const result = computed(() => checks.value.every(c => c.ok))
const state = (k: number) => {
  const c = checks.value.find(c => c.i === k || c.j === k)
  return c ? (c.ok ? 'ok' : 'bad') : ''
}
</script>

<template>
  <div class="pd" @keydown.stop>
    <label class="pd-in">
      <span>phrase =</span>
      <input v-model="s.word" type="text" maxlength="16" spellcheck="false" autocomplete="off" aria-label="Phrase to test">
      <button v-for="w in ['radar', 'bob', 'robot', 'noon', 'Bob']" :key="w" type="button" @click="s.word = w">"{{ w }}"</button>
    </label>
    <div class="pd-row">
      <div v-for="(c, k) in s.word.split('')" :key="k" class="pd-cell">
        <span class="pd-ch" :class="state(k)">{{ c === ' ' ? '␣' : c }}</span>
        <span class="pd-i">{{ k }}</span>
      </div>
    </div>
    <div class="pd-log">
      <div v-for="c in checks" :key="c.i" :class="{ bad: !c.ok }">
        i = {{ c.i }}: charAt({{ c.i }}) is '{{ s.word[c.i] }}', charAt({{ c.j }}) is '{{ s.word[c.j] }}' → {{ c.ok ? 'same' : 'different: return false' }}
      </div>
      <div v-if="!checks.length" class="pd-none">
        Fewer than 2 characters: the loop never runs.
      </div>
    </div>
    <p class="pd-out" :class="{ bad: !result }" aria-live="polite">
      isPalindrome("{{ s.word }}") returns <b>{{ result }}</b>
    </p>
  </div>
</template>

<style scoped>
.pd { display: flex; flex-direction: column; gap: 10px; }
.pd-in { display: flex; align-items: center; gap: 8px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; flex-wrap: wrap; }
.pd-in input { font: inherit; width: 220px; padding: 2px 8px; border: 2px solid var(--c-accent, #3730a3); border-radius: 8px; }
.pd-in button { font: inherit; font-size: 18px; padding: 1px 10px; border-radius: 999px; border: 2px solid var(--c-accent-2, #c2410c); background: var(--c-paper, #fff); color: var(--c-accent-2, #c2410c); cursor: pointer; }
.pd-row { display: flex; gap: 4px; flex-wrap: wrap; }
.pd-cell { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.pd-ch { width: 46px; height: 52px; display: grid; place-items: center; font-family: var(--slidev-font-mono, monospace); font-size: 28px; font-weight: 700; border: 2px solid #cbd5e1; border-radius: 8px; background: var(--c-paper, #fff); }
.pd-ch.ok { border: 3px solid var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); }
.pd-ch.bad { border: 3px solid #b91c1c; background: #fee2e2; }
.pd-i { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.pd-log { font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.45; min-height: 60px; }
.pd-log .bad { color: #b91c1c; font-weight: 700; }
.pd-none { font-family: var(--slidev-font-sans); color: var(--c-muted, #475569); }
.pd-out { margin: 0; font-size: 22px; padding: 6px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; }
.pd-out.bad { border: 2px dashed #b91c1c; }
.pd-out b { font-family: var(--slidev-font-mono, monospace); }
</style>
