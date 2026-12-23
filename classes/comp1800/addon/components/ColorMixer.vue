<script setup lang="ts">
// RGB color mixer for the Pixel class: red, green and blue sliders from 0 to
// 255 (plus the colors from the lecture's table as presets) show the color,
// the matching Pixel(r, g, b) code, getRed() / getGreen() / getBlue(), and the
// luminance gray value = int(.3 * R + .59 * G + .11 * B) as Pixel(v, v, v).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const PRESETS: [string, number, number, number][] = [
  ['Black', 0, 0, 0], ['Red', 255, 0, 0], ['Green', 0, 255, 0], ['Blue', 0, 0, 255], ['Orange', 255, 165, 0],
  ['Gray', 128, 128, 128], ['Cyan', 0, 255, 255], ['Magenta', 255, 0, 255], ['Yellow', 255, 255, 0], ['White', 255, 255, 255],
]
const s = useSyncedState('colormixer', { r: 255, g: 165, b: 0 })

const CH = [
  { key: 'r', label: 'Red', get: 'getRed()', color: '#dc2626' },
  { key: 'g', label: 'Green', get: 'getGreen()', color: '#16a34a' },
  { key: 'b', label: 'Blue', get: 'getBlue()', color: '#2563eb' },
] as const

function set(k: 'r' | 'g' | 'b', e: Event) { s[k] = Number((e.target as HTMLInputElement).value) }
function step(k: 'r' | 'g' | 'b', d: number) { s[k] = Math.min(255, Math.max(0, s[k] + d)) }
function preset(p: [string, number, number, number]) { s.r = p[1]; s.g = p[2]; s.b = p[3] }

const css = computed(() => `rgb(${s.r}, ${s.g}, ${s.b})`)
// Same floating-point order as the Python expression, so int() truncates the same way.
const lum = computed(() => Math.trunc(0.3 * s.r + 0.59 * s.g + 0.11 * s.b))
const grayCss = computed(() => `rgb(${lum.value}, ${lum.value}, ${lum.value})`)
const name = computed(() => PRESETS.find(p => p[1] === s.r && p[2] === s.g && p[3] === s.b)?.[0] ?? '')
const isGray = computed(() => s.r === s.g && s.g === s.b)

const message = computed(() => {
  const n = name.value ? `${name.value}: ` : ''
  const g = isGray.value
    ? `All three values are equal, so this is already a shade of gray${lum.value !== s.r ? `; the formula gives ${lum.value}, because .3 + .59 + .11 adds up to just under 1 in floating point and int() drops the fraction` : ''}.`
    : `Its gray is ${lum.value}: green counts most and blue least, because the eye is most sensitive to green.`
  return `${n}${n ? "red" : "Red"} ${s.r}, green ${s.g}, blue ${s.b}. ${g}`
})
</script>

<template>
  <div class="cm" @keydown.stop>
    <div class="cm-presets" role="group" aria-label="Colors from the table">
      <button
        v-for="p in PRESETS" :key="p[0]" type="button" class="cm-pre" :class="{ on: name === p[0] }"
        :aria-pressed="name === p[0]" @click="preset(p)"
      >
        <span class="sw" :style="{ background: `rgb(${p[1]}, ${p[2]}, ${p[3]})` }" />{{ p[0] }}
      </button>
    </div>

    <div class="cm-main">
      <div class="cm-sliders">
        <div v-for="c in CH" :key="c.key" class="cm-row">
          <span class="cm-lab" :style="{ color: c.color }">{{ c.label }}</span>
          <button type="button" class="cm-step" :aria-label="`Decrease ${c.label}`" @click="step(c.key, -1)">−</button>
          <input type="range" min="0" max="255" :value="s[c.key]" :aria-label="c.label" :style="{ accentColor: c.color }" @input="set(c.key, $event)">
          <button type="button" class="cm-step" :aria-label="`Increase ${c.label}`" @click="step(c.key, 1)">+</button>
          <span class="cm-num">{{ s[c.key] }}</span>
        </div>
        <div class="cm-code">
          <div>color = Pixel({{ s.r }}, {{ s.g }}, {{ s.b }})</div>
          <div v-for="c in CH" :key="c.key">color.{{ c.get }} <span class="arr">→</span> {{ s[c.key] }}</div>
        </div>
      </div>

      <div class="cm-swatches">
        <div class="cm-sw">
          <div class="big" :style="{ background: css }" />
          <span>color<br>Pixel({{ s.r }}, {{ s.g }}, {{ s.b }})</span>
        </div>
        <div class="cm-sw">
          <div class="big" :style="{ background: grayCss }" />
          <span>gray<br>Pixel({{ lum }}, {{ lum }}, {{ lum }})</span>
        </div>
        <div class="cm-formula">value = int(.3 * {{ s.r }} + .59 * {{ s.g }}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+ .11 * {{ s.b }}) = {{ lum }}</div>
      </div>
    </div>
    <p class="cm-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.cm { display: flex; flex-direction: column; gap: 10px; }
.cm-presets { display: flex; flex-wrap: wrap; gap: 6px; }
.cm-pre { display: inline-flex; align-items: center; gap: 6px; font: inherit; font-size: 18px; padding: 1px 10px 1px 4px; border-radius: 999px; border: 2px solid #cbd5e1; background: var(--c-paper, #fff); color: var(--c-ink, #0f172a); cursor: pointer; }
.cm-pre.on { border-color: var(--c-accent, #3730a3); outline: 2px solid var(--c-accent, #3730a3); }
.cm-pre .sw { width: 18px; height: 18px; border-radius: 50%; border: 1px solid #94a3b8; }
.cm-main { display: grid; grid-template-columns: 1fr 1.2fr; gap: 20px; align-items: start; }
.cm-sliders { display: flex; flex-direction: column; gap: 6px; }
.cm-row { display: flex; align-items: center; gap: 8px; }
.cm-lab { width: 64px; font-size: 19px; font-weight: 700; }
.cm-row input { flex: 1; }
.cm-step { font: inherit; font-size: 18px; width: 30px; padding: 0; border-radius: 6px; border: 2px solid #94a3b8; background: var(--c-paper, #fff); cursor: pointer; }
.cm-num { width: 44px; text-align: right; font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; }
.cm-code { margin-top: 6px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; line-height: 1.4; }
.cm-code .arr { color: var(--c-muted, #475569); }
.cm-swatches { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.cm-sw { display: flex; flex-direction: column; gap: 4px; align-items: center; }
.cm-sw .big { width: 100%; height: 110px; border-radius: 10px; border: 2px solid #94a3b8; }
.cm-sw span { font-family: var(--slidev-font-mono, monospace); font-size: 18px; text-align: center; }
.cm-formula { grid-column: 1 / 3; font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.cm-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 52px; }
</style>
