<script setup lang="ts">
// Twelve principles of the ACM Code of Ethics (shortened): click one for an everyday example.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('acm-code', { i: -1 })
const T = [
  ['1.1', 'Help society', 'Build things that make life better for everybody.'],
  ['1.2', 'Avoid harm', 'Test the brakes of a self-driving car before you sell it.'],
  ['1.3', 'Be honest', 'Tell users what your app cannot do.'],
  ['1.4', 'Be fair', 'Check that a hiring program treats all people the same.'],
  ['1.5', 'Respect creators', 'Ask, pay or give credit when you use a photo, a song or code.'],
  ['1.6', 'Respect privacy', 'Do not collect a birthday if your app does not need it.'],
  ['1.7', 'Keep secrets', 'Do not talk about the customer data that you see at work.'],
  ['2.3', 'Know the rules', 'Learn the laws for your work, such as copyright.'],
  ['2.5', 'Check the risks', 'Before release, ask: what could go wrong, and for whom?'],
  ['2.8', 'Get permission', 'Do not enter a system just because the door is open.'],
  ['2.9', 'Secure and usable', 'Protect the data, but keep the login simple enough to use.'],
  ['3.7', 'Vital systems', 'Take special care of phones, power and hospitals. Society needs them.'],
]
const x = computed(() => T[s.i])
</script>

<template>
  <div class="acm" @keydown.stop>
    <div class="acm-g"><button v-for="(t, i) in T" :key="i" type="button" :class="{ sel: s.i === i, w: i > 6 }" :aria-pressed="s.i === i" @click="s.i = i"><b>{{ t[0] }}</b> {{ t[1] }}</button></div>
    <p class="say" aria-live="polite"><template v-if="x"><b>{{ x[0] }} {{ x[1] }}:</b> {{ x[2] }}</template><template v-else>Click a principle to see an example.</template></p>
  </div>
</template>

<style scoped>
.acm { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.acm-g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 14px; }
.acm-g button { padding: 10px 14px; font: inherit; font-size: 22px; line-height: 1.4; text-align: left; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: #0f172a; cursor: pointer; }
.acm-g b { display: inline-block; min-width: 40px; color: var(--c-accent, #3730a3); } .acm-g .w { border-color: var(--c-accent-2, #c2410c); } .acm-g .w b { color: var(--c-accent-2, #c2410c); }
.acm-g .sel { background: #e0e7ff; box-shadow: 0 0 0 2px var(--c-accent, #3730a3); } .acm-g .w.sel { background: #fed7aa; box-shadow: 0 0 0 2px var(--c-accent-2, #c2410c); }
</style>
