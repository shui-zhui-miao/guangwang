<script setup lang="ts">
import { ref } from 'vue'
import track from '../assets/look-track.webp'
import linen from '../assets/look-linen.webp'
import denim from '../assets/look-denim.webp'

const looks = [
  { image: track, alt: 'Vermilion track jacket over a white tank and loose jeans' },
  { image: linen, alt: 'Beige blazer with a black tank and ivory trousers' },
  { image: denim, alt: 'Blue denim jacket and navy cap with charcoal trousers' },
]
// Keep the side portraits facing out as the selected look moves to the front.
const positions = [
  ['front', 'right', 'left'],
  ['right', 'front', 'left'],
  ['left', 'right', 'front'],
]
const active = ref(0)

function move(step: number) {
  active.value = (active.value + step + looks.length) % looks.length
}

let start: Touch | null
function startSwipe(event: TouchEvent) {
  start = event.touches.length === 1 ? event.touches[0] : null
}

function endSwipe(event: TouchEvent) {
  if (!start)
    return
  const dx = event.changedTouches[0].clientX - start.clientX
  const dy = event.changedTouches[0].clientY - start.clientY
  start = null
  if (Math.abs(dx) > Math.max(36, Math.abs(dy))) {
    event.preventDefault()
    move(dx < 0 ? 1 : -1)
  }
}
</script>

<template>
  <section
    class="lookbook" aria-label="Outfit inspiration" aria-roledescription="carousel"
    @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)"
  >
    <div class="stack" @touchstart.passive="startSwipe" @touchend="endSwipe">
      <button
        v-for="(look, i) in looks" :key="look.image" type="button"
        class="photo" :class="positions[active][i]"
        :aria-label="i === active ? 'Show next outfit' : `Show ${look.alt}`"
        @click="i === active ? move(1) : active = i"
      >
        <img :src="look.image" :alt="look.alt" width="900" height="1200" draggable="false">
      </button>
      <svg class="sparkles" viewBox="0 0 84 79" fill="none" aria-hidden="true">
        <path d="M33 9C31 30 26 40 4 45C24 46 31 54 34 75C38 52 41 46 60 42C39 39 37 31 33 9ZM62 3C60 15 57 18 47 21C58 21 62 25 64 36C65 24 69 20 80 18C67 17 65 14 62 3Z" stroke="currentColor" stroke-linejoin="round" stroke-width="4" />
      </svg>
      <svg class="sticker" viewBox="-52 -52 104 104" aria-hidden="true">
        <path d="M0 -47L8 -36L20 -42L23 -29L37 -29L34 -15L46 -10L37 0L46 10L34 15L37 29L23 29L20 42L8 36L0 47L-8 36L-20 42L-23 29L-37 29L-34 15L-46 10L-37 0L-46 -10L-34 -15L-37 -29L-23 -29L-20 -42L-8 -36Z" fill="var(--orange)" stroke="white" stroke-width="7" stroke-linejoin="round" paint-order="stroke" />
        <ellipse cx="-10" cy="-9" rx="3.6" ry="7.5" />
        <path d="M5 -7Q11 -16 17 -9M-20 4C-11 26 14 23 20 3" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="4.3" />
      </svg>
    </div>
    <div class="controls">
      <button type="button" aria-label="Previous look" @click="move(-1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m8-8-8 8 8 8" /></svg>
      </button>
      <span class="counter" aria-live="polite" aria-atomic="true">
        <span class="sr-only">{{ looks[active].alt }}. Look </span>
        0{{ active + 1 }}
        <span class="progress" aria-hidden="true"><span :style="{ transform: `translateX(${active * 100}%)` }" /></span>
        <span class="sr-only">of</span>
        <span class="total">0{{ looks.length }}</span>
      </span>
      <button type="button" aria-label="Next look" @click="move(1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8" /></svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
.lookbook {
  width: 100%;
  max-width: 670px;
  justify-self: center;
}

.stack {
  position: relative;
  aspect-ratio: 1.31;
  touch-action: pan-y pinch-zoom;
  user-select: none;
  isolation: isolate;
}

.photo {
  position: absolute;
  width: 49%;
  top: 6%;
  left: 25.5%;
  padding: clamp(5px, .55vw, 8px);
  background: white;
  border-radius: 6% / 4.5%;
  box-shadow: 0 2px 6px #331f0b0a, 0 12px 26px -8px #29170b33;
  transition: transform .5s cubic-bezier(.22,.7,.27,1), box-shadow .3s;
}

.photo img {
  width: 100%;
  height: auto;
  border-radius: 4.5% / 3.4%;
}

.front {
  z-index: 1;
  transform: translateY(-4%) rotate(4deg);
  box-shadow: 0 2px 8px #331f0b12, 0 18px 38px -12px #2814034d;
}

.left { transform: translate(-44%, 6%) rotate(-12deg) scale(.86); }
.right { transform: translate(44%, 7%) rotate(14deg) scale(.86); }
.photo:first-child.left { transform: translate(-55%, 7%) rotate(-14deg) scale(.8); }
.photo:first-child.right { transform: translate(52%, 8%) rotate(15deg) scale(.8); }
.photo:focus-visible { outline: 3px solid var(--ink); }

.sparkles, .sticker {
  position: absolute;
  z-index: 3;
  pointer-events: none;
}

.sparkles {
  width: 12.5%;
  left: 8%;
  top: -1%;
  transform: rotate(-10deg);
}

.sticker {
  width: 19%;
  right: 17%;
  bottom: 6%;
  transform: rotate(13deg);
  filter: drop-shadow(0 3px 4px #24120533);
}

.controls, .counter {
  display: flex;
  align-items: center;
  justify-content: center;
}

.controls {
  gap: 22px;
  margin-top: 4%;
}

.controls button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid #c8c6c0;
  border-radius: 50%;
  transition: color .2s, background .2s, border-color .2s;
}

.controls svg {
  width: 20px;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

.counter {
  gap: 12px;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.total { color: #76736e; }

.progress {
  width: 72px;
  height: 2px;
  background: #dddcd6;
}

.progress span {
  display: block;
  width: calc(100% / v-bind('looks.length'));
  height: 100%;
  background: currentColor;
  transition: transform .3s;
}

@media (hover: hover) {
  .controls button:hover {
    color: white;
    background: var(--ink);
    border-color: var(--ink);
  }

  .left:hover { transform: translate(-48%, 4%) rotate(-14deg) scale(.88); }
  .right:hover { transform: translate(48%, 5%) rotate(16deg) scale(.88); }
}

@media (prefers-reduced-motion: reduce) {
  .photo, .progress span { transition: none; }
}
</style>
