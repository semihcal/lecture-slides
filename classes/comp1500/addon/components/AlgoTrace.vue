<script setup lang="ts">
// Runs a pseudocode algorithm one step at a time with its variables:
// "multiply" (repeated addition), "search" (sequential), "smallest",
// "birthday" (insertion sort; `count` also counts comparisons), "average" or "selection" (selection sort with counters).
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = defineProps<{ algo: 'multiply' | 'search' | 'smallest' | 'birthday' | 'average' | 'selection', count?: boolean }>()
type Vars = Record<string, string | number>
type Frame = { at: number, v: Vars, say: string, out: string, i?: number, list?: string[][] }
const people = [['Ana', '555-0101'], ['Ben', '555-0102'], ['Maya', '555-0103'], ['Omar', '555-0104'], ['Li', '555-0105']]

function multiply([a, b]: number[]) {
  const f: Frame[] = [], v: Vars = { a, b, count: '–', product: '–' }
  const add = (at: number, say: string, out = '') => f.push({ at, v: { ...v }, say, out })
  add(0, `The input is a = ${a} and b = ${b}.`)
  add(1, a && b ? 'Neither value is 0, so go to Else.' : 'One of the values is 0, so do the Then part.')
  if (a && b) {
    v.count = 0; add(4, 'No additions done yet.')
    v.product = 0; add(5, 'The product starts at 0.')
    let c = 0, p = 0
    while (true) {
      add(6, `Is ${c} < ${b}? ${c < b ? 'Yes, so repeat.' : 'No, so the loop ends.'}`)
      if (c >= b) break
      v.product = p + a; add(7, `${p} + ${a} = ${p + a}`); p += a
      v.count = ++c; add(8, `We have added ${a} ${c === 1 ? 'one time' : `${c} times`}.`)
    }
  } else { v.product = 0; add(2, 'Anything times 0 is 0.') }
  add(10, `The answer is ${v.product}.`, String(v.product))
  add(11, 'The algorithm stops.', String(v.product))
  return f
}
function search([key]: string[]) {
  const f: Frame[] = [], v: Vars = { key, i: '–', Found: '–' }
  let out = ''
  const add = (at: number, say: string) => f.push({ at, v: { ...v }, say, out, i: typeof v.i === 'number' ? v.i - 1 : -1 })
  add(0, `We are looking for ${key}.`)
  let i = 1
  v.i = 1; v.Found = 'No'; add(1, 'Start with the first person.')
  while (true) {
    const go = v.Found === 'No' && i < 6
    add(2, go ? `Not found yet, and ${i} < 6: repeat.` : v.Found === 'Yes' ? 'Found is Yes, so the loop ends.' : 'i is 6, so the list is finished. The loop ends.')
    if (!go) break
    const hit = people[i - 1][0] === key
    add(3, `Is ${key} = ${people[i - 1][0]}? ${hit ? 'Yes!' : 'No.'}`)
    if (hit) { out = people[i - 1][1]; add(4, 'Print the phone number.'); v.Found = 'Yes'; add(5, 'Remember that we found the key.') } else { v.i = ++i; add(7, 'Go to the next person.') }
  }
  add(9, v.Found === 'No' ? 'Found is still No, so do the Then part.' : 'Found is Yes, so skip the message.')
  if (v.Found === 'No') { out = 'That key is not found in the list'; add(10, 'Tell the user.') }
  add(11, 'The algorithm stops.')
  return f
}
function smallest(A: number[]) {
  const f: Frame[] = [], n = A.length, v: Vars = { n, i: '–', smallest: '–', location: '–' }
  let out = ''
  const add = (at: number, say: string) => f.push({ at, v: { ...v }, say, out, i: typeof v.i === 'number' ? v.i - 1 : -1 })
  add(0, `The list has ${n} numbers.`); add(1, `The list is ${A.join(', ')}.`)
  v.smallest = A[0]; add(2, `The first number, ${A[0]}, is the smallest so far.`)
  let i = 2
  v.location = 1; v.i = 2; add(3, 'It is at position 1. Next, look at position 2.')
  while (true) {
    add(4, `Is ${i} ≤ ${n}? ${i <= n ? 'Yes, so repeat.' : 'No, we checked every number. The loop ends.'}`)
    if (i > n) break
    const hit = A[i - 1] < +v.smallest
    add(5, `Is ${A[i - 1]} < ${v.smallest}? ${hit ? 'Yes!' : 'No, so skip the Then part.'}`)
    if (hit) { v.smallest = A[i - 1]; add(6, 'Remember the new smallest.'); v.location = i; add(7, 'Remember where we found it.') }
    v.i = ++i; add(8, i <= n ? 'Go to the next number.' : 'i is now larger than n.')
  }
  out = `${v.smallest}, ${v.location}`; add(10, `The smallest is ${v.smallest}, at position ${v.location}.`); add(11, 'The algorithm stops.')
  return f
}
const born: Record<string, [string, number]> = { Ana: ['Mar 5', 305], Ben: ['Jan 9', 109], Maya: ['Dec 2', 1202], Omar: ['Jul 4', 704], Li: ['Feb 8', 208] }
function birthday(names: string[]) {
  const f: Frame[] = [], line = [...names], v: Vars = { i: '–', currentIndex: '–', currentBirthday: '–' }
  if (props.count) v.comparisons = 0
  const add = (at: number, say: string, i = -1) => f.push({ at, v: { ...v }, say, out: '', i, list: line.map(x => [x, born[x][0]]) })
  for (let i = 1; i < line.length; i++) {
    v.i = i; add(0, `Now it is the turn of ${line[i]}, at position ${i}.`, i)
    const me = line[i]; v.currentBirthday = born[me][0]; add(1, `Remember the birthday of ${me}: ${born[me][0]}.`, i)
    let c = i; v.currentIndex = c; add(2, `${me} stands at position ${c}.`, c)
    while (true) {
      const left = line[c - 1], go = c > 0 && born[left][1] > born[me][1]
      if (c > 0 && props.count) v.comparisons = +v.comparisons + 1
      add(3, c === 0 ? `${me} is first in line, so stop.` : `Is ${born[left][0]} later than ${born[me][0]}? ${go ? 'Yes, so swap.' : `No, so ${me} stays here.`}`, c)
      if (!go) break
      ;[line[c - 1], line[c]] = [me, left]; add(4, `${me} and ${left} change places.`, c - 1)
      v.currentIndex = --c; add(5, `${me} is now at position ${c}.`, c)
    }
  }
  add(8, props.count ? `Everyone is in order after ${v.comparisons} comparisons.` : 'Everyone is in order, from January to December.')
  return f
}
const numbers = [[20, 5, 13, 104, 38, 12], [4, 1000], [2, 4, 6, 8, 10], [97, 91, 89, 87, 83, 79, 73, 71], [-1]]
function average() {
  const f: Frame[] = [], v: Vars = { line: '–', average: '–' }, done: number[] = []
  const show = (x: number[]) => x.join(' ').replace('-', '−')
  const add = (at: number, say: string, i: number) => f.push({ at, v: { ...v }, say, out: done.join(', '), i })
  v.line = show(numbers[0]); add(0, 'Read the first line of the file.', 0)
  for (let i = 0; ; i++) {
    const L = numbers[i], end = L[0] === -1
    add(1, end ? 'The line is −1, so the loop ends.' : 'The line is not −1, so repeat.', i)
    if (end) break
    const sum = L.reduce((a, b) => a + b, 0)
    v.average = sum / L.length; add(2, `The sum is ${sum}. Divide by ${L.length}: ${sum / L.length}.`, i)
    done.push(sum / L.length); add(3, `Print ${sum / L.length}.`, i)
    v.line = show(numbers[i + 1]); add(4, 'Read the next line. Without this step, the loop never ends.', i + 1)
  }
  add(6, 'The algorithm stops.', 4)
  return f
}
function selection(input: number[]) {
  const f: Frame[] = [], a = [...input], n = a.length, v: Vars = { i: '–', j: '–', smallest: '–', comparisons: 0, exchanges: 0 }
  const add = (at: number, say: string, i = -1) => f.push({ at, v: { ...v }, say, out: '', i, list: a.map(x => [String(x)]) })
  for (let i = 1; i < n; i++) {
    v.i = i; v.j = '–'; add(0, `Which number belongs at position ${i}?`, i - 1)
    let m = i; v.smallest = m; add(1, `Start with ${a[m - 1]}, at position ${m}.`, m - 1)
    for (let j = i + 1; j <= n; j++) {
      v.j = j; add(2, `Look at position ${j}.`, j - 1)
      const hit = a[j - 1] < a[m - 1]
      v.comparisons = +v.comparisons + 1; add(3, `Is ${a[j - 1]} < ${a[m - 1]}? ${hit ? 'Yes.' : 'No.'}`, j - 1)
      if (hit) { m = j; v.smallest = m; add(4, `The smallest so far is ${a[m - 1]}, at position ${m}.`, j - 1) }
    }
    ;[a[i - 1], a[m - 1]] = [a[m - 1], a[i - 1]]
    v.exchanges = +v.exchanges + 1; add(5, m === i ? `${a[i - 1]} is already in the right place.` : `${a[i - 1]} and ${a[m - 1]} change places.`, i - 1)
  }
  add(7, `Sorted, with ${v.comparisons} comparisons and ${v.exchanges} exchanges.`)
  return f
}
const A = {
  multiply: { run: multiply, inputs: [[7, 3], [5, 0]], label: (x: any) => `a = ${x[0]}, b = ${x[1]}`, code: ['Get values for a and b', 'If either a = 0 or b = 0 Then', '  Set the value of product to 0', 'Else', '  Set the value of count to 0', '  Set the value of product to 0', '  While count < b Do', '    Set the value of product to product + a', '    Set the value of count to count + 1', '  End While', 'Print product', 'Halt'] },
  search: { run: search, inputs: [['Maya'], ['Zoe']], label: (x: any) => `key = ${x[0]}`, code: ['Get values for key, N₁ … N₅ and P₁ … P₅', 'Set i to 1 and set Found to No', 'While Found = No and i < 6 Do', '  If key = Nᵢ Then', '    Print Pᵢ, the phone number of Nᵢ', '    Set the value of Found to Yes', '  Else', '    Set the value of i to i + 1', 'End While', 'If Found = No Then', '  Print “That key is not found in the list”', 'Halt'] },
  smallest: { run: smallest, inputs: [[7, 4, 9, 2], [3, 8, 5, 6]], label: (x: any) => x.join(', '), code: ['Get the value of n, the size of the list', 'Get the values of A₁ … Aₙ', 'Set smallest to A₁', 'Set location to 1 and set i to 2', 'While i ≤ n Do', '  If Aᵢ < smallest Then', '    Set smallest to Aᵢ', '    Set location to i', '  Set i to i + 1', 'End While', 'Print smallest and location', 'Halt'] },
  birthday: { run: birthday, inputs: props.count ? [['Ben', 'Li', 'Ana', 'Omar', 'Maya'], ['Maya', 'Omar', 'Ana', 'Li', 'Ben']] : [['Ana', 'Ben', 'Maya', 'Omar', 'Li'], ['Maya', 'Omar', 'Ana', 'Li', 'Ben']], label: (x: any) => (x[0] === 'Ana' ? 'Random line' : x[0] === 'Ben' ? 'Already sorted' : 'Reverse order'), code: ['FOR i ← 1 TO n − 1 DO', '  currentBirthday ← BirthdayOf(i)', '  currentIndex ← i', '  WHILE currentIndex > 0 AND\n      BirthdayOf(currentIndex − 1) is later\n      than currentBirthday DO', '    SwapPositions(currentIndex, currentIndex − 1)', '    currentIndex ← currentIndex − 1', '  END WHILE', 'END FOR', 'Halt'] },
  selection: { run: selection, inputs: [[7, 4, 9, 2], [2, 4, 7, 9]], label: (x: any) => x.join(', '), code: ['FOR i ← 1 TO n − 1 DO', '  smallest ← i', '  FOR j ← i + 1 TO n DO', '    IF A[j] < A[smallest] THEN', '      smallest ← j', '  Exchange A[i] and A[smallest]', 'END FOR', 'Halt'] },
  average: { run: average, inputs: [[0]], label: () => 'The file', code: ['Get line of numbers', 'While line is not −1 Do', '  Compute average of line', '  Print average', '  Get next line of numbers', 'End While', 'Halt'] },
}[props.algo]
const s = useSyncedState(`algo-${props.algo}`, { d: 0, k: 0 })
const frames = computed(() => (A.run as (x: any) => Frame[])(A.inputs[s.d]))
const f = computed(() => frames.value[s.k - 1])
const vars = computed(() => f.value?.v ?? Object.fromEntries(Object.keys(frames.value[0].v).map(k => [k, '–'])))
const list = computed(() => (props.algo === 'selection' ? f.value?.list ?? (A.inputs[s.d] as number[]).map(x => [x]) : props.algo === 'smallest' ? (A.inputs[s.d] as number[]).map(x => [x]) : props.algo === 'search' ? people : props.algo === 'birthday' ? f.value?.list ?? (A.inputs[s.d] as string[]).map(x => [x, born[x][0]]) : props.algo === 'average' ? numbers.map(x => [x.join(' ').replace('-', '−')]) : []))
const depth = (c: string) => (c.length - c.trimStart().length) / 2
</script>

