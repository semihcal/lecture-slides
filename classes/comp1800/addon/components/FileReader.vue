<script setup lang="ts">
// A pretend open text file, data.txt, read with the file methods from the
// lecture. The file is drawn character by character with each '\n' visible;
// characters already read are greyed and a bar marks the read position.
// Each button runs one call and shows the Python line and the value it returns
// (Python repr), using Python 3 semantics:
//   read() / read(n), readline() / readline(n), readlines() / readlines(n)
//   (n is a size hint: whole lines are read until the total length exceeds n),
//   the next pass of `for line in data:`, close(), and reading after close().
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const FILE = 'Alice was beginning\nto get very tired\nof sitting by her sister\n'

const s = useSyncedState('filereader', {
  pos: 0,
  open: true,
  n: 5,
  code: "data = open('data.txt', 'r')",
  out: '',
  err: false,
  note: "The file is open for reading and the position is at the start. Each read moves the position forward.",
})

function repr(t: string) {
  return `'${t.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`
}
const reprList = (xs: string[]) => `[${xs.map(repr).join(', ')}]`

function nextLineEnd(from: number) {
  const k = FILE.indexOf('\n', from)
  return k < 0 ? FILE.length : k + 1
}
function closedError(code: string) {
  s.code = code; s.out = 'ValueError: I/O operation on closed file.'; s.err = true
  s.note = 'After close(), the file cannot be read any more. Open it again first.'
  return true
}
function run(code: string, piece: string, how: string) {
  s.code = code; s.err = false
  s.out = piece
  s.note = how
}

function read(withN: boolean) {
  const code = withN ? `data.read(${s.n})` : 'data.read()'
  if (!s.open) return closedError(code)
  const end = withN ? Math.min(FILE.length, s.pos + s.n) : FILE.length
  const piece = FILE.slice(s.pos, end)
  s.pos = end
  run(code, repr(piece), piece === ''
    ? 'The position is already at the end of the file, so read returns the empty string.'
    : withN ? `read(${s.n}) returns the next ${piece.length} character${piece.length === 1 ? '' : 's'}, even across line ends.` : 'read() returns everything from the position to the end of the file as one string.')
}
function readline(withN: boolean) {
  const code = withN ? `data.readline(${s.n})` : 'data.readline()'
  if (!s.open) return closedError(code)
  let end = nextLineEnd(s.pos)
  if (withN) end = Math.min(end, s.pos + s.n)
  const piece = FILE.slice(s.pos, end)
  s.pos = end
  run(code, repr(piece), piece === ''
    ? "At the end of the file, readline() returns the empty string ''."
    : piece.endsWith('\n') ? 'readline() returns the rest of the current line, including its \\n.' : `readline(${s.n}) stops after ${s.n} characters, before the end of the line.`)
}
function readlines(withN: boolean) {
  const code = withN ? `data.readlines(${s.n})` : 'data.readlines()'
  if (!s.open) return closedError(code)
  const lines: string[] = []
  let total = 0
  while (s.pos < FILE.length) {
    const end = nextLineEnd(s.pos)
    const line = FILE.slice(s.pos, end)
    lines.push(line); total += line.length; s.pos = end
    if (withN && total > s.n) break
  }
  run(code, reprList(lines), lines.length === 0
    ? 'Nothing is left to read, so readlines() returns an empty list.'
    : withN ? `readlines(${s.n}) reads whole lines until more than ${s.n} characters have been read: here ${lines.length} line${lines.length === 1 ? '' : 's'}, ${total} characters.` : 'readlines() returns all the remaining lines as a list of strings, each ending in \\n.')
}
function loopStep() {
  const code = 'for line in data:'
  if (!s.open) return closedError(code)
  if (s.pos >= FILE.length) {
    s.code = code; s.out = '(the loop ends)'; s.err = false
    s.note = 'There are no more lines, so the for loop stops.'
    return
  }
  const end = nextLineEnd(s.pos)
  const piece = FILE.slice(s.pos, end)
  s.pos = end
  s.code = code; s.err = false; s.out = `line = ${repr(piece)}`
  s.note = 'Each pass of the for loop gives line the next line of the file, like readline().'
}
function close() {
  s.code = 'data.close()'; s.out = ''; s.err = false
  s.note = s.open ? 'The file is closed. The end of a with block does this automatically.' : 'Closing a file that is already closed does nothing.'
  s.open = false
}
function reopen() {
  s.open = true; s.pos = 0
  s.code = "data = open('data.txt', 'r')"; s.out = ''; s.err = false
  s.note = 'Opening the file again starts at the beginning.'
}
function setN(d: number) { s.n = Math.min(40, Math.max(1, s.n + d)) }

