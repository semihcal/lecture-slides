<script setup lang="ts">
// A process of size 20 and three gaps (10, 12, 15): one piece, move the others, or cut into pages.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type B = [string, number, string]
const M: { n: string, b: B[], say: string }[] = [
  { n: 'In one piece', b: [['A', 15, 'p'], ['free 10', 10, 'f'], ['B', 15, 'p'], ['free 12', 12, 'f'], ['C', 15, 'p'], ['free 15', 15, 'f']], say: 'It does not fit. The largest gap is only 15.' },
  { n: 'Move the others', b: [['A', 15, 'p'], ['B', 15, 'p'], ['C', 15, 'p'], ['New: 20', 20, 'n'], ['free 17', 17, 'f']], say: 'It fits. But moving everybody takes a lot of time. No fun!' },
  { n: 'Cut it into pages', b: [['A', 15, 'p'], ['5', 5, 'n'], ['5', 5, 'n'], ['B', 15, 'p'], ['5', 5, 'n'], ['5', 5, 'n'], ['', 2, 'f'], ['C', 15, 'p'], ['free 15', 15, 'f']], say: 'Four small pieces fit into the gaps. Nobody has to move!' },
]
const s = useSyncedState('gap-lab', { m: 0 })
</script>

<template>
  <div class="gpl" @keydown.stop>
    <div class="gpl-n"><div>New process: size 20</div><span>Free space: 10 + 12 + 15 = 37</span></div>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.n" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i">{{ m.n }}</button></div>
    <div class="gpl-b" role="img" :aria-label="`Memory: ${M[s.m].b.map(b => b[0] || 'free 2').join(', ')}`"><div v-for="(b, i) in M[s.m].b" :key="i" :class="b[2]" :style="{ width: `${b[1] * 10.5}px` }">{{ b[0] }}</div></div>
    <p class="say" aria-live="polite">{{ M[s.m].say }}</p>
  </div>
</template>

<style scoped>
.gpl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.gpl { gap: 22px; }
.gpl-n { display: flex; align-items: center; gap: 26px; font-size: 22px; }
.gpl-n div { width: 260px; padding: 12px 0; text-align: center; font-weight: 700; border: 3px solid #c2410c; border-radius: 6px; background: #fed7aa; }
.gpl-b { display: flex; width: 865px; height: 88px; border: 2px solid #0f172a; }
.gpl-b > div { flex: none; display: grid; place-items: center; font-size: 21px; font-weight: 700; border-right: 2px solid #0f172a; }
.gpl-b > div:last-child { border-right: 0; }
.gpl .p { background: #c7d2fe; } .gpl .n { background: #fed7aa; } .gpl .f { background: #fff; font-weight: 400; }
</style>
