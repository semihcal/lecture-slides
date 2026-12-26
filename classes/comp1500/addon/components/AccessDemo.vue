<script setup lang="ts">
// Find a song with direct access (one jump) and on a tape (pass every song).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('accessdemo', { want: 8, drive: 1, tape: 1, jumps: 0, moves: 0 })
const driveDone = computed(() => s.jumps > 0)
const tapeDone = computed(() => s.tape === s.want)

function pick(n: number) {
  s.want = n
  s.jumps = 0
  s.moves = 0
}
function jump() {
  s.drive = s.want
  s.jumps = 1
}
function wind() {
  if (tapeDone.value)
    return
  s.tape += s.want > s.tape ? 1 : -1
  s.moves++
}
const msg = computed(() => {
  if (driveDone.value && tapeDone.value)
    return `Direct access: 1 jump. Tape: ${s.moves} ${s.moves === 1 ? 'move' : 'moves'}. Choose another song: the tape must wind from where it stopped.`
  if (tapeDone.value)
    return `The tape reached song ${s.want}. Now try direct access.`
  if (driveDone.value)
    return `Direct access went straight to song ${s.want}. Now wind the tape to the same song.`
  return `Find song ${s.want} both ways and compare.`
})
</script>

<template>
  <div class="ad" @keydown.stop>
    <div class="ad-ctl">
      <span>Find song</span>
      <button v-for="n in [8, 3, 10]" :key="n" type="button" :class="{ on: s.want === n }" :aria-pressed="s.want === n" @click="pick(n)">{{ n }}</button>
    </div>
    <div class="ad-lane direct">
      <div class="hd"><b>Direct access</b><span>like opening one drawer</span><button type="button" :disabled="driveDone" @click="jump">Jump to it</button><span class="ct">Jumps: <b>{{ s.jumps }}</b></span></div>
      <div class="row"><span v-for="n in 10" :key="n" :class="{ at: driveDone && s.drive === n, want: s.want === n }">{{ n }}</span></div>
    </div>
    <div class="ad-lane tape">
      <div class="hd"><b>Sequential access</b><span>like winding a cassette</span><button type="button" :disabled="tapeDone" @click="wind">Wind one song</button><span class="ct">Moves: <b>{{ s.moves }}</b></span></div>
      <div class="row"><span v-for="n in 10" :key="n" :class="{ at: s.tape === n, want: s.want === n }">{{ n }}</span></div>
    </div>
    <p class="ad-msg" aria-live="polite">{{ msg }}</p>
  </div>
</template>

<style scoped>
.ad { display: flex; flex-direction: column; gap: 12px; }
.ad button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.ad button.on { background: var(--c-accent, #3730a3); color: #fff; }
.ad button:disabled { border: 2px dashed #94a3b8; background: #f1f5f9; color: #64748b; cursor: default; }
.ad-ctl { display: flex; align-items: center; gap: 10px; font-size: 22px; }
.ad-lane { padding: 10px 18px 12px; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: #fff; }
.ad-lane.tape { border-color: var(--c-accent-2, #c2410c); }
.hd { display: flex; align-items: center; gap: 14px; font-size: 20px; }
.hd > span { color: var(--c-muted, #475569); }
.hd button { margin-left: auto; }
.hd .ct { width: 110px; }
.row { display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px; margin-top: 8px; }
.tape .row { gap: 0; }
.row span { padding: 6px 0; text-align: center; font-size: 21px; font-weight: 600; border: 2px solid #94a3b8; border-radius: 8px; }
.tape .row span { border-radius: 0; margin-left: -2px; }
.row span.want { border: 3px dashed var(--c-ink, #0f172a); }
.row span.at { background: var(--c-accent, #3730a3); color: #fff; }
.tape .row span.at { background: var(--c-accent-2, #c2410c); }
.ad-msg { margin: 0 !important; min-height: 58px; font-size: 21px; }
</style>
