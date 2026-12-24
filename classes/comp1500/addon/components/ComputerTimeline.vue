<script setup lang="ts">
// Five early machines on a timeline; click one to see how it worked and why
// it mattered. The drawings are simple original sketches.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const machines = [
  { year: '1822', name: 'Difference Engine', kind: 'Mechanical', how: 'Charles Babbage designed gears and wheels to calculate number tables without human mistakes.', why: 'It showed that a machine could follow steps. The full-size engine was never finished in his lifetime.' },
  { year: '1890', name: 'Punched cards', kind: 'Mechanical and electric', how: 'Herman Hollerith stored each person’s answers as holes in a card. A machine counted the holes.', why: 'It counted the 1890 U.S. Census months ahead of schedule. Data became something machines could read.' },
  { year: '1943', name: 'Colossus', kind: 'Electronic', how: 'It used vacuum tubes and read coded messages from fast paper tape.', why: 'It helped Britain break German codes in World War II, and stayed secret until the 1970s.' },
  { year: '1945', name: 'ENIAC', kind: 'Electronic', how: 'It used about 18,000 vacuum tubes. Six women programmed it with cables and switches.', why: 'It did 5,000 additions per second and could be set up for many different problems.' },
  { year: '1951', name: 'UNIVAC', kind: 'Electronic', how: 'It kept its program in memory and used magnetic tape for data.', why: 'It was built for business and government offices, not just the military. On TV in 1952 it predicted who would win the U.S. election.' },
]
const s = useSyncedState('timeline', { on: 0 })
const m = computed(() => machines[s.on])
</script>

<template>
  <div class="ct" @keydown.stop>
    <div class="ct-line" role="group" aria-label="Machines, oldest first">
      <button v-for="(x, i) in machines" :key="x.name" type="button" :class="{ on: s.on === i }" :aria-pressed="s.on === i" @click="s.on = i">
        <b>{{ x.year }}</b><span>{{ x.name }}</span>
      </button>
    </div>
    <div class="ct-panel" aria-live="polite">
      <svg viewBox="0 0 160 160" aria-hidden="true" fill="none" stroke="#3730a3" stroke-width="5">
        <g v-if="s.on === 0">
          <circle cx="62" cy="66" r="36" stroke-width="14" stroke-dasharray="11 7.85" /><circle cx="62" cy="66" r="29" fill="#eef2ff" /><circle cx="62" cy="66" r="7" />
          <g stroke="#c2410c"><circle cx="116" cy="116" r="24" stroke-width="12" stroke-dasharray="9 6.1" /><circle cx="116" cy="116" r="18" fill="#fff7ed" /><circle cx="116" cy="116" r="5" /></g>
        </g>
        <g v-else-if="s.on === 1">
          <path d="M30 34 H146 V126 H14 V50 Z" fill="#fff7ed" stroke="#c2410c" />
          <g fill="#3730a3" stroke="none"><rect v-for="(p, k) in [[36, 50], [60, 74], [60, 98], [84, 50], [108, 98], [124, 74], [84, 98], [36, 98]]" :key="k" :x="p[0]" :y="p[1]" width="8" height="15" /></g>
        </g>
        <g v-else-if="s.on === 2">
          <circle cx="44" cy="50" r="26" fill="#eef2ff" /><circle cx="116" cy="50" r="26" fill="#eef2ff" /><circle cx="44" cy="50" r="5" /><circle cx="116" cy="50" r="5" />
          <path d="M18 50 V110 H142 V50" stroke="#c2410c" stroke-width="16" /><path d="M18 60 V110 H142 V60" stroke="#fff" stroke-width="6" stroke-dasharray="6 8" />
        </g>
        <g v-else-if="s.on === 3">
          <rect x="12" y="20" width="136" height="120" rx="8" fill="#eef2ff" />
          <g fill="#fff" stroke-width="3"><circle v-for="k in 8" :key="k" :cx="32 + ((k - 1) % 4) * 32" :cy="42 + Math.floor((k - 1) / 4) * 74" r="9" /></g>
          <path d="M32 42 C40 100 90 60 96 116 M64 42 C64 90 128 70 128 116 M128 42 C120 90 40 70 32 116" stroke="#c2410c" stroke-width="4" />
        </g>
        <g v-else>
          <rect x="28" y="12" width="104" height="136" rx="8" fill="#eef2ff" />
          <g stroke="#c2410c"><circle cx="58" cy="48" r="19" fill="#fff7ed" /><circle cx="102" cy="48" r="19" fill="#fff7ed" /><path d="M39 48 L70 104 H90 L121 48" /></g>
          <circle cx="58" cy="48" r="4" /><circle cx="102" cy="48" r="4" /><path d="M46 126 H114" />
        </g>
      </svg>
      <div>
        <p class="ct-name"><b>{{ m.name }}</b> <span>{{ m.kind }}</span></p>
        <p><b>How it worked:</b> {{ m.how }}</p>
        <p><b>Why it mattered:</b> {{ m.why }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ct-line { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }
.ct-line::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #94a3b8; }
.ct-line button { position: relative; display: flex; flex-direction: column; align-items: center; font: inherit; line-height: 1.25; padding: 8px 4px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; color: var(--c-ink, #0f172a); cursor: pointer; }
.ct-line button b { font-size: 24px; color: var(--c-accent, #3730a3); }
.ct-line button span { font-size: 18px; white-space: nowrap; }
.ct-line button.on { background: var(--c-accent, #3730a3); color: #fff; }
.ct-line button.on b { color: #fff; }
.ct-panel { display: grid; grid-template-columns: 170px 1fr; gap: 28px; align-items: center; margin-top: 20px; min-height: 256px; padding: 14px 26px; border: 2px solid #cbd5e1; border-radius: 16px; background: #fff; }
.ct-panel p { font-size: 22px; }
.ct-panel .ct-name { font-size: 27px; }
.ct-name span { margin-left: 10px; padding: 1px 12px; font-size: 18px; font-weight: 700; border: 2px solid var(--c-accent-2, #c2410c); border-radius: 999px; color: var(--c-accent-2, #c2410c); }
</style>
