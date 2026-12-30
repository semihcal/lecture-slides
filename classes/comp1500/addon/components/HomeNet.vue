<script setup lang="ts">
// Build a home network: read the problem, choose the part that solves it.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const PARTS = ['Modem', 'Firewall', 'Router', 'Ethernet cable', 'Access point']
const J = [
  { q: 'The line from the ISP uses signals that your devices do not understand.', a: 0, say: 'The modem translates between your home and the line of the ISP.' },
  { q: 'All devices must share this one line.', a: 2, say: 'The router sends each packet to the right device. With NAT, all share one public address.' },
  { q: 'The desktop PC never moves and needs a fast, steady link.', a: 3, say: 'A cable is fast and steady. Many home ports reach 1 Gbps.' },
  { q: 'The phone has no place for a cable.', a: 4, say: 'The Wi-Fi access point talks to the phone by radio.' },
  { q: 'Strangers on the internet try to reach your devices.', a: 1, say: 'The firewall blocks traffic that nobody inside asked for.' },
]
const B = [[116, 64, 124], [270, 64, 124], [424, 64, 124], [582, 8, 152], [582, 120, 152]]
const s = useSyncedState('home-net', { i: 0, has: [] as number[], msg: '' })
const done = computed(() => s.i >= J.length)
function pick(p: number) {
  if (done.value) return
  if (p !== J[s.i].a) { s.msg = `Not the ${PARTS[p].toLowerCase()}. Try another part.`; return }
  s.has = [...s.has, p]; s.msg = 'Yes! ' + J[s.i].say; s.i++
}
function reset() { s.i = 0; s.has = []; s.msg = '' }
</script>

<template>
  <div class="hmn" @keydown.stop>
    <p class="q" aria-live="polite"><template v-if="!done"><b>Problem {{ s.i + 1 }} of 5:</b> {{ J[s.i].q }}</template><template v-else><b>Your network is ready!</b> Often, one box from the ISP contains almost all of these parts.</template></p>
    <div class="ctl"><button v-for="(p, i) in PARTS" :key="p" type="button" :disabled="s.has.includes(i)" @click="pick(i)">{{ p }}</button><button type="button" class="go" @click="reset">Start again</button></div>
    <svg viewBox="0 0 868 184" role="img" :aria-label="`Home network. Built so far: ${s.has.map(i => PARTS[i]).join(', ') || 'nothing'}.`">
      <path d="M80 92 H486 M548 80 L582 36 H768 M548 104 L582 148" fill="none" stroke="#475569" stroke-width="4" /><path d="M734 148 H768" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="7 6" />
      <g class="dev"><rect x="4" y="66" width="76" height="52" rx="8" /><text x="42" y="99">ISP</text><rect x="768" y="10" width="96" height="52" rx="8" /><text x="816" y="43">PC</text><rect x="768" y="122" width="96" height="52" rx="8" /><text x="816" y="155">Phone</text></g>
      <g v-for="(b, i) in B" :key="i"><rect :x="b[0]" :y="b[1]" :width="b[2]" height="56" rx="10" :fill="s.has.includes(i) ? '#c7d2fe' : '#fff'" :stroke="s.has.includes(i) ? '#3730a3' : '#94a3b8'" stroke-width="3" :stroke-dasharray="s.has.includes(i) ? '0' : '8 6'" /><text :x="b[0] + b[2] / 2" :y="b[1] + 35">{{ s.has.includes(i) ? PARTS[i] : '?' }}</text></g>
    </svg>
    <p class="say" aria-live="polite">{{ s.msg || 'Which part solves the problem? Choose it above.' }}</p>
  </div>
</template>

<style scoped>
.hmn { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.hmn { gap: 14px; }
.q { margin: 0 !important; font-size: 23px; line-height: 1.4; min-height: 64px; }
.ctl button { padding: 5px 13px; }
.hmn svg { display: block; width: 100%; height: 184px; }
.hmn text { font-size: 20px; font-weight: 700; text-anchor: middle; fill: #0f172a; }
.dev rect { fill: #f1f5f9; stroke: #0f172a; stroke-width: 3; }
</style>
