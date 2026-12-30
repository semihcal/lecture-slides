<script setup lang="ts">
// Operating systems over time, seen through the user interface: six eras to click.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const E = [
  ['1940s', 'No operating system', 'People loaded each program directly into the hardware.', 'You set switches and plug in cables.', '0 1 1 0 1 0 0 1'],
  ['1950s–60s', 'Batch systems', 'Programs ran one at a time from punched cards. Operators scheduled the jobs.', 'You hand in your cards and come back later.', 'job 1 | job 2 | job 3'],
  ['1970s–80s', 'Command line (CLI)', 'Users typed commands to talk to the operating system.', 'You type a command to open a folder.', '> cd Documents'],
  ['1980s–90s', 'Graphical interface (GUI)', 'Windows, icons and menus, used with a mouse.', 'You click a picture of the folder.', '[File]  [Edit]  [View]'],
  ['2000s–20s', 'Touch and mobile', 'Operating systems moved to phones and tablets.', 'You tap and swipe with your finger.', 'tap   swipe   pinch'],
  ['Future?', 'Voice, gesture or AI?', 'Nobody knows for sure. Maybe systems adapt to us.', 'You say what you want.', '“Open my homework.”'],
]
const s = useSyncedState('os-history', { i: 0 })
const c = computed(() => E[s.i])
</script>

<template>
  <div class="osh" @keydown.stop>
    <div class="ctl"><button v-for="(e, i) in E" :key="e[0]" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="s.i = i">{{ e[0] }}</button></div>
    <div class="osh-m" aria-live="polite">
      <div><h3>{{ c[1] }}</h3><p>{{ c[2] }}</p></div>
      <div class="osh-s">{{ c[4] }}</div>
    </div>
    <p class="say"><b>As a user:</b> {{ c[3] }}</p>
  </div>
</template>

<style scoped>
.osh { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ctl button { flex: 1; padding: 5px 6px; }
.osh-m { display: grid; grid-template-columns: 1.1fr 1fr; gap: 22px; align-items: center; min-height: 200px; padding: 16px 22px; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: #fff; }
.osh h3 { margin: 0 0 8px !important; font-size: 28px; color: var(--c-accent, #3730a3); }
.osh-m p { margin: 0 !important; font-size: 23px; line-height: 1.4; }
.osh-s { display: grid; place-items: center; height: 150px; border-radius: 12px; background: #0f172a; color: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 23px; white-space: pre; }
</style>