<template>
  <div class="tr" @keydown.stop>
    <div class="tr-ctl"><button type="button" class="go" :disabled="s.k === frames.length" @click="s.k++">Next step</button><button type="button" :disabled="s.k === frames.length" @click="s.k = frames.length">Run to the end</button><button type="button" :disabled="!s.k" @click="s.k = 0">Start again</button><button v-for="(x, i) in A.inputs.length > 1 ? A.inputs : []" :key="i" type="button" :class="{ on: s.d === i }" :aria-pressed="s.d === i" @click="s.d = i; s.k = 0">{{ A.label(x) }}</button></div>
    <div class="tr-main">
      <div class="tr-code"><div v-for="(c, i) in A.code" :key="i" :class="{ hot: f?.at === i }" :style="{ paddingLeft: `${10 + 24 * depth(c)}px` }">{{ c.trim() }}</div></div>
      <div class="tr-side">
        <div class="tr-vars" :class="algo"><span v-for="(v, k) in vars" :key="k"><b>{{ k }}</b><i>{{ v }}</i></span></div>
        <div v-if="list.length" class="tr-list" :class="algo"><span v-for="(x, i) in list" :key="i" :class="{ hot: f?.i === i }"><b>{{ algo === 'birthday' ? i : i + 1 }}</b><em v-for="y in x" :key="y">{{ y }}</em></span></div>
        <div v-if="algo !== 'birthday' && algo !== 'selection'" class="tr-out"><b>Printed:</b> {{ f?.out || '–' }}</div>
      </div>
    </div>
    <p aria-live="polite">{{ f?.say ?? (A.inputs.length > 1 ? 'Choose the input. Then press “Next step”.' : 'Press “Next step”.') }}</p>
  </div>
