<script setup lang="ts">
// Mix one pixel from red, green and blue, one byte each.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const names = ['Red', 'Green', 'Blue']
const ink = ['#b91c1c', '#166534', '#1d4ed8']
const presets = [
  { t: 'Black', c: [0, 0, 0] }, { t: 'White', c: [255, 255, 255] }, { t: 'Yellow', c: [255, 255, 0] },
  { t: 'Purple', c: [128, 0, 128] }, { t: 'Orange', c: [255, 140, 0] }, { t: 'Gray', c: [128, 128, 128] },
]
const s = useSyncedState('rgb-mixer', { c: [255, 0, 0] })
const css = computed(() => `rgb(${s.c.join(', ')})`)
function set(i: number, e: Event) {
  const c = [...s.c]
  c[i] = Number((e.target as HTMLInputElement).value)
  s.c = c
}
</script>

<template>
  <div class="rg" @keydown.stop>
    <div class="rg-top">
      <div class="rg-px" :style="{ background: css }" role="img" :aria-label="`One pixel with red ${s.c[0]}, green ${s.c[1]}, blue ${s.c[2]}`" />
      <div class="rg-ch">
        <label v-for="(nm, i) in names" :key="nm"><b :style="{ color: ink[i] }">{{ nm }}</b><input type="range" min="0" max="255" :value="s.c[i]" :style="{ accentColor: ink[i] }" @input="set(i, $event)"><span class="num">{{ s.c[i] }}</span><code>{{ s.c[i].toString(2).padStart(8, '0') }}</code></label>
      </div>
    </div>
    <div class="rg-pre"><span>Try:</span><button v-for="p in presets" :key="p.t" type="button" @click="s.c = [...p.c]">{{ p.t }}</button></div>
    <p class="rg-msg" aria-live="polite">This pixel is red {{ s.c[0] }}, green {{ s.c[1] }}, blue {{ s.c[2] }}: <b>3 bytes = 24 bits</b>.</p>
  </div>
</template>

<style scoped>
.rg { display: flex; flex-direction: column; gap: 18px; }
.rg-top { display: grid; grid-template-columns: 190px 1fr; gap: 28px; align-items: center; }
.rg-px { height: 190px; border: 3px solid #0f172a; border-radius: 12px; }
.rg-ch { display: flex; flex-direction: column; gap: 22px; }
.rg-ch label { display: grid; grid-template-columns: 74px 1fr 50px 150px; gap: 14px; align-items: center; font-size: 22px; }
.rg-ch input { width: 100%; height: 26px; }
.rg-ch .num { text-align: right; font-weight: 700; }
.rg-ch code { font-size: 22px; }
.rg-pre { display: flex; align-items: center; gap: 10px; font-size: 21px; }
.rg button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.rg-msg { margin: 0 !important; font-size: 22px; }
</style>
