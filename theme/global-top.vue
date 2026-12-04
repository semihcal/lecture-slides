<!--
  On every slide:
  - a button in the top right corner that goes back to the class home page
    (the list of the class's lectures);
  - the course code, slide number and progress bar, except on the cover.
  The home button is left out of exports (PPTX, PDF), the presenter view, and
  builds where there is no home page (local dev, or a single deck at the root).
-->
<script setup lang="ts">
// A deck built by scripts/build-all.mjs lives at <base>/<class>/<deck>/, and
// the class home page at <base>/<class>/. BASE_URL is "/" in dev and for a
// single deck build.
const base = import.meta.env.BASE_URL
const home = base.replace(/[^/]+\/$/, '')
const hasHome = home !== base

// The course code is the part of the deck title before the first dash:
// "COMP 1600 – Topic" gives "COMP 1600".
const courseOf = (title: unknown) => String(title || '').split(/\s+[–-]\s+/)[0]
</script>

<template>
  <a
    v-if="hasHome && !$nav.isPrintMode && !$nav.isPresenter && !$nav.isEmbedded"
    class="home-btn" :href="home" title="All lectures"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h5v-6h3v6h5V9.5" /></svg>
    All lectures
  </a>
  <div v-if="$nav.currentLayout !== 'cover'" class="deck-footer">
    <div class="track">
      <div class="fill" :style="{ width: `${($nav.currentPage / $nav.total) * 100}%` }" />
    </div>
    <span class="count">{{ courseOf($slidev.configs.title) }} · {{ $nav.currentPage }} / {{ $nav.total }}</span>
  </div>
</template>

<style scoped>
.home-btn {
  position: absolute;
  top: 12px;
  right: 16px;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 12px 3px 9px;
  border-radius: 999px;
  border: 1.5px solid #c7d2fe;
  background: rgba(255, 255, 255, 0.85);
  color: #3730a3;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
  opacity: 0.6;
  transition: opacity 0.15s ease, background 0.15s ease, color 0.15s ease;
}
.home-btn:hover,
.home-btn:focus-visible {
  opacity: 1;
  background: #3730a3;
  border-color: #3730a3;
  color: #fff;
}
.home-btn:focus-visible { outline: 3px solid #c2410c; outline-offset: 2px; }
.home-btn svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.deck-footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}
.track {
  height: 5px;
  background: #cbd5e1;
}
.fill {
  height: 100%;
  background: #3730a3;
  transition: width 0.3s ease;
}
.count {
  position: absolute;
  right: 20px;
  bottom: 12px;
  font-size: 18px;
  color: #475569;
  font-variant-numeric: tabular-nums;
}
</style>
