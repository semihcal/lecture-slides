<script setup lang="ts">
// One gate symbol for use inside an <svg>. (x, y) is the top left corner, k a
// scale. At k = 1 the body is 44 high; inputs at y + 11 and y + 33 (NOT: y + 22),
// output at y + 22. Output tips: AND x + 50, OR and XOR x + 56, NOT x + 48,
// NAND x + 62, NOR x + 68. The extra line of XOR starts at x - 9.
withDefaults(defineProps<{ type: 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR', x: number, y: number, on?: boolean, k?: number }>(), { k: 1 })
const and = 'M0 0 H28 A22 22 0 0 1 28 44 H0 Z', or = 'M0 0 Q36 0 56 22 Q36 44 0 44 Q14 22 0 0 Z'
const body = { AND: and, OR: or, NOT: 'M0 3 L36 22 L0 41 Z', NAND: and, NOR: or, XOR: or }
const bubble = { AND: 0, OR: 0, NOT: 42, NAND: 56, NOR: 62, XOR: 0 }
</script>

<template>
  <g :transform="`translate(${x} ${y}) scale(${k})`" :fill="on ? '#fed7aa' : '#eef2ff'" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round">
    <path :d="body[type]" />
    <path v-if="type === 'XOR'" d="M-9 0 Q5 22 -9 44" fill="none" />
    <circle v-if="bubble[type]" :cx="bubble[type]" cy="22" r="6" />
  </g>
</template>
