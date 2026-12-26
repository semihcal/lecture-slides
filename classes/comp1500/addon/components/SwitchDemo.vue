<script setup lang="ts">
// A transistor as a switch: power on the control line closes it. Simplified.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'
const s = useSyncedState('switch-demo', { on: false })
</script>

<template>
  <div class="sw" @keydown.stop>
    <svg viewBox="0 0 610 330" role="img" :aria-label="s.on ? 'The control line has power, the switch is closed and the lamp is on' : 'The control line has no power, the switch is open and the lamp is off'">
      <g fill="none" stroke-width="7" stroke-linecap="round" :stroke="s.on ? '#c2410c' : '#94a3b8'">
        <path d="M400 44 V62" /><path d="M400 118 V160" /><path d="M400 232 V292" /><path :d="s.on ? 'M400 160 V232' : 'M400 160 L452 222'" stroke="#0f172a" />
        <path d="M206 196 H350" stroke-dasharray="1 14" />
      </g>
      <rect x="335" y="140" width="146" height="112" rx="14" fill="none" stroke="#3730a3" stroke-width="3" stroke-dasharray="9 7" />
      <circle cx="400" cy="90" r="28" :fill="s.on ? '#fde047' : '#e2e8f0'" stroke="#0f172a" stroke-width="3" />
      <path d="M382 72 L418 108 M418 72 L382 108" stroke="#0f172a" stroke-width="3" />
      <circle cx="400" cy="160" r="6" fill="#0f172a" /><circle cx="400" cy="232" r="6" fill="#0f172a" />
      <path d="M376 296 H424 M384 306 H416 M392 316 H408" stroke="#0f172a" stroke-width="4" />
      <g style="font-size: 21px; fill: #0f172a; font-weight: 600"><text x="400" y="30" text-anchor="middle">Power</text><text x="440" y="97">Lamp</text><text x="492" y="190">Transistor</text><text x="12" y="150">Control line</text></g>
      <rect x="12" y="166" width="190" height="60" rx="12" :fill="s.on ? '#c2410c' : '#fff'" stroke="#c2410c" stroke-width="3" />
      <text x="107" y="205" text-anchor="middle" style="font-size: 26px; font-weight: 700" :style="{ fill: s.on ? '#fff' : '#0f172a' }">{{ s.on ? '1: power' : '0: no power' }}</text>
    </svg>
    <div class="sw-r">
      <button type="button" :class="{ on: s.on }" @click="s.on = !s.on">{{ s.on ? 'Turn control off' : 'Turn control on' }}</button>
      <p aria-live="polite">{{ s.on ? 'The switch is closed. Electricity flows and the lamp is on.' : 'The switch is open. No electricity flows and the lamp is off.' }}</p>
    </div>
  </div>
</template>

<style scoped>
.sw { display: grid; grid-template-columns: 1.7fr 1fr; gap: 26px; align-items: center; }
.sw svg { width: 100%; overflow: visible; }
.sw button { font: inherit; font-size: 20px; font-weight: 600; padding: 4px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.sw button.on { background: var(--c-accent, #3730a3); color: #fff; }
.sw p { margin: 16px 0 0 !important; font-size: 23px; line-height: 1.4; }
</style>
