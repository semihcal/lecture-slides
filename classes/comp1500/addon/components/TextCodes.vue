<script setup lang="ts">
// Type up to six characters and see the number (and bits) behind each one.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const samples = ['Hi', 'hi', '7 + 1', 'é', '你', '😀']
const s = useSyncedState('text-codes', { t: 'Hi' })
const chars = computed(() => Array.from(s.t).map((c) => {
  const n = c.codePointAt(0)!
  return { c: c === ' ' ? 'space' : c, n, ascii: n < 128, bits: n.toString(2).padStart(8, '0'), bytes: new TextEncoder().encode(c).length }
}))
const other = computed(() => chars.value.filter(x => !x.ascii).length)
function type(e: Event) {
  const el = e.target as HTMLInputElement
  s.t = Array.from(el.value).slice(0, 6).join('')
  el.value = s.t
}
</script>

<template>
  <div class="tc" @keydown.stop>
    <div class="tc-ctl"><label>Type here: <input :value="s.t" type="text" autocomplete="off" spellcheck="false" aria-label="Type up to six characters" @input="type"></label><span>or try</span><button v-for="x in samples" :key="x" type="button" @click="s.t = x">{{ x }}</button></div>
    <div class="tc-row">
      <div v-for="(x, i) in chars" :key="i" class="tc-ch" :class="{ uni: !x.ascii }">
        <div class="c" :class="{ sp: x.c === 'space' }">{{ x.c }}</div>
        <div class="n">{{ x.n }}</div>
        <div class="k">{{ x.ascii ? 'ASCII' : 'Unicode only' }}</div>
        <code>{{ x.ascii ? x.bits : `${x.bytes} bytes` }}</code>
      </div>
      <p v-if="!chars.length">Type a letter to see its number.</p>
    </div>
    <p class="tc-msg" aria-live="polite">{{ !chars.length ? '' : other ? 'ASCII has no number for the dashed boxes. Unicode does.' : 'Every character here fits in one byte.' }}</p>
  </div>
</template>

<style scoped>
.tc { display: flex; flex-direction: column; gap: 20px; }
.tc-ctl { display: flex; align-items: center; gap: 10px; font-size: 21px; white-space: nowrap; }
.tc-ctl input { width: 190px; padding: 4px 14px; font: inherit; font-size: 26px; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 10px; background: #fff; color: #0f172a; }
.tc button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.tc-row { display: flex; gap: 12px; min-height: 218px; align-items: stretch; font-size: 22px; }
.tc-ch { width: 134px; padding: 10px 4px; text-align: center; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: #eef2ff; }
.tc-ch.uni { border-color: var(--c-accent-2, #c2410c); border-style: dashed; background: #fff7ed; }
.tc-ch .c { height: 74px; font-size: 54px; line-height: 74px; }
.tc-ch .c.sp { font-size: 24px; }
.tc-ch .n { font-size: 32px; font-weight: 700; }
.tc-ch .k { font-size: 18px; }
.tc-ch code { font-size: 20px; }
.tc-msg { margin: 0 !important; min-height: 32px; font-size: 23px; font-weight: 600; }
</style>
