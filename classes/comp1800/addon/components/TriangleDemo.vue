<script setup lang="ts">
// Steps through drawTriangle(yertle, p1, p2, p3) one line at a time:
// up(), goto(p1), down(), goto(p2), goto(p3), goto(p1). Shows the pen state,
// the turtle's position and the lines drawn so far (week11-2).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

type P = [number, number]
const P1: P = [-200, -150]
const P2: P = [200, -150]
const P3: P = [0, 180]
const LINES = [
  { code: 'yertle.up()', msg: 'up() lifts the tail, so the turtle can move without drawing.' },
  { code: 'yertle.goto(p1)', msg: 'goto(p1) moves the turtle to the first corner, [-200, -150]. The tail is up, so no line is drawn.' },
  { code: 'yertle.down()', msg: 'down() puts the tail down: from now on, every move draws a line.' },
  { code: 'yertle.goto(p2)', msg: 'goto(p2) draws the first side, from p1 to p2, [200, -150].' },
  { code: 'yertle.goto(p3)', msg: 'goto(p3) draws the second side, from p2 to p3, [0, 180].' },
  { code: 'yertle.goto(p1)', msg: 'goto(p1) draws the third side, back to p1. The triangle is closed, and the turtle ends where it started drawing.' },
]
const s = useSyncedState('triangledemo', { step: 0 })

const state = computed(() => {
  let pos: P = [0, 0]
  let down = true
  const segs: [P, P][] = []
  for (let i = 0; i < s.step; i++) {
    const c = LINES[i].code
    if (c.endsWith('up()')) down = false
    else if (c.endsWith('down()')) down = true
    else {
      const t = c.includes('p1') ? P1 : c.includes('p2') ? P2 : P3
      if (down) segs.push([pos, t])
      pos = t
    }
  }
  return { pos, down, segs }
})
const sx = (p: P) => p[0]
const sy = (p: P) => -p[1]
const message = computed(() => (s.step === 0 ? 'The turtle starts at (0, 0) with its tail down. Click Next line.' : LINES[s.step - 1].msg))
</script>

<template>
  <div class="tri" @keydown.stop>
    <div class="tri-left">
      <pre class="tri-code"><code><span class="ln">1</span>def drawTriangle(yertle, p1, p2, p3):
<span v-for="(l, i) in LINES" :key="i" :class="{ cur: s.step === i + 1, done: s.step > i + 1 }"><span class="ln">{{ i + 2 }}</span>    {{ l.code }}
</span></code></pre>
      <div class="tri-btns">
        <button type="button" :disabled="s.step >= LINES.length" @click="s.step++">Next line ▶</button>
        <button type="button" :disabled="s.step === 0" @click="s.step--">◀ Back</button>
        <button type="button" :disabled="s.step === 0" @click="s.step = 0">Start over</button>
      </div>
      <p class="tri-pen">Tail: <b :class="state.down ? 'dn' : 'upc'">{{ state.down ? 'down (draws)' : 'up (no drawing)' }}</b> · position <code>({{ state.pos[0] }}, {{ state.pos[1] }})</code></p>
    </div>
    <svg viewBox="-250 -215 500 400" class="tri-svg" role="img" :aria-label="`${state.segs.length} sides drawn`">
      <line x1="-240" y1="0" x2="240" y2="0" stroke="#e2e8f0" stroke-width="2" />
      <line x1="0" y1="-205" x2="0" y2="175" stroke="#e2e8f0" stroke-width="2" />
      <g style="font-size: 20px" fill="#64748b">
        <circle :cx="sx(P1)" :cy="sy(P1)" r="5" fill="#94a3b8" /><text :x="sx(P1) - 10" :y="sy(P1) + 28">p1</text>
        <circle :cx="sx(P2)" :cy="sy(P2)" r="5" fill="#94a3b8" /><text :x="sx(P2) - 14" :y="sy(P2) + 28">p2</text>
        <circle :cx="sx(P3)" :cy="sy(P3)" r="5" fill="#94a3b8" /><text :x="sx(P3) + 12" :y="sy(P3) - 6">p3</text>
      </g>
      <line v-for="(g, i) in state.segs" :key="i" :x1="sx(g[0])" :y1="sy(g[0])" :x2="sx(g[1])" :y2="sy(g[1])" stroke="var(--c-accent, #3730a3)" stroke-width="5" stroke-linecap="round" />
      <circle :cx="sx(state.pos)" :cy="sy(state.pos)" r="11" :fill="state.down ? '#16a34a' : '#fff'" stroke="#16a34a" stroke-width="4" />
    </svg>
    <p class="tri-msg" aria-live="polite">{{ message }}</p>
  </div>
</template>

<style scoped>
.tri { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 8px 24px; font-size: 18px; }
.tri-code { margin: 0; font-size: 18px; line-height: 1.5; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; }
.tri-code .ln { display: inline-block; width: 1.6em; color: #94a3b8; }
.tri-code .cur { background: #fef3c7; outline: 2px solid #d97706; border-radius: 3px; }
.tri-code .done { color: #64748b; }
.tri-btns { display: flex; gap: 8px; margin-top: 10px; }
.tri-btns button { font-size: 18px; padding: 2px 14px; border: 2px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; font-weight: 700; }
.tri-btns button:disabled { opacity: 0.45; cursor: default; }
.tri-pen { margin: 10px 0 0; }
.tri-pen .dn { color: #047857; }
.tri-pen .upc { color: #c2410c; }
.tri-svg { width: 100%; max-height: 330px; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; }
.tri-msg { grid-column: 1 / -1; margin: 0; min-height: 2.6em; font-size: 20px; }
</style>
