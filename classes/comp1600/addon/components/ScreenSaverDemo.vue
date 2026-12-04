<script setup lang="ts">
// "Screen saver": 100 circles at random locations, with random radii from
// 0.02 to 0.1 and one of the 13 StdDraw preset colors (chosen with a switch
// on a random number from 0 to 12 in the Java version). New circles are made
// in the window that is clicked and synced.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const COLORS: [string, string][] = [
  ['BLACK', '#000000'], ['BLUE', '#0000ff'], ['CYAN', '#00ffff'], ['DARK_GRAY', '#404040'], ['GRAY', '#808080'],
  ['GREEN', '#00ff00'], ['LIGHT_GRAY', '#c0c0c0'], ['MAGENTA', '#ff00ff'], ['ORANGE', '#ffc800'], ['PINK', '#ffafaf'],
  ['RED', '#ff0000'], ['WHITE', '#ffffff'], ['YELLOW', '#ffff00'],
]
const r2 = (n: number) => Math.round(n * 1000) / 1000
const random100 = () => Array.from({ length: 100 }, () => [r2(Math.random()), r2(Math.random()), r2(0.02 + Math.random() * 0.08), Math.floor(Math.random() * 13)])
const s = useSyncedState('screensaver', { c: random100() }, { shareInitial: true })
function make() {
  s.c = random100()
}
const W = 300
</script>

<template>
  <div class="ss" @keydown.stop>
    <svg :viewBox="`0 0 ${W} ${W}`" class="ss-svg" role="img" aria-label="100 filled circles of random sizes and colors at random places">
      <rect width="300" height="300" fill="#fff" />
      <circle v-for="(c, k) in s.c" :key="k" :cx="c[0] * W" :cy="W - c[1] * W" :r="c[2] * W" :fill="COLORS[c[3]][1]" />
    </svg>
    <div class="ss-side">
      <button type="button" @click="make">
        Draw 100 new circles
      </button>
      <p class="ss-note">
        First circle: <code>filledCircle({{ s.c[0]?.[0] }}, {{ s.c[0]?.[1] }}, {{ s.c[0]?.[2] }})</code> in <code>{{ COLORS[s.c[0]?.[3] ?? 0][0] }}</code>.
      </p>
      <p class="ss-note">
        WHITE circles are drawn too: they just hide whatever is under them.
      </p>
    </div>
  </div>
</template>

<style scoped>
.ss { display: grid; grid-template-columns: 300px 1fr; gap: 20px; align-items: start; }
.ss-svg { width: 300px; height: 300px; border: 2px solid #94a3b8; }
.ss-side { display: flex; flex-direction: column; gap: 10px; }
.ss-side button { align-self: flex-start; font: inherit; font-size: 18px; padding: 4px 16px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-accent, #3730a3); color: #fff; cursor: pointer; }
.ss-note { margin: 0; font-size: 19px; }
.ss-note code { font-size: 18px !important; }
</style>
