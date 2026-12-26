<script setup lang="ts">
// Eight switches with place values 128 to 1: turn bits on and read the sum.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const goals = [5, 19, 100]
const s = useSyncedState('bit-switches', { v: 0, g: 0 })
const places = [128, 64, 32, 16, 8, 4, 2, 1]
const on = (p: number) => (s.v & p) > 0
const sum = computed(() => places.filter(on).join(' + ') || '0')
</script>

<template>
  <div class="bs" @keydown.stop>
    <div class="bs-ctl"><span>Can you make</span><button v-for="(x, k) in goals" :key="x" type="button" class="pill" :class="{ on: s.g === k }" :aria-pressed="s.g === k" @click="s.g = k; s.v = 0">{{ x }}</button><span>? Click the bits.</span></div>
    <div class="bs-row">
      <div v-for="(p, i) in places" :key="p">
        <div class="pw">2<sup>{{ 7 - i }}</sup></div><div class="pl">{{ p }}</div>
        <button type="button" class="bit" :class="{ on: on(p) }" :aria-pressed="on(p)" :aria-label="`Bit worth ${p}`" @click="s.v ^= p">{{ on(p) ? 1 : 0 }}</button>
      </div>
    </div>
    <p class="bs-sum" aria-live="polite">{{ sum }}<template v-if="s.v"> = <b>{{ s.v }}</b></template><span v-if="s.v === goals[s.g]" class="ok"> Yes! You made {{ s.v }}.</span></p>
  </div>
</template>

<style scoped>
.bs { display: flex; flex-direction: column; gap: 22px; }
.bs-ctl { display: flex; align-items: center; gap: 10px; font-size: 23px; }
.bs button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.bs button.on { background: var(--c-accent, #3730a3); color: #fff; }
.bs-row { display: grid; grid-template-columns: repeat(8, 1fr); gap: 12px; text-align: center; }
.pw { font-size: 20px; }
.pl { margin-bottom: 8px; font-size: 26px; font-weight: 700; color: var(--c-accent-2, #c2410c); }
.bs button.bit { width: 100%; height: 92px; padding: 0; font-family: var(--slidev-font-mono, monospace); font-size: 48px; font-weight: 700; border-width: 3px; border-radius: 12px; }
.bs-sum { margin: 0 !important; min-height: 40px; font-size: 28px; }
.ok { font-weight: 700; color: #166534; }
</style>
