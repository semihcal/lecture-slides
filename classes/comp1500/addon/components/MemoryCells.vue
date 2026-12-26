<script setup lang="ts">
// Eight memory cells with addresses 0-7. Click a cell to choose its address,
// then read it or write a new number into it. One cell holds 8 bits (0-255).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const numbers = [5, 42, 255, 300]
const s = useSyncedState('memorycells', { cells: [12, 7, 200, 65, 0, 31, 99, 18], at: 3, num: 42, msg: '', bad: false })
const bits = computed(() => s.cells[s.at].toString(2).padStart(8, '0'))

function choose(i: number) {
  s.at = i
  s.msg = ''
  s.bad = false
}
function read() {
  s.bad = false
  s.msg = `Read address ${s.at}: the value is ${s.cells[s.at]}. The cell still holds ${s.cells[s.at]}.`
}
function write() {
  s.bad = s.num > 255
  if (s.bad) {
    s.msg = `✗ ${s.num} does not fit! One cell has 8 bits, so it can only hold 0 to 255.`
    return
  }
  const old = s.cells[s.at]
  s.cells = s.cells.map((v, i) => (i === s.at ? s.num : v))
  s.msg = `Wrote ${s.num} to address ${s.at}. The old value, ${old}, is gone.`
}
</script>

<template>
  <div class="mc" @keydown.stop>
    <div class="mc-row" role="group" aria-label="Memory cells">
      <button v-for="(v, i) in s.cells" :key="i" type="button" class="mc-cell" :class="{ on: s.at === i }" :aria-pressed="s.at === i" :aria-label="`Address ${i}, value ${v}`" @click="choose(i)">
        <span class="mc-addr">address {{ i }}</span>
        <span class="mc-val">{{ v }}</span>
      </button>
    </div>
    <div class="mc-bits">
      <span>Inside address {{ s.at }}: <b>{{ s.cells[s.at] }}</b> is stored as 8 bits</span>
      <span class="mc-strip" :aria-label="`Bits ${bits}`"><i v-for="(b, k) in bits.split('')" :key="k">{{ b }}</i></span>
    </div>
    <div class="mc-ctl">
      <button type="button" class="go" @click="read">Read address {{ s.at }}</button>
      <span class="sep">or</span>
      <button type="button" class="go" @click="write">Write {{ s.num }} to address {{ s.at }}</button>
      <span class="lab">Number:</span>
      <button v-for="n in numbers" :key="n" type="button" :class="{ on: s.num === n }" :aria-pressed="s.num === n" @click="s.num = n">{{ n }}</button>
    </div>
    <p class="mc-msg" :class="{ bad: s.bad }" aria-live="polite">{{ s.msg || 'Click a cell to choose its address. Then read it or write to it.' }}</p>
  </div>
</template>

<style scoped>
.mc { display: flex; flex-direction: column; gap: 16px; }
.mc button { font: inherit; cursor: pointer; }
.mc-row { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
.mc-cell { display: flex; flex-direction: column; padding: 0; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; overflow: hidden; background: #fff; }
.mc-addr { padding: 3px 0; font-size: 18px; white-space: nowrap; background: var(--c-accent-soft, #eef2ff); color: var(--c-accent, #3730a3); }
.mc-val { padding: 10px 0; font-size: 30px; font-weight: 700; }
.mc-cell.on { border-color: var(--c-accent-2, #c2410c); outline: 3px solid var(--c-accent-2, #c2410c); }
.mc-cell.on .mc-addr { background: var(--c-accent-2, #c2410c); color: #fff; font-weight: 700; }
.mc-bits { display: flex; align-items: center; gap: 18px; font-size: 21px; }
.mc-strip { display: flex; }
.mc-strip i { width: 34px; padding: 3px 0; text-align: center; font-style: normal; font-family: var(--slidev-font-mono, monospace); font-weight: 700; border: 2px solid var(--c-accent-2, #c2410c); margin-left: -2px; background: var(--c-accent-2-soft, #fff7ed); }
.mc-ctl { display: flex; align-items: center; gap: 8px; }
.mc-ctl button { font-size: 19px; font-weight: 600; white-space: nowrap; padding: 5px 13px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); }
.mc-ctl .go, .mc-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.mc-ctl .sep, .mc-ctl .lab { font-size: 19px; color: var(--c-muted, #475569); }
.mc-ctl .lab { margin-left: 10px; }
.mc-msg { margin: 0 !important; min-height: 78px; padding: 10px 18px; font-size: 22px; border-left: 6px solid var(--c-accent, #3730a3); border-radius: 8px; background: var(--c-accent-soft, #eef2ff); }
.mc-msg.bad { border-left: 6px dashed var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
</style>