const chars = computed(() => [...FILE].map((c, i) => ({ c, i, nl: c === '\n' })))
</script>

<template>
  <div class="fr" @keydown.stop>
    <div class="fr-file" :class="{ closed: !s.open }" role="group" :aria-label="`data.txt, position ${s.pos} of ${FILE.length}${s.open ? '' : ', closed'}`">
      <div class="fr-head"><span>data.txt</span><span>{{ s.open ? `position ${s.pos} of ${FILE.length}` : 'closed' }}</span></div>
      <div class="fr-text">
        <template v-for="x in chars" :key="x.i">
          <span v-if="x.i === s.pos" class="fr-cur" aria-hidden="true" />
          <span v-if="x.nl" class="fr-nl" :class="{ done: x.i < s.pos }">\n</span>
          <span v-else :class="{ done: x.i < s.pos }">{{ x.c === ' ' ? ' ' : x.c }}</span>
          <br v-if="x.nl">
        </template>
        <span v-if="s.pos >= FILE.length" class="fr-cur" aria-hidden="true" /><span class="fr-eof">end of file</span>
      </div>
    </div>

    <div class="fr-btns">
      <button type="button" @click="read(false)">read()</button>
      <button type="button" @click="readline(false)">readline()</button>
      <button type="button" @click="readlines(false)">readlines()</button>
      <button type="button" @click="loopStep">for line in data</button>
      <span class="fr-n">
        n
        <button type="button" class="sm" aria-label="Decrease n" @click="setN(-1)">−</button>
        <b>{{ s.n }}</b>
        <button type="button" class="sm" aria-label="Increase n" @click="setN(1)">+</button>
      </span>
      <button type="button" @click="read(true)">read(n)</button>
      <button type="button" @click="readline(true)">readline(n)</button>
      <button type="button" @click="readlines(true)">readlines(n)</button>
      <button type="button" class="alt" @click="close">close()</button>
      <button type="button" class="alt" @click="reopen">open again</button>
    </div>

    <div class="fr-console">
      <div class="fr-code">{{ s.code }}</div>
      <div class="fr-out" :class="{ err: s.err }">{{ s.out || ' ' }}</div>
    </div>
    <p class="fr-msg" aria-live="polite">{{ s.note }}</p>
  </div>
</template>

<style scoped>
.fr { display: flex; flex-direction: column; gap: 10px; }
.fr-file { border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; overflow: hidden; }
.fr-file.closed { border-color: #94a3b8; border-style: dashed; }
.fr-head { display: flex; justify-content: space-between; padding: 2px 12px; background: var(--c-accent-soft, #eef2ff); font-size: 18px; color: var(--c-accent, #3730a3); font-weight: 700; }
.fr-file.closed .fr-head { background: #f1f5f9; color: var(--c-muted, #475569); }
.fr-text { padding: 4px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 21px; line-height: 1.35; white-space: pre; }
.fr-text .done { color: #94a3b8; }
.fr-nl { display: inline-block; font-size: 18px; padding: 0 3px; margin-left: 2px; border-radius: 4px; background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); line-height: 1.3; vertical-align: 2px; }
.fr-nl.done { background: #f1f5f9; color: #94a3b8; }
.fr-cur { display: inline-block; width: 3px; height: 1.1em; margin: 0 1px; vertical-align: -3px; background: var(--c-accent-2, #c2410c); }
.fr-eof { font-family: var(--slidev-font-sans, sans-serif); font-size: 18px; color: var(--c-muted, #475569); margin-left: 4px; }
.fr-btns { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.fr-btns button { font-family: var(--slidev-font-mono, monospace); font-size: 18px; padding: 2px 10px; border-radius: 8px; border: 2px solid var(--c-accent, #3730a3); background: var(--c-paper, #fff); color: var(--c-accent, #3730a3); cursor: pointer; }
.fr-btns button.alt { border-color: #94a3b8; color: var(--c-muted, #475569); }
.fr-btns button.sm { padding: 0 8px; }
.fr-n { display: inline-flex; align-items: center; gap: 6px; margin-left: 10px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted, #475569); }
.fr-n b { min-width: 24px; text-align: center; color: var(--c-ink, #0f172a); }
.fr-console { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 12px; font-family: var(--slidev-font-mono, monospace); font-size: 19px; line-height: 1.35; }
.fr-code { color: var(--c-accent, #3730a3); font-weight: 700; }
.fr-out { white-space: pre-wrap; word-break: break-word; }
.fr-out.err { color: #b91c1c; font-weight: 700; }
.fr-msg { margin: 0; font-size: 19px; line-height: 1.35; min-height: 26px; }
</style>
