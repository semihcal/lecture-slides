<script setup lang="ts">
// A decade as cards: click a year to read what happened, in plain words.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ name: string; events: { y: string; t: string; say: string }[] }>()
const s = useSyncedState(`event-cards-${props.name}`, { i: -1 })
</script>

<template>
  <div class="evc" @keydown.stop>
    <div class="evc-g"><button v-for="(e, i) in events" :key="e.y + e.t" type="button" :class="{ sel: s.i === i }" :aria-pressed="s.i === i" @click="s.i = i"><b>{{ e.y }}</b><span>{{ e.t }}</span></button></div>
    <p class="say" aria-live="polite"><template v-if="s.i < 0">Click a card to find out what happened.</template><template v-else><b>{{ events[s.i].y }}:</b> {{ events[s.i].say }}</template></p>
  </div>
</template>

<style scoped>
.evc { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.evc-g { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.evc-g button { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 2px; min-height: 104px; padding: 8px 6px; font: inherit; line-height: 1.25; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; color: #0f172a; cursor: pointer; }
.evc-g b { font-size: 24px; color: var(--c-accent, #3730a3); } .evc-g span { font-size: 20px; }
.evc-g .sel { border: 3px solid var(--c-accent-2, #c2410c); background: #fed7aa; } .evc-g .sel b { color: #9a3412; }
.evc .say { min-height: 76px; }
</style>
