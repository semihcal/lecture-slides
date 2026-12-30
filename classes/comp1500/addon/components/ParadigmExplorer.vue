<script setup lang="ts">
// Five programming paradigms: the idea, an everyday picture, a small real example and its key words.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const P = [
  { n: 'Imperative', idea: 'A program is a list of commands. Each one can change a value.', like: 'Directions: go straight, turn left, stop.', lang: 'C', code: 'count = count + 1;', say: 'This command changes the value of count.', key: 'step by step, variables change' },
  { n: 'Structured', idea: 'The commands are organized in clear blocks.', like: 'A book with chapters, not one endless page.', lang: 'C', code: 'for (i = 0; i < 10; i++) {\n    printf("%d\\n", i);\n}', say: 'One block repeats: it prints 0 to 9.', key: 'functions, loops, conditions' },
  { n: 'Object-oriented', idea: 'A program is a group of objects. Each has data and actions.', like: 'A classroom: each student has a name and can study.', lang: 'Java', code: 'Car myCar = new Car();\nmyCar.drive();', say: 'Car is the class, the plan. myCar is one object.', key: 'classes, methods, encapsulation' },
  { n: 'Functional', idea: 'A program is made of functions, as in math: input → output.', like: 'A juice machine: fruit in, juice out, always the same.', lang: 'Python', code: 'doubled = list(map(\n    lambda x: x * 2, numbers))', say: 'It returns a new list. numbers does not change.', key: 'pure functions, no side effects' },
  { n: 'Logic', idea: 'You give facts and rules. The computer finds the answer.', like: 'A detective with clues.', lang: 'Prolog', code: 'parent(alex, bob).\nparent(bob, carl).\nancestor(X, Y) :- parent(X, Y).\nancestor(X, Y) :-\n    parent(X, Z), ancestor(Z, Y).', say: 'Ask: is Alex an ancestor of Carl? The answer is yes.', key: 'facts, rules, questions' },
]
const s = useSyncedState('paradigm-explorer', { i: 0 })
const c = computed(() => P[s.i])
</script>

<template>
  <div class="pdx" @keydown.stop>
    <div class="px-ctl"><button v-for="(p, i) in P" :key="p.n" type="button" :class="{ on: s.i === i }" :aria-pressed="s.i === i" @click="s.i = i">{{ p.n }}</button></div>
    <div class="px-m" aria-live="polite">
      <div class="px-l"><p class="idea">{{ c.idea }}</p><p><b>Like:</b> {{ c.like }}</p><p><b>Key words:</b> {{ c.key }}</p></div>
      <div class="px-r"><b>Example in {{ c.lang }}</b><pre>{{ c.code }}</pre><p>{{ c.say }}</p></div>
    </div>
  </div>
</template>

<style scoped>
.pdx { display: flex; flex-direction: column; gap: 18px; }
.px-ctl { display: flex; gap: 10px; }
.px-ctl button { flex: 1; font: inherit; font-size: 20px; font-weight: 700; padding: 8px 4px; border: 2px solid var(--c-accent, #3730a3); border-radius: 10px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.px-ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.px-m { display: grid; grid-template-columns: 1fr 1.25fr; gap: 20px; align-items: stretch; min-height: 270px; }
.px-l, .px-r { padding: 14px 18px; border: 3px solid var(--c-accent, #3730a3); border-radius: 12px; background: #fff; }
.px-r { border-color: var(--c-accent-2, #c2410c); }
.pdx p { margin: 0 0 12px !important; font-size: 21px; line-height: 1.4; }
.pdx .idea { font-size: 23px; font-weight: 700; }
.px-r b { font-size: 21px; }
.px-r pre { margin: 8px 0 12px !important; padding: 12px 14px !important; font-family: var(--slidev-font-mono, monospace); font-size: 20px !important; line-height: 1.5 !important; border-radius: 10px; background: var(--c-accent-2-soft, #fff7ed) !important; }
</style>
