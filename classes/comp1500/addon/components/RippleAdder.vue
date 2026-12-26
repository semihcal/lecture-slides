<script setup lang="ts">
// A 4-bit adder: four 1-ADD circuits in a row, each passing its carry left.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('ripple-adder', { a: 5, b: 3 })
const bit = (v: number, i: number) => (v >> i) & 1
const X = (i: number) => 760 - i * 175 // center of box i; box 0 is on the right
const sub = ['₀', '₁', '₂', '₃', '₄']
const cells = computed(() => {
  let c = 0
  return [0, 1, 2, 3].map((i) => {
    const t = bit(s.a, i) + bit(s.b, i) + c, r = { i, a: bit(s.a, i), b: bit(s.b, i), c, s: t & 1, o: t >> 1 }
    c = r.o
    return r
  })
})
const col = (v: number) => (v ? '#c2410c' : '#64748b')
const wid = (v: number) => (v ? 5 : 3)
const b4 = (v: number, n = 4) => v.toString(2).padStart(n, '0')
</script>

<template>
  <div class="ra" @keydown.stop>
    <svg viewBox="0 0 900 312" role="img" aria-label="Four one-bit adders in a row. Each one passes its carry to the next one on the left.">
      <g v-for="c in cells" :key="c.i" fill="none">
        <path :d="`M${X(c.i) - 34} 58 V112`" :stroke="col(c.a)" :stroke-width="wid(c.a)" /><path :d="`M${X(c.i) + 34} 58 V112`" :stroke="col(c.b)" :stroke-width="wid(c.b)" />
        <path :d="`M${X(c.i)} 180 V236`" :stroke="col(c.s)" :stroke-width="wid(c.s)" />
        <path :d="c.i < 3 ? `M${X(c.i) - 58} 146 H${X(c.i) - 117}` : `M${X(3) - 58} 146 H70 V236`" :stroke="col(c.o)" :stroke-width="wid(c.o)" />
        <rect :x="X(c.i) - 58" y="112" width="116" height="68" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
        <g stroke="none" fill="#0f172a" text-anchor="middle" style="font-size: 21px; font-weight: 700"><text :x="X(c.i)" y="153" style="font-size: 23px; font-weight: 700">1-ADD</text><text :x="X(c.i) - 34" y="15">a{{ sub[c.i] }}</text><text :x="X(c.i) + 34" y="15">b{{ sub[c.i] }}</text><text :x="X(c.i)" y="298">s{{ sub[c.i] }}</text><text :x="c.i < 3 ? X(c.i) - 87 : 118" y="134" :fill="col(c.o)">{{ c.o }}</text></g>
        <BitTap :x="X(c.i) - 34" :y="40" :w="54" :v="c.a" @flip="s.a ^= 1 << c.i" /><BitTap :x="X(c.i) + 34" :y="40" :w="54" :v="c.b" @flip="s.b ^= 1 << c.i" />
        <BitTap out :x="X(c.i)" :y="256" :v="c.s" />
      </g>
      <path d="M818 146 H848" stroke="#64748b" stroke-width="3" /><g fill="#0f172a" text-anchor="middle" style="font-size: 21px; font-weight: 700"><text x="862" y="154">0</text><text x="70" y="298">s₄</text><text x="858" y="184" style="font-size: 18px; font-weight: 400">carry in</text></g>
      <BitTap out :x="70" :y="256" :v="cells[3].o" />
    </svg>
    <p aria-live="polite"><code>{{ b4(s.a) }} + {{ b4(s.b) }} = {{ b4(s.a + s.b, 5) }}</code> &nbsp; {{ s.a }} + {{ s.b }} = <b>{{ s.a + s.b }}</b></p>
  </div>
</template>

<style scoped>
.ra { display: flex; flex-direction: column; gap: 14px; }
.ra svg { display: block; width: 100%; }
.ra p { margin: 0 !important; font-size: 25px; text-align: center; }
.ra code { font-size: 25px; }
</style>
