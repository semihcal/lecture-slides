<script setup lang="ts">
// RAM forgets when the power goes off; storage keeps what was saved.
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const s = useSyncedState('powerdemo', { on: true, music: false, essay: false, saved: false, msg: 'The laptop is on. Open something and watch the desk fill up.' })

function openMusic() {
  s.music = true
  s.msg = 'Spotify is copied from storage into RAM, so the CPU can use it.'
}
function openEssay() {
  s.essay = true
  s.msg = s.saved ? 'Your saved essay is copied from storage back into RAM.' : 'You are writing a new essay. So far it exists only in RAM!'
}
function save() {
  s.saved = true
  s.msg = 'Saved! A copy of the essay is now in storage too.'
}
function power() {
  if (!s.on) {
    s.on = true
    s.msg = s.saved ? 'Power is back. RAM starts empty, but your essay is safe in storage.' : 'Power is back. RAM starts empty, and storage kept its files.'
    return
  }
  const lost = s.essay && !s.saved
  s.on = false
  s.music = false
  s.essay = false
  s.msg = lost ? '✗ Power off. RAM was erased, and your unsaved essay is gone!' : 'Power off. RAM was erased, but everything in storage is still there.'
}
function reset() {
  Object.assign(s, { on: true, music: false, essay: false, saved: false, msg: 'The laptop is on. Open something and watch the desk fill up.' })
}
</script>

<template>
  <div class="pd" @keydown.stop>
    <div class="pd-boxes">
      <div class="pd-box ram" :class="{ off: !s.on }">
        <b class="ti">RAM <span>your desk</span></b>
        <div class="items">
          <span v-if="s.music" class="it">Spotify</span>
          <span v-if="s.essay" class="it">Essay{{ s.saved ? '' : ' (not saved)' }}</span>
          <span v-if="!s.music && !s.essay" class="none">{{ s.on ? 'empty' : 'no power: erased' }}</span>
        </div>
      </div>
      <div class="pd-box sto">
        <b class="ti">Storage <span>your filing cabinet</span></b>
        <div class="items">
          <span class="it">Spotify app</span><span class="it">Photos</span><span v-if="s.saved" class="it new">Essay</span>
        </div>
      </div>
    </div>
    <div class="pd-ctl">
      <button type="button" :disabled="!s.on || s.music" @click="openMusic">Open Spotify</button>
      <button type="button" :disabled="!s.on || s.essay" @click="openEssay">{{ s.saved ? 'Open essay' : 'Write essay' }}</button>
      <button type="button" :disabled="!s.on || !s.essay || s.saved" @click="save">Save essay</button>
      <button type="button" class="pw" @click="power">{{ s.on ? 'Power off' : 'Power on' }}</button>
      <button type="button" @click="reset">Start over</button>
    </div>
    <p class="pd-msg" aria-live="polite">{{ s.msg }}</p>
  </div>
</template>

<style scoped>
.pd { display: flex; flex-direction: column; gap: 16px; }
.pd-boxes { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.pd-box { min-height: 170px; padding: 12px 20px; border: 4px solid var(--c-accent, #3730a3); border-radius: 16px; background: var(--c-accent-soft, #eef2ff); }
.pd-box.sto { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
.pd-box.off { border: 4px dashed #64748b; background: #e2e8f0; }
.ti { font-size: 24px; }
.ti span { margin-left: 8px; font-size: 19px; font-weight: 400; color: var(--c-muted, #475569); }
.items { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.it { padding: 6px 16px; font-size: 20px; font-weight: 600; background: #fff; border: 2px solid #94a3b8; border-radius: 10px; }
.it.new { border: 3px solid var(--c-accent-2, #c2410c); }
.none { font-size: 20px; color: var(--c-muted, #475569); }
.pd-ctl { display: flex; gap: 10px; }
.pd-ctl button { font: inherit; font-size: 20px; font-weight: 600; padding: 6px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; }
.pd-ctl button.pw { background: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); color: #fff; }
.pd-ctl button:disabled { border: 2px dashed #94a3b8; background: #f1f5f9; color: #64748b; cursor: default; }
.pd-msg { margin: 0 !important; min-height: 50px; padding: 10px 18px; font-size: 22px; border-left: 6px solid var(--c-accent, #3730a3); border-radius: 8px; background: #fff; }
</style>
