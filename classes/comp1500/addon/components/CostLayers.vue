<script setup lang="ts">
// Why the cost of a solution is hard to predict: five levels, each with many choices,
// compared with building a house. Click a level.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const levels = [
  { t: 'Problem', q: 'What do we want?', cs: 'Sort a list', home: 'I need a place to live' },
  { t: 'Algorithm', q: 'Which design?', cs: 'Bubble, selection, heap, quick, merge sort', home: 'Log cabin, ranch house or skyscraper' },
  { t: 'Implementation', q: 'How is it written?', cs: 'Many ways to write bubble sort', home: 'The cabin in pine, cedar or ready-made logs' },
  { t: 'Platform', q: 'Where does it run?', cs: 'Java, Python; Windows, macOS, Linux, iOS, Android', home: 'On a hill, on sand, in the desert or in a city' },
  { t: 'Environment', q: 'What else is going on?', cs: 'Memory, clock speed, OS load, other programs', home: 'Weather, soil and local rules' },
]
const s = useSyncedState('cost-layers', { k: 0 })
</script>

<template>
  <div class="cl" @keydown.stop>
    <div class="cl-l"><template v-for="(l, i) in levels" :key="l.t"><i v-if="i">many ↓</i><button type="button" :class="{ on: s.k === i }" :aria-pressed="s.k === i" @click="s.k = i">{{ l.t }}</button></template></div>
    <div class="cl-r" aria-live="polite">
      <h3>{{ levels[s.k].t }}: {{ levels[s.k].q }}</h3>
      <div><b>In computing</b><span>{{ levels[s.k].cs }}</span></div>
      <div class="home"><b>Building a house</b><span>{{ levels[s.k].home }}</span></div>
    </div>
  </div>
</template>

<style scoped>
.cl { display: grid; grid-template-columns: 250px 1fr; gap: 28px; }
.cl-l { display: flex; flex-direction: column; align-items: stretch; }
.cl-l i { font-size: 18px; font-style: normal; line-height: 1.35; text-align: center; }
.cl button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 15px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.cl-l button { padding: 7px 0; font-size: 21px; border-radius: 12px; }
.cl .on { background: var(--c-accent, #3730a3); color: #fff; }
.cl h3 { margin: 0; font-size: 26px; }
.cl-r { display: flex; flex-direction: column; gap: 16px; }
.cl-r div { display: flex; flex-direction: column; gap: 4px; min-height: 104px; padding: 14px 20px; font-size: 24px; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: #fff; }
.cl-r .home { border-color: var(--c-accent-2, #c2410c); }
.cl-r b { font-size: 20px; }
</style>
