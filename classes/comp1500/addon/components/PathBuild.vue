<script setup lang="ts">
// Practice: build the path to a file by clicking its parts in order.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const Q = [
  { n: 'Windows 1', t: 'essay.docx is in the Documents of Ana, on drive C:', sep: '\\', a: ['C:', 'Users', 'Ana', 'Documents', 'essay.docx'], p: ['Ana', 'essay.docx', 'Windows', 'C:', 'Documents', 'Users'] },
  { n: 'Linux 1', t: 'cat.jpg is in the Pictures of ana', sep: '/', a: ['/', 'home', 'ana', 'Pictures', 'cat.jpg'], p: ['Pictures', 'ana', 'C:', '/', 'cat.jpg', 'home'] },
  { n: 'Linux 2', t: 'report.pdf is on a USB stick called usb', sep: '/', a: ['/', 'media', 'usb', 'report.pdf'], p: ['usb', 'home', 'report.pdf', '/', 'media'] },
]
const s = useSyncedState('path-build', { q: 0, k: 0, bad: '' })
const c = computed(() => Q[s.q])
const path = computed(() => { const a = c.value.a.slice(0, s.k); return a[0] === '/' ? `/${a.slice(1).join('/')}` : a.join(c.value.sep) })
const done = computed(() => s.k === c.value.a.length)
const used = (x: string) => c.value.a.slice(0, s.k).includes(x)
function pick(x: string) { if (x === c.value.a[s.k]) { s.k++; s.bad = '' } else s.bad = x }
</script>

<template>
  <div class="pbd" @keydown.stop>
    <div class="ctl"><button v-for="(q, i) in Q" :key="q.n" type="button" :class="{ on: s.q === i }" :aria-pressed="s.q === i" @click="s.q = i; s.k = 0; s.bad = ''">{{ q.n }}</button><button type="button" class="go" :disabled="!s.k" @click="s.k = 0; s.bad = ''">Start again</button></div>
    <p class="task">{{ c.t }}</p>
    <div class="pbd-p" aria-live="polite">{{ path || ' ' }}</div>
    <div class="ctl parts"><button v-for="x in c.p" :key="x" type="button" :disabled="used(x) || done" @click="pick(x)">{{ x }}</button></div>
    <p class="say" aria-live="polite"><template v-if="done"><b>Correct!</b> Read it from left to right: from the root to the file.</template><template v-else-if="s.bad"><b>Not {{ s.bad }}.</b> {{ s.k ? 'Which part comes next?' : 'A path starts at the root.' }}</template><template v-else>{{ s.k ? 'Good. Which part comes next?' : 'Start at the root and end with the file. One part is extra.' }}</template></p>
  </div>
</template>

<style scoped>
.pbd { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.pbd { gap: 18px; }
.task { margin: 0 !important; font-size: 25px; font-weight: 700; }
.pbd-p { min-height: 62px; padding: 12px 18px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 25px; font-weight: 700; white-space: pre; }
.parts button { border-radius: 10px; font-family: var(--slidev-font-mono, monospace); font-size: 22px; }
</style>
