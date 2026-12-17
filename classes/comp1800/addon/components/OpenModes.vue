<script setup lang="ts">
// What open() does to a file in each mode. Choose whether data.txt exists
// (holding 'first line\n'), the mode 'r' / 'w' / 'a', and whether the block
// reads or writes; the demo shows the program, the file before and after,
// and what happens (Python 3.13 results, including the exact errors).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const START = 'first line\n'
const s = useSyncedState('openmodes', { exists: true, mode: 'r', op: 'read' })

function repr(t: string) { return `'${t.replace(/\n/g, '\\n')}'` }

const result = computed(() => {
  const before = s.exists ? START : null
  // open() itself
  if (s.mode === 'r' && !s.exists)
    return { after: null, err: true, out: "FileNotFoundError: [Errno 2] No such file or directory: 'data.txt'", why: "Mode 'r' needs the file to exist already, so open() fails before the block runs." }
  let after: string = s.mode === 'w' ? '' : (before ?? '')
  const created = !s.exists
  const opened = s.mode === 'w'
    ? (s.exists ? "Mode 'w' empties the file as soon as it is opened. " : "Mode 'w' creates the missing file, empty. ")
    : s.mode === 'a' ? (s.exists ? "Mode 'a' keeps the file's contents and starts at the end. " : "Mode 'a' creates the missing file, empty. ") : ''
  if (s.op === 'read') {
    if (s.mode !== 'r')
      return { after, err: true, out: 'io.UnsupportedOperation: not readable', why: `${opened}A file opened for writing or appending cannot be read${s.mode === 'w' && s.exists ? ', and its old contents are already gone' : ''}.` }
    return { after, err: false, out: `text is ${repr(before!)}`, why: "Mode 'r' reads the file and never changes it." }
  }
  if (s.mode === 'r')
    return { after, err: true, out: 'io.UnsupportedOperation: not writable', why: "A file opened with mode 'r' can only be read." }
  after = after + 'new line\n'
  return { after, err: false, out: '(no output)', why: `${opened}write() adds 'new line\\n'${s.mode === 'a' && !created ? ' after the old contents' : ''}.` }
})
const stmt = computed(() => (s.op === 'read' ? '    text = file.read()' : "    file.write('new line\\n')"))
</script>

<template>
  <div class="om" @keydown.stop>
    <div class="om-ctl">
      <span class="om-lab">data.txt</span>
      <button type="button" class="om-pill" :class="{ on: s.exists }" :aria-pressed="s.exists" @click="s.exists = true">exists</button>
      <button type="button" class="om-pill" :class="{ on: !s.exists }" :aria-pressed="!s.exists" @click="s.exists = false">missing</button>
      <span class="om-gap" />
      <span class="om-lab">mode</span>
      <button v-for="m in ['r', 'w', 'a']" :key="m" type="button" class="om-pill mono" :class="{ on: s.mode === m }" :aria-pressed="s.mode === m" @click="s.mode = m">'{{ m }}'</button>
      <span class="om-gap" />
      <span class="om-lab">block</span>
      <button type="button" class="om-pill mono" :class="{ on: s.op === 'read' }" :aria-pressed="s.op === 'read'" @click="s.op = 'read'">read()</button>
      <button type="button" class="om-pill mono" :class="{ on: s.op === 'write' }" :aria-pressed="s.op === 'write'" @click="s.op = 'write'">write()</button>
    </div>

    <pre class="om-code">with open('data.txt', '{{ s.mode }}') as file:
{{ stmt }}</pre>

    <div class="om-files">
      <div class="om-file">
        <div class="om-fh">Before</div>
        <pre v-if="s.exists" class="om-fb">first line<span class="nl">\n</span></pre>
        <div v-else class="om-none">no file</div>
      </div>
      <div class="om-arrow" aria-hidden="true">→</div>
      <div class="om-file" :class="{ changed: result.after !== (s.exists ? START : null) }">
        <div class="om-fh">After</div>
        <pre v-if="result.after !== null && result.after !== ''" class="om-fb"><template v-for="(ln, i) in result.after.split('\n').slice(0, -1)" :key="i">{{ ln }}<span class="nl">\n</span>
</template></pre>
        <div v-else-if="result.after === ''" class="om-none">empty file</div>
        <div v-else class="om-none">no file</div>
      </div>
    </div>

    <div class="om-out" :class="{ err: result.err }">{{ result.out }}</div>
    <p class="om-msg" aria-live="polite">{{ result.why }}</p>
  </div>
</template>

<style scoped>
.om { display: flex; flex-direction: column; gap: 10px; }
.om-ctl { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.om-gap { width: 14px; }
.om-lab { font-size: 18px; color: var(--c-muted, #475569); }
.om-pill { font-family: inherit; font-size: 18px; padding: 1px 12px; border-radius: 999px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.om-pill.mono { font-family: var(--slidev-font-mono, monospace); }
.om-pill.on { background: var(--c-accent, #3730a3); color: #fff; }
.om-code { margin: 0; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.4; }
.om-files { display: flex; align-items: center; gap: 16px; }
.om-file { width: 300px; border: 2px solid #94a3b8; border-radius: 10px; overflow: hidden; }
.om-file.changed { border-color: var(--c-accent-2, #c2410c); }
.om-fh { padding: 2px 10px; font-size: 18px; font-weight: 700; background: #f1f5f9; color: var(--c-muted, #475569); }
.om-file.changed .om-fh { background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); }
.om-fb { margin: 0; padding: 6px 10px; min-height: 76px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.4; }
.om-none { padding: 6px 10px; min-height: 76px; font-size: 19px; color: var(--c-muted, #475569); font-style: italic; }
.nl { font-size: 18px; margin-left: 3px; padding: 0 3px; border-radius: 4px; background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); }
.om-arrow { font-size: 30px; color: var(--c-muted, #475569); }
.om-out { font-family: var(--slidev-font-mono, monospace); font-size: 19px; }
.om-out.err { color: #b91c1c; font-weight: 700; }
.om-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 26px; }
</style>
