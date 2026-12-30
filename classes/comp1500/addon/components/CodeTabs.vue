<script setup lang="ts">
// The same job in several languages. Lines that start with * do the same step everywhere and are highlighted.
// set: "gcd" (Euclid's algorithm) or "pali" (palindrome check). `cols` splits long code into columns.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const props = withDefaults(defineProps<{ set?: 'gcd' | 'pali' }>(), { set: 'gcd' })
type T = { n: string, y: string, cols: string[], say: string }
const sets: Record<string, T[]> = {
  gcd: [
    { n: 'Fortran', y: '1957, for science', say: 'It has a ready-made mod function.', cols: [`subroutine gcd(value, u, v)
  integer, intent(out) :: value
  integer, intent(inout) :: u, v
  integer :: t
  do while( v /= 0 )
     t = u
     u = v
*     v = mod(t, v)
  enddo
  value = abs(u)
end subroutine gcd`] },
    { n: 'COBOL', y: '1959, for business', say: 'It reads almost like English.', cols: [`IDENTIFICATION DIVISION.
PROGRAM-ID. GCD.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 A    PIC 9(10) VALUE ZEROES.
01 B    PIC 9(10) VALUE ZEROES.
01 TEMP PIC 9(10) VALUE ZEROES.
PROCEDURE DIVISION.
Begin.
  DISPLAY "Enter first number".
  ACCEPT A
  DISPLAY "Enter second number".
  ACCEPT B`, `  IF A < B
    MOVE B TO TEMP
    MOVE A TO B
    MOVE TEMP TO A
  END-IF
  PERFORM UNTIL B = 0
    MOVE A TO TEMP
    MOVE B TO A
*    DIVIDE TEMP BY B GIVING TEMP
*      REMAINDER B
  END-PERFORM
  DISPLAY "The gcd is " A
  STOP RUN.`] },
    { n: 'Pascal', y: '1970, for teaching', say: 'begin and end mark the blocks.', cols: [`function gcd(u, v: integer): integer;
var t: integer;
begin
  while v <> 0 do
  begin
*    t := u mod v;
    u := v;
    v := t
  end;
  gcd := abs(u)
end;`] },
    { n: 'C, loop', y: '1972, for systems', say: 'Very short, but hard to read. % means mod.', cols: [`int gcd(int u, int v) {
  if (u < 0) u = -u;
  if (v < 0) v = -v;
*  if (v) while ((u %= v) && (v %= u));
  return (u + v);
}`] },
    { n: 'C, recursion', y: '1972, for systems', say: 'Functional style: no loop.', cols: [`int gcd(int u, int v) {
*  return (v != 0) ? gcd(v, u % v) : u;
}`] },
    { n: 'Python', y: '1991, for everyone', say: 'Two values change in one line.', cols: [`def gcd(u, v):
    while v:
*        u, v = v, u % v
    return abs(u)`] },
  ],
  pali: [
    { n: 'Java', y: 'recursion', say: 'Compare the two ends. Then ask the same question about the middle.', cols: [`public boolean pali(String s) {
  if (s.length() <= 1) {
    return true;
  }
  int last = s.length() - 1;
*  if (s.charAt(0) != s.charAt(last)) {
    return false;
  }
  return pali(s.substring(1, last));
}`] },
    { n: 'C', y: 'a loop', say: 'Walk from both ends to the middle. One difference is enough to say no.', cols: [`#include <string.h>
int palindrome(const char *s) {
  int i, len;
  len = strlen(s);
  for (i = 0; i < len / 2; i++) {
*    if (s[i] != s[len - i - 1]) return 0;
  }
  return 1;
}`] },
    { n: 'Python', y: 'one comparison', say: 's[::-1] is the word backward. Is it the same word?', cols: [`def is_palindrome(s):
*    return s == s[::-1]`] },
  ],
}
const L = sets[props.set]
const s = useSyncedState(`code-tabs-${props.set}`, { i: 0 })
const c = computed(() => L[s.i])
const count = computed(() => c.value.cols.join('\n').split('\n').length)
</script>

<template>
  <div class="ct" @keydown.stop>
    <div class="ct-ctl"><button v-for="(x, i) in L" :key="x.n" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="s.i = i">{{ x.n }}</button></div>
    <div class="ct-c" :class="{ two: c.cols.length > 1 }"><div v-for="(col, j) in c.cols" :key="j"><div v-for="(l, k) in col.split('\n')" :key="k" class="ln" :class="{ hot: l[0] === '*' }">{{ l.replace(/^\*/, '') || ' ' }}</div></div></div>
    <p aria-live="polite"><b>{{ c.n }}</b> ({{ c.y }}), {{ count }} lines. {{ c.say }}</p>
  </div>
</template>

<style scoped>
.ct { display: flex; flex-direction: column; gap: 8px; }
.ct-ctl { display: flex; gap: 8px; }
.ct-ctl button { font: inherit; font-size: 19px; font-weight: 600; padding: 3px 17px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ct-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ct-c { padding: 7px; border: 2px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.ln { padding: 0 10px; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 25px; white-space: pre; border-radius: 6px; }
.ct-c.two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.two .ln { font-size: 18px; line-height: 23px; }
.ct .hot { background: #fed7aa; font-weight: 700; }
.ct p { margin: 0 !important; padding: 5px 18px; font-size: 20px; line-height: 1.35; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
</style>
