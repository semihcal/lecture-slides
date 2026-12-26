<script setup lang="ts">
// A definition with highlighted phrases; click one to see it in plain words.
// Without `parts` it shows the formal definition of an algorithm (week01-1).
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

interface Part { pre: string, t: string, post: string, say: string }
const props = defineProps<{ parts?: Part[] }>()

const algorithm: Part[] = [
  { pre: 'A ', t: 'well-ordered', post: ' collection of ', say: 'The steps have a clear order. You always know what comes next.' },
  { pre: '', t: 'unambiguous', post: ' and ', say: 'Each step has exactly one meaning. Nobody has to guess.' },
  { pre: '', t: 'effectively computable', post: ' operations that, when executed, ', say: 'Each step is something the machine can really do.' },
  { pre: '', t: 'produces a result', post: ' and ', say: 'You get an output, or the problem is solved.' },
  { pre: '', t: 'halts in a finite amount of time', post: '.', say: 'It stops. “Halts” is just another word for stops.' },
]
const parts = props.parts ?? algorithm
const s = useSyncedState('defexplorer', { on: null as number | null })
</script>

<template>
  <div class="de" @keydown.stop>
    <p class="de-text">
      <template v-for="(p, i) in parts" :key="i">{{ p.pre }}<button type="button" :class="{ on: s.on === i }" :aria-pressed="s.on === i" @click="s.on = s.on === i ? null : i"><sup>{{ i + 1 }}</sup>{{ p.t }}</button>{{ p.post }}</template>
    </p>
    <div class="de-say" aria-live="polite">
      <template v-if="s.on === null">Click a highlighted phrase to see it in plain words.</template>
      <template v-else><b>{{ s.on + 1 }}. In plain words:</b> {{ parts[s.on].say }}</template>
    </div>
  </div>
</template>

<style scoped>
.de-text { margin: 0 !important; padding: 20px 28px; font-size: 29px; line-height: 1.75 !important; background: #fff; border: 2px solid #cbd5e1; border-radius: 16px; }
.de-text button { display: inline; font: inherit; font-weight: 700; padding: 1px 10px; border-radius: 10px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent-soft, #eef2ff); color: var(--c-accent, #3730a3); cursor: pointer; line-height: 1.3; }
.de-text button.on { background: var(--c-accent, #3730a3); color: #fff; }
.de-text sup { font-size: 18px; margin-right: 5px; }
.de-say { margin-top: 20px; min-height: 76px; padding: 14px 20px; font-size: 24px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
