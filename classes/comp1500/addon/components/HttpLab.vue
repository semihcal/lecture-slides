<script setup lang="ts">
// An HTTP request and its response: click a line to read what it means.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { t: 'Request (browser → server)', l: [
    ['GET /index.html HTTP/1.1', 'Request line: “Please give me the page index.html. I use version 1.1.”'],
    ['Host: example.com', 'Header line: which website do I want? One server can have many.'],
    ['User-Agent: Firefox', 'Header line: which browser is asking?'],
    ['Accept-Language: en', 'Header line: I prefer English, if you have it.'],
    ['(empty line)', 'The empty line means: my header lines end here.']] },
  { t: 'Response (server → browser)', l: [
    ['HTTP/1.1 200 OK', 'Status line: 200 means that it worked. 404 means “Not Found”.'],
    ['Content-Type: text/html', 'Header line: what comes back? A web page.'],
    ['Content-Length: 1256', 'Header line: how big is it? 1,256 bytes.'],
    ['(empty line)', 'The empty line means: the header ends, now comes the data.'],
    ['<html> … </html>', 'The data: the web page itself. The browser draws it for you.']] },
]
const s = useSyncedState('http-lab', { m: 0, k: -1 })
</script>

<template>
  <div class="htp" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.t" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.k = -1">{{ m.t }}</button></div>
    <div class="htp-l"><button v-for="(l, i) in M[s.m].l" :key="i" type="button" :class="{ on: s.k === i, gray: l[0][0] === '(' }" :aria-pressed="s.k === i" @click="s.k = i">{{ l[0] }}</button></div>
    <p class="say" aria-live="polite">{{ s.k < 0 ? 'It is just text that people can read. Click a line to see what it means.' : M[s.m].l[s.k][1] }}</p>
  </div>
</template>

<style scoped>
.htp { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.htp-l { display: flex; flex-direction: column; padding: 12px; border-radius: 14px; background: #0f172a; }
.htp-l button { padding: 6px 16px; border: 2px solid transparent; border-radius: 8px; background: none; color: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 22px; text-align: left; cursor: pointer; }
.htp-l button:hover { border-color: #94a3b8; }
.htp-l .gray { color: #cbd5e1; }
.htp-l .on { background: #fed7aa; color: #0f172a; }
</style>
