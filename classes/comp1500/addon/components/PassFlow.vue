<script setup lang="ts">
// The flowcharts of assembler pass 1 and pass 2: choose a line of code and see its path light up.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ pass?: 1 | 2 }>(), { pass: 1 })
type N = [string, number, number, number, number, string, string] // id, cx, cy, w, h, kind, text
const F: Record<number, { h: number, nodes: N[], edges: [string, string][], words: [string, number, number][], ex: [string, string, string][] }> = {
  1: {
    h: 352,
    nodes: [['S', 85, 45, 150, 50, 'pill', 'Counter = 0'], ['N', 275, 45, 170, 50, 'box', 'Get next line'], ['E', 480, 45, 180, 82, 'q', 'Is it .END?'], ['Z', 725, 45, 220, 50, 'pill', 'Go on to pass 2'], ['L', 480, 165, 180, 82, 'q', 'A label?'], ['C', 215, 165, 230, 50, 'box', 'Add 1 to counter'], ['T', 480, 285, 210, 82, 'q', 'In the table?'], ['V', 215, 285, 230, 50, 'box', 'Save the label'], ['X', 737, 285, 230, 50, 'err', 'Error: used twice']],
    edges: [['SN', 'M160 45 H190'], ['NE', 'M360 45 H390'], ['EZ', 'M570 45 H615'], ['EL', 'M480 86 V124'], ['LC', 'M390 165 H330'], ['LT', 'M480 206 V244'], ['TV', 'M375 285 H330'], ['VC', 'M215 260 V190'], ['CN', 'M215 140 V70'], ['TX', 'M585 285 H622'], ['XC', 'M737 310 V342 H50 V165 H100']],
    words: [['Yes', 592, 34], ['No', 504, 112], ['No', 360, 154], ['Yes', 506, 232], ['No', 352, 274], ['Yes', 601, 274]],
    ex: [['DONE: OUT Y', 'N NE E EL L LT T TV V VC C CN', 'A new label: save it with the counter, then count the line.'], ['LOAD X', 'N NE E EL L LC C CN', 'No label at the front: only count the line.'], ['DONE: HALT', 'N NE E EL L LT T TX X XC C CN', 'DONE is already in the table. Two places cannot share a name.'], ['.END', 'N NE E EZ Z', 'The end: every label has an address now.']],
  },
  2: {
    h: 360,
    nodes: [['S', 88, 42, 172, 44, 'pill', 'New object file'], ['N', 280, 42, 150, 44, 'box', 'Get next line'], ['E', 470, 42, 150, 66, 'q', '.END?'], ['Z', 734, 42, 224, 44, 'pill', 'Close the file: done'], ['D', 470, 122, 150, 66, 'q', '.DATA?'], ['K', 734, 122, 224, 44, 'box', 'Save it in binary'], ['O', 470, 206, 230, 70, 'q', 'Op code found?'], ['P', 734, 206, 224, 44, 'err', 'Error: use 1111'], ['A', 470, 292, 230, 70, 'q', 'Address found?'], ['Q', 734, 292, 224, 44, 'err', 'Error: use 000…000'], ['B', 175, 292, 240, 44, 'box', 'Build the instruction'], ['W', 175, 175, 240, 44, 'box', 'Write it to the file']],
    edges: [['SN', 'M174 42 H205'], ['NE', 'M355 42 H395'], ['EZ', 'M545 42 H622'], ['ED', 'M470 75 V89'], ['DK', 'M545 122 H622'], ['KN', 'M846 122 H860 V6 H280 V20'], ['DO', 'M470 155 V171'], ['OP', 'M585 206 H622'], ['OA', 'M470 241 V257'], ['PA', 'M734 228 V247 H474'], ['AB', 'M355 292 H295'], ['AQ', 'M585 292 H622'], ['QB', 'M734 314 V350 H175 V314'], ['BW', 'M175 270 V197'], ['WN', 'M175 153 V100 H280 V64']],
    words: [['Yes', 580, 31], ['No', 496, 89], ['Yes', 580, 111], ['No', 496, 171], ['No', 602, 197], ['Yes', 440, 256], ['Yes', 326, 281], ['No', 602, 283]],
    ex: [['LOAD X', 'N NE E ED D DO O OA A AB B BW W WN', 'Both found: join the two parts and write 16 bits.'], ['X: .DATA 0', 'N NE E ED D DK K KN', 'Data: no op code to look up, only a number.'], ['LAOD X', 'N NE E ED D DO O OP P PA A AB B BW W WN', 'LAOD is not in the op code table. Print an error and go on.'], ['LOAD Z', 'N NE E ED D DO O OA A AQ Q QB B BW W WN', 'Nobody defined Z. Print an error and go on.'], ['.END', 'N NE E EZ Z', 'The end: the object file is complete.']],
  },
}
const G = F[props.pass]
const s = useSyncedState(`pass-flow-${props.pass}`, { e: -1 })
const on = computed(() => (s.e < 0 ? [] : G.ex[s.e][1].split(' ')))
</script>

