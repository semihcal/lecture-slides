<script setup lang="ts">
// One bit inside an <svg>: a box to click (an input) or a circle (an output).
// (x, y) is the center. Orange means 1.
withDefaults(defineProps<{ x: number, y: number, v: number, label?: string, w?: number, out?: boolean }>(), { w: 80 })
const emit = defineEmits<{ flip: [] }>()
</script>

<template>
  <g v-if="out" text-anchor="middle">
    <circle :cx="x" :cy="y" r="20" :fill="v ? '#c2410c' : '#fff'" :stroke="v ? '#c2410c' : '#64748b'" stroke-width="3" />
    <text :x="x" :y="y + 8" style="font-size: 23px; font-weight: 700" :style="{ fill: v ? '#fff' : '#0f172a' }">{{ v }}</text>
  </g>
  <g v-else class="bit-tap" role="button" tabindex="0" :aria-label="`Input ${label ?? ''} is ${v}. Change it.`" text-anchor="middle" @click="emit('flip')" @keydown.enter="emit('flip')">
    <rect :x="x - w / 2" :y="y - 19" :width="w" height="38" rx="9" :fill="v ? '#c2410c' : '#fff'" :stroke="v ? '#c2410c' : '#64748b'" stroke-width="3" />
    <text :x="x" :y="y + 8" style="font-size: 21px; font-weight: 700" :style="{ fill: v ? '#fff' : '#0f172a' }">{{ label ? `${label} = ${v}` : v }}</text>
  </g>
</template>

<style scoped>
.bit-tap { cursor: pointer; outline: none; }
.bit-tap:focus-visible rect { stroke: #0f172a; stroke-width: 5; }
</style>
