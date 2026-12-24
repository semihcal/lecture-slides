<!-- Source credit, shown in the bottom-left corner of the slide it is placed
     on (the slide before the exit ticket). It matches the "CODE · n / N"
     footer in the opposite corner. Put this class's credit text in the slot
     below, or pass it in a deck: <Credit>Prepared from ...</Credit>. -->
<template>
  <div class="deck-credit">
    <slot>This slide is prepared from Prof. David Stucki's notes</slot>
  </div>
</template>

<style scoped>
.deck-credit {
  position: absolute;
  left: 20px;
  bottom: 12px;
  font-size: 18px;
  line-height: 1.5;
  color: #475569;
}
</style>
