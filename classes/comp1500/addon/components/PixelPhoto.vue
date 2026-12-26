<script setup lang="ts">
// A photo sampled on grids from 8 x 8 to 256 x 256. Each cell is the average
// color of that part of the photo. Photo: NASA (public domain).
import { computed, onMounted, ref, watch } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'
import photo from '../assets/blue-marble.jpg'

const sizes = [8, 16, 32, 64, 256]
const s = useSyncedState('pixel-photo', { k: 0 })
const n = computed(() => sizes[s.k])
const cv = ref<HTMLCanvasElement>()
const img = new Image()

function shrink(size: number) {
  // Halve step by step so that every cell averages all the colors in it.
  let from: CanvasImageSource = img
  for (let w = 256; w >= size; w /= 2) {
    const c = document.createElement('canvas')
    c.width = c.height = w
    c.getContext('2d')!.drawImage(from, 0, 0, w, w)
    from = c
  }
  return from
}
function draw() {
  const g = cv.value?.getContext('2d')
  if (!g || !img.complete || !img.naturalWidth) return
  g.imageSmoothingEnabled = false
  g.drawImage(shrink(n.value), 0, 0, 512, 512)
}
onMounted(() => {
  img.onload = draw
  img.src = photo
})
watch(n, draw)
</script>

<template>
  <div class="pp" @keydown.stop>
    <canvas ref="cv" width="512" height="512" role="img" :aria-label="`A photo shown with ${n} by ${n} pixels`" />
    <div>
      <b>Grid (resolution)</b>
      <div class="pp-btn"><button v-for="(z, k) in sizes" :key="z" type="button" :class="{ on: s.k === k }" :aria-pressed="s.k === k" @click="s.k = k">{{ z }} × {{ z }}</button></div>
      <div class="pp-out" aria-live="polite">
        <p><b>{{ (n * n).toLocaleString('en-US') }}</b> pixels</p>
        <p>{{ s.k === 0 ? 'What do you think this is?' : s.k < 3 ? 'More samples, more detail.' : s.k === 3 ? 'Earth, seen from space!' : 'Now the squares are too small to notice.' }}</p>
      </div>
      <!-- The credit names the subject, so it appears with the answer. -->
      <p v-if="s.k >= 3" class="pp-cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:The_Blue_Marble_(remastered).jpg" target="_blank">NASA, Apollo 17</a>, public domain</p>
    </div>
  </div>
</template>

<style scoped>
.pp { display: grid; grid-template-columns: 330px 1fr; gap: 28px; align-items: center; font-size: 22px; }
.pp canvas { width: 330px; height: 330px; border-radius: 12px; }
.pp-btn { display: flex; flex-wrap: wrap; gap: 10px; margin: 8px 0 16px; }
.pp button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.pp button.on { background: var(--c-accent, #3730a3); color: #fff; }
.pp-out { padding: 10px 18px; border-left: 5px solid var(--c-accent-2, #c2410c); background: #fff7ed; }
.pp-out p { margin: 0 !important; font-size: 22px; line-height: 1.4; }
.pp-cred { margin: 14px 0 0 !important; font-size: 18px !important; }
</style>