<template>
  <div class="fl" @keydown.stop>
    <div class="ctl"><button v-for="(x, i) in G.ex" :key="x[0]" type="button" :class="{ on: s.e === i }" :aria-pressed="s.e === i" @click="s.e = i">{{ x[0] }}</button></div>
    <svg :viewBox="`0 0 868 ${G.h}`" role="img" :aria-label="`Flowchart of assembler pass ${pass}`">
      <defs><marker v-for="c in ['#475569', '#c2410c']" :id="`fl${pass}${c.slice(1)}`" :key="c" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0 0 L10 5 L0 10 z" :fill="c" /></marker></defs>
      <path v-for="[id, d] in G.edges" :key="id" :d="d" fill="none" :stroke="on.includes(id) ? '#c2410c' : '#475569'" :stroke-width="on.includes(id) ? 5 : 2.5" :marker-end="`url(#fl${pass}${on.includes(id) ? 'c2410c' : '475569'})`" />
      <g v-for="[id, x, y, w, h, kind, text] in G.nodes" :key="id">
        <path v-if="kind === 'q'" :d="`M${x - w / 2} ${y} L${x} ${y - h / 2} L${x + w / 2} ${y} L${x} ${y + h / 2} z`" :fill="on.includes(id) ? '#fed7aa' : '#fff'" :stroke="on.includes(id) ? '#c2410c' : '#3730a3'" stroke-width="3" />
        <rect v-else :x="x - w / 2" :y="y - h / 2" :width="w" :height="h" :rx="kind === 'pill' ? h / 2 : 9" :fill="on.includes(id) ? '#fed7aa' : kind === 'err' ? '#fff7ed' : '#eef2ff'" :stroke="on.includes(id) || kind === 'err' ? '#c2410c' : '#3730a3'" stroke-width="3" :stroke-dasharray="kind === 'err' ? '8 5' : undefined" />
        <text :x="x" :y="y + 7" text-anchor="middle">{{ text }}</text>
      </g>
      <text v-for="([t, x, y], i) in G.words" :key="i" :x="x" :y="y" text-anchor="middle" class="w">{{ t }}</text>
    </svg>
    <p class="say" aria-live="polite">{{ s.e < 0 ? 'Choose a line of code. Follow its path.' : G.ex[s.e][2] }}</p>
  </div>
</template>

<style scoped>
.fl { display: flex; flex-direction: column; gap: 6px; }
.go { border-color: var(--c-accent-2, #c2410c) !important; color: var(--c-accent-2, #c2410c) !important; }
.ctl { display: flex; gap: 8px; align-items: center; }
.ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 5px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ctl button { font-family: var(--slidev-font-mono, monospace); }
.fl svg { display: block; width: 100%; height: 312px; }
.fl text { font-size: 21px; font-weight: 700; fill: #0f172a; }
.fl .w { font-size: 20px; fill: #c2410c; }
</style>
