<script setup lang="ts">
// Shift cipher: type a message, choose a key, encrypt or decrypt. Each letter moves "key" places earlier, like in the lecture.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const AZ = 'abcdefghijklmnopqrstuvwxyz'
const s = useSyncedState('shift-cipher', { t: 'attack at dawn', k: 3, d: false })
const mv = (t: string, k: number) => t.toLowerCase().replace(/[a-z]/g, c => AZ[(AZ.indexOf(c) - k + 52) % 26])
const out = computed(() => mv(s.t, s.d ? -s.k : s.k))
const row = computed(() => [...mv(AZ, s.k)])
const add = (n: number) => { s.k = (s.k + n + 26) % 26 }
const flip = (d: boolean) => { if (d !== s.d) { s.t = out.value; s.d = d } }
</script>

<template>
  <div class="shc" @keydown.stop>
    <div class="ctl"><button type="button" :class="{ on: !s.d }" :aria-pressed="!s.d" @click="flip(false)">Encrypt</button><button type="button" :class="{ on: s.d }" :aria-pressed="s.d" @click="flip(true)">Decrypt</button><span class="shc-k">Key: <button type="button" class="go" aria-label="Key minus 1" @click="add(-1)">–</button> <b>{{ s.k }}</b> <button type="button" class="go" aria-label="Key plus 1" @click="add(1)">+</button></span></div>
    <table class="shc-t"><tbody><tr><th scope="row">plain</th><td v-for="c in AZ" :key="c">{{ c }}</td></tr><tr class="ci"><th scope="row">cipher</th><td v-for="(c, i) in row" :key="i">{{ c }}</td></tr></tbody></table>
    <label class="shc-i">{{ s.d ? 'Cipher text' : 'Plain text' }} <input v-model="s.t" type="text" maxlength="32" spellcheck="false" autocomplete="off" /></label>
    <p class="say" aria-live="polite"><b>{{ s.d ? 'Plain text' : 'Cipher text' }}:</b> <span class="shc-o">{{ out }}</span></p>
  </div>
</template>

<style scoped>
.shc { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.shc-k { margin-left: auto; font-size: 24px; } .shc-k b { display: inline-block; min-width: 38px; text-align: center; color: var(--c-accent-2, #c2410c); }
.shc .shc-t { width: 100%; margin: 0 !important; border-collapse: collapse; table-layout: fixed; }
.shc .shc-t th { width: 76px; padding: 4px 0 !important; font-size: 19px !important; text-align: left; background: none !important; color: #0f172a !important; border: 0 !important; }
.shc .shc-t td { padding: 4px 0 !important; font: 700 21px var(--slidev-font-mono, monospace) !important; text-align: center; border: 1px solid #94a3b8 !important; background: #e0e7ff; color: #0f172a; }
.shc .ci td { background: #fed7aa; }
.shc-i { display: flex; align-items: center; gap: 14px; font-size: 22px; font-weight: 700; }
.shc-i input { flex: 1; padding: 6px 14px; font: 600 24px var(--slidev-font-mono, monospace); border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: #0f172a; }
.shc-o { font: 700 25px var(--slidev-font-mono, monospace); white-space: pre-wrap; }
</style>