</template>

<style scoped>
.tr { display: flex; flex-direction: column; gap: 7px; }
.tr-ctl { display: flex; gap: 8px; }
.tr-ctl button { font: inherit; font-size: 18px; font-weight: 600; padding: 3px 14px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.tr-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.tr-ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.tr-ctl button:disabled { opacity: 0.45; cursor: default; }
.tr-main { display: grid; grid-template-columns: 1.25fr 1fr; gap: 20px; }
.tr-code { padding: 6px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.tr-code div { min-height: 25px; font-size: 18px; line-height: 25px; border-radius: 6px; white-space: pre; }
.tr .hot { background: #fed7aa !important; border-color: var(--c-accent-2, #c2410c) !important; font-weight: 700; }
.tr-side { display: flex; flex-direction: column; gap: 7px; }
.tr-vars { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.tr-vars span { display: flex; justify-content: space-between; align-items: center; padding: 3px 12px; font-size: 19px; border: 2px solid var(--c-accent, #3730a3); border-radius: 9px; background: var(--c-accent-soft, #eef2ff); }
.tr-vars i { font-style: normal; font-size: 22px; font-weight: 700; }
.tr-vars.birthday, .tr-vars.average { grid-template-columns: 1fr; }
.tr-list.search, .tr-list.average { display: flex; flex-direction: column; gap: 3px; }
.tr-list.search span { display: grid; grid-template-columns: 34px 1fr 1fr; padding: 0 10px; }
.tr-list.average span { display: grid; grid-template-columns: 34px 1fr; padding: 2px 10px; }
.tr-list.birthday { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; margin-top: 6px; }
.tr-list.birthday span { display: flex; flex-direction: column; align-items: center; padding: 6px 0; white-space: nowrap; }
.tr-list.birthday em:first-of-type { font-weight: 700; }
.tr-list.smallest, .tr-list.selection { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.tr-list.smallest span, .tr-list.selection span { display: flex; flex-direction: column; align-items: center; }
.tr-list.smallest em, .tr-list.selection em { font-size: 28px; font-weight: 700; line-height: 1.4; }
.tr-list span { font-size: 18px; line-height: 1.3; border: 2px solid #94a3b8; border-radius: 8px; background: #fff; }
.tr-list b { color: var(--c-accent, #3730a3); }
.tr-list em { font-style: normal; }
.tr-out { padding: 5px 12px; font-size: 19px; border: 2px dashed #64748b; border-radius: 9px; background: #fff; }
.tr p { margin: 0 !important; padding: 5px 18px; font-size: 21px; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
