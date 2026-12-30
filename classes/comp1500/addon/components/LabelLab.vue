<script setup lang="ts">
// A header drawn as a shipping label: each field answers one question. Used for TCP, IP and Ethernet.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

defineProps<{ name: string, data: string, fields: { q: string, v: string, say: string }[] }>()
const s = useSyncedState('label-lab', { k: -1 })
</script>

<template>
  <div class="lbl" @keydown.stop>
    <div class="lbl-b">
      <div class="lbl-h">{{ name }}</div>
      <div class="lbl-g"><button v-for="(f, i) in fields" :key="f.q" type="button" :class="{ on: s.k === i }" :aria-pressed="s.k === i" @click="s.k = i"><span>{{ f.q }}</span><b>{{ f.v }}</b></button></div>
      <div class="lbl-d">{{ data }}</div>
    </div>
    <p class="say" aria-live="polite">{{ s.k < 0 ? 'Every field answers one question. Click a field to see its name and its job.' : fields[s.k].say }}</p>
  </div>
</template>

<style scoped>
.lbl { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.lbl-b { border: 4px solid #0f172a; border-radius: 14px; overflow: hidden; background: #fff; }
.lbl-h { padding: 5px 18px; background: #0f172a; color: #fff; font-size: 21px; font-weight: 700; }
.lbl-g { display: grid; grid-template-columns: repeat(3, 1fr); }
.lbl-g button { display: flex; flex-direction: column; padding: 8px 16px; border: 1px solid #94a3b8; background: #fff; color: #0f172a; font: inherit; text-align: left; cursor: pointer; }
.lbl-g span { font-size: 19px; color: #475569; line-height: 1.4; }
.lbl-g b { font-family: var(--slidev-font-mono, monospace); font-size: 21px; line-height: 1.5; }
.lbl-g button:hover { background: #eef2ff; }
.lbl-g button.on { background: #fed7aa; } .lbl-g .on span { color: #0f172a; }
.lbl-d { padding: 11px 18px; background: #e0e7ff; font-size: 21px; font-weight: 600; text-align: center; }
</style>
