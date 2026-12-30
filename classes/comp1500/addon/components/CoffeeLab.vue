<script setup lang="ts">
// A human protocol: ordering tea, once with the rules and once without.
import { computed } from 'vue'
import { useSyncedState } from '../../../../theme/composables/useSyncedState'

const M = [
  { t: 'Follow the rules', f: [
    ['', '', 'A customer and a barista meet. Both know how this works.'],
    ['c', 'Hello!', 'Order: a greeting comes first.'],
    ['b', 'Hi! What can I get you?', 'Action: after a greeting, the barista asks.'],
    ['c', 'A small tea, please.', 'Format: a size and a drink. The barista understands it.'],
    ['b', 'That is 3 dollars.', 'Action: after an order comes the price.'],
    ['c', '(pays)', 'Now it is the barista’s turn again.'],
    ['b', 'Here is your tea. Bye!', 'Done. Both know that the conversation is over.']] },
  { t: 'Break the rules', f: [
    ['', '', 'Same shop, but this customer does not know the rules.'],
    ['c', '(pays first)', 'Wrong order! The barista does not know what the money is for.'],
    ['b', 'Hello? What would you like?', 'The barista tries to start again.'],
    ['c', 'Small!', 'Wrong format! A size, but no drink.'],
    ['b', 'A small … what?', 'The barista waits for an answer.'],
    ['c', '(says nothing)', 'No action when one was expected.'],
    ['b', 'Next, please!', 'After some time, the barista gives up. Computers call this a timeout.']] },
]
const s = useSyncedState('coffee-lab', { m: 0, k: 0 })
const F = computed(() => M[s.m].f)
</script>

<template>
  <div class="cof" @keydown.stop>
    <div class="ctl"><button v-for="(m, i) in M" :key="m.t" type="button" :class="{ on: s.m === i }" :aria-pressed="s.m === i" @click="s.m = i; s.k = 0">{{ m.t }}</button><button type="button" class="go" :disabled="s.k >= F.length - 1" @click="s.k++">Next step</button><button type="button" :disabled="s.k === 0" @click="s.k = 0">Start again</button></div>
    <div class="cof-b"><div v-for="(f, i) in F.slice(1)" :key="i" :class="[f[0], { off: i >= s.k }]"><b>{{ f[0] === 'c' ? 'Customer' : 'Barista' }}:</b> {{ f[1] }}</div></div>
    <p class="say" aria-live="polite">{{ F[s.k][2] }}</p>
  </div>
</template>

<style scoped>
.cof { display: flex; flex-direction: column; gap: 14px; }
.ctl { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ctl button { font: inherit; font-size: 20px; font-weight: 700; padding: 5px 16px; border: 2px solid var(--c-accent, #3730a3); border-radius: 999px; background: #fff; color: var(--c-accent, #3730a3); cursor: pointer; white-space: nowrap; }
.ctl .on { background: var(--c-accent, #3730a3); color: #fff; }
.ctl .go { border-color: var(--c-accent-2, #c2410c); color: var(--c-accent-2, #c2410c); }
.ctl button:disabled { opacity: 0.45; cursor: default; }
.say { margin: 0 !important; padding: 8px 18px; font-size: 22px; line-height: 1.4; border-left: 6px solid var(--c-accent-2, #c2410c); border-radius: 8px; background: var(--c-accent-2-soft, #fff7ed); }
.cof { gap: 12px; }
.cof-b { display: flex; flex-direction: column; gap: 7px; }
.cof-b > div { width: 62%; padding: 3px 18px; border: 2px solid var(--c-accent, #3730a3); border-radius: 14px; background: #eef2ff; font-size: 21px; line-height: 1.5; }
.cof-b .b { align-self: flex-end; border-color: var(--c-accent-2, #c2410c); background: #fff7ed; }
.cof-b .off { visibility: hidden; }
</style>
