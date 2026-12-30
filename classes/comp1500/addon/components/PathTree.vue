<script setup lang="ts">
// A directory tree to click through (Windows or Linux): shows the path and what the item is for.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ os?: 'windows' | 'linux' }>(), { os: 'windows' })
type T = [string, string, T[]?] // name, what it is for, children (no children list = file)
const DATA: Record<string, T[]> = {
  windows: [
    ['C:\\', 'The root of drive C:. This tree starts here.', [
      ['Program Files', 'The programs that are installed on this computer.', []],
      ['Users', 'One directory for every person who uses this computer.', [
        ['Ana', 'The home directory of Ana. Her own files live here.', [
          ['Documents', 'Texts, homework, projects.', [['essay.docx', 'A file. The ending .docx tells you: a Word document.']]],
          ['Downloads', 'Files that came from the internet.', []],
          ['Pictures', 'Photos and drawings.', [['cat.jpg', 'A file. The ending .jpg tells you: a picture.']]],
        ]],
        ['Ben', 'The home directory of Ben.', []],
      ]],
      ['Windows', 'The operating system itself. Do not change anything here!', []],
    ]],
    ['E:\\', 'A USB stick. It has its own letter and its own tree.', [['report.pdf', 'A file on the USB stick.']]],
  ],
  linux: [
    ['/', 'The root. The one tree of the whole system starts here.', [
      ['bin', 'Important programs that every user needs.', []],
      ['etc', 'The settings of this computer.', []],
      ['home', 'One directory for every person who uses this computer.', [
        ['ana', 'The home directory of ana. Her own files live here.', [
          ['Documents', 'Texts, homework, projects.', [['essay.docx', 'A file. The ending .docx tells you: a Word document.']]],
          ['Pictures', 'Photos and drawings.', [['cat.jpg', 'A file. The ending .jpg tells you: a picture.']]],
        ]],
        ['ben', 'The home directory of ben.', []],
      ]],
      ['media', 'USB sticks and other removable devices appear here.', [['usb', 'A USB stick. On Linux, it is a branch of the same tree.', [['report.pdf', 'A file on the USB stick.']]]]],
      ['tmp', 'Temporary files. They may be deleted soon.', []],
      ['usr', 'Most of the programs for users.', []],
      ['var', 'Data that changes all the time, for example logs.', []],
    ]],
  ],
}
const sep = props.os === 'windows' ? '\\' : '/'
const s = useSyncedState(`path-tree-${props.os}`, { at: '0', open: true })
interface Row { id: string, name: string, path: string, say: string, dir: boolean, d: number, n: number, open: boolean }
const rows = computed(() => {
  const out: Row[] = []
  const walk = (list: T[], pre: string, path: string, d: number) => list.forEach((t, i) => {
    const id = pre ? `${pre}.${i}` : `${i}`
    const p = !path ? t[0] : path.endsWith(sep) ? path + t[0] : path + sep + t[0]
    const open = !!t[2] && (s.at.startsWith(`${id}.`) || (s.at === id && s.open))
    out.push({ id, name: t[0], path: p, say: t[1], dir: !!t[2], d, n: t[2]?.length ?? 0, open })
    if (open) walk(t[2]!, id, p, d + 1)
  })
  walk(DATA[props.os], '', '', 0)
  return out
})
const cur = computed(() => rows.value.find(r => r.id === s.at)!)
function pick(r: Row) { s.open = s.at === r.id ? !s.open : true; s.at = r.id }
</script>

<template>
  <div class="ptr" @keydown.stop>
    <div class="ptr-t"><button v-for="r in rows" :key="r.id" type="button" :class="{ on: r.id === s.at, file: !r.dir }" :style="{ marginLeft: `${r.d * 28}px` }" :aria-expanded="r.dir ? r.open : undefined" @click="pick(r)"><i aria-hidden="true">{{ r.dir ? (r.open ? '▾' : '▸') : '·' }}</i>{{ r.name }}</button></div>
    <div class="ptr-i" aria-live="polite">
      <small>{{ cur.d === 0 ? 'Root directory' : cur.dir ? 'Directory' : 'File' }}</small>
      <b>{{ cur.path }}</b>
      <p>{{ cur.say }}</p>
      <p v-if="cur.dir && !cur.n" class="hint">(Its content is not shown here.)</p>
    </div>
  </div>
</template>

<style scoped>
.ptr { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.ptr { display: grid; grid-template-columns: 370px 1fr; gap: 26px; align-items: start; }
.ptr-t { display: flex; flex-direction: column; align-items: flex-start; min-height: 364px; }
.ptr-t button { height: 28px; padding: 0 12px 0 4px; border: 0; border-radius: 6px; background: none; color: #0f172a; font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; line-height: 28px; cursor: pointer; white-space: nowrap; }
.ptr-t .file { font-weight: 400; }
.ptr-t button:hover { background: #e0e7ff; }
.ptr-t .on, .ptr-t .on:hover { background: var(--c-accent, #3730a3); color: #fff; }
.ptr-t i { display: inline-block; width: 24px; font-style: normal; text-align: center; }
.ptr-i { min-height: 230px; padding: 18px 22px; border: 3px solid var(--c-accent, #3730a3); border-radius: 14px; background: #fff; }
.ptr-i small { font-size: 20px; font-weight: 700; color: var(--c-accent-2, #c2410c); }
.ptr-i b { display: block; margin: 8px 0 14px; padding: 10px 14px; border-radius: 8px; background: #fff7ed; font-family: var(--slidev-font-mono, monospace); font-size: 21px; overflow-wrap: anywhere; }
.ptr-i p { margin: 0 !important; font-size: 23px; line-height: 1.4; }
.ptr-i .hint { margin-top: 8px !important; font-size: 19px; color: #475569; }
</style>
