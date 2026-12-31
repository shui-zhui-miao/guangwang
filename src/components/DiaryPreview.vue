<script setup lang="ts">
import sunset from '../assets/home/sunset.webp'
import ride from '../assets/home/ride.webp'
import coffee from '../assets/home/coffee.webp'
import coast from '../assets/home/coast.webp'

const photos = [
  { src: sunset, alt: 'Watching the sunset by the sea', label: 'Golden hour', date: 'Jun 14', time: '7:24 PM' },
  { src: ride, alt: 'Golden retriever leaning out of a car window', label: 'Road trip', date: 'Jun 15', time: '9:12 AM' },
  { src: coffee, alt: 'Two iced lattes on a café table', label: 'Coffee break', date: 'Jun 16', time: '10:37 AM' },
  { src: coast, alt: 'Sailboats in a seaside village', label: 'By the sea', date: 'Jun 17', time: '3:45 PM' },
]
const index = ref(0)
const current = computed(() => photos[index.value])
const notes = ref(photos.map(() => ''))
const editor = ref<HTMLDialogElement>()
const phone = ref<HTMLElement>()
const drafts = ref<string[]>([])
const selection = ref(0)

function open() {
  selection.value = index.value
  drafts.value = [...notes.value]
  editor.value?.showModal()
}

function applyEntry() {
  index.value = selection.value
  notes.value = drafts.value.map(note => note.trim())
  editor.value?.close()
  phone.value?.scrollIntoView?.({ block: 'nearest' })
}

defineExpose({ open })
</script>

<template>
  <div class="preview">
    <div class="collage" role="group" aria-label="Interactive diary preview">
      <svg class="rays" viewBox="0 0 70 65" aria-hidden="true">
        <path d="M39 43C24 33 20 33 9 28M53 31 42 5M28 57 8 59" />
      </svg>
      <svg class="heart" viewBox="0 0 82 76" aria-hidden="true">
        <path d="M31 66C16 51-3 21 10 10 20 1 31 15 35 31 49 4 79 7 74 25 69 43 40 57 24 67" />
      </svg>
      <button
        v-for="n in [1, 2]" :key="n" class="print" :class="n === 1 ? 'left-print' : 'right-print'"
        type="button" :aria-label="`Show ${photos[n].label}`" @click="index = n"
      >
        <img :src="photos[n].src" :alt="photos[n].alt">
        <span>{{ photos[n].label }}</span>
      </button>

      <div ref="phone" class="phone">
        <div class="screen">
          <button class="picture" type="button" aria-label="Write a diary entry" aria-haspopup="dialog" @click="open">
            <img :src="current.src" :class="{ sunset: index === 0 }" :alt="current.alt">
            <span class="status" aria-hidden="true">
              9:41
              <svg viewBox="0 0 64 14" fill="currentColor">
                <path d="M0 9h3v4H0zm4.5-2.5h3V13h-3zM9 4h3v9H9zm4.5-2h3v11h-3zM21 5q8-8 16 0l-2 2q-6-6-12 0zm3 3q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 2z" />
                <rect x="41" y="2" width="20" height="10" rx="2.5" fill="none" stroke="currentColor" />
                <rect x="42.5" y="3.5" width="17" height="7" rx="1.3" />
                <path d="M62 5v4q3-2 0-4" />
              </svg>
            </span>
            <span class="entry" aria-live="polite">
              <span class="date">{{ current.date }} &nbsp;·&nbsp; {{ current.time }}</span>
              <span class="caption" :class="{ long: notes[index].length > 15 }">
                {{ notes[index] || current.label }}
              </span>
            </span>
          </button>
          <div class="strip" role="group" aria-label="Pick a photo">
            <button
              v-for="(photo, i) in photos" :key="photo.src" type="button"
              :aria-pressed="index === i" :aria-label="photo.label" @click="index = i"
            >
              <img :src="photo.src" alt="">
            </button>
          </div>
        </div>
      </div>
      <div class="hint" aria-hidden="true">
        Pick a photo
        <svg viewBox="0 0 120 64">
          <path d="M5 12C0 61 74 50 57 27 46 11 26 63 112 44m-17-10 18 10-14 14" />
        </svg>
      </div>
      <svg class="spark" viewBox="0 0 75 70" aria-hidden="true">
        <path d="M26 4Q24 26 5 32q19 1 26 26 0-23 19-29Q30 25 26 4ZM59 42q0 12-10 13 12 0 14 13 0-12 10-16-10 0-14-10Z" />
      </svg>
    </div>

    <dialog ref="editor" aria-labelledby="editor-title" @click.self="editor?.close()">
      <form @submit.prevent="applyEntry">
        <button class="close" aria-label="Close" type="button" @click="editor?.close()">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5" /></svg>
        </button>
        <h2 id="editor-title">
          Try the diary
        </h2>
        <p>Choose a photo and give it a caption. This preview stays on this page until you refresh.</p>
        <div class="choices" role="group" aria-label="Diary photo">
          <button
            v-for="(photo, i) in photos" :key="photo.src" type="button" :aria-pressed="selection === i"
            :aria-label="photo.label" @click="selection = i"
          >
            <img :src="photo.src" :alt="photo.alt">
          </button>
        </div>
        <label for="note">Your caption</label>
        <input id="note" v-model="drafts[selection]" type="text" :placeholder="photos[selection].label" maxlength="36" autocomplete="off">
        <button type="submit" class="apply">
          Preview entry
        </button>
      </form>
    </dialog>
  </div>
</template>

<style scoped>
.preview {
  container-type: inline-size;
  min-width: 0;
}

.collage {
  position: relative;
  font-size: min(.46vw, 6.59px);
  font-size: 1cqw;
  aspect-ratio: 100/88;
  user-select: none;
}

.collage svg:not(.status svg) {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.heart, .rays, .hint, .spark {
  position: absolute;
  color: var(--accent);
}

.heart { width: 13%; top: 10%; right: 6%; stroke-width: 5.4; transform: rotate(10deg); }
.rays { width: 10%; top: 6%; left: 2%; stroke-width: 5.2; }
.spark { width: 10%; bottom: 1%; right: 18%; stroke-width: 3.4; }
.hint {
  bottom: 19%;
  left: 1%;
  color: #433328;
  font: 600 4.45em/1 Caveat, cursive;
  transform: rotate(-9deg);
}

.hint svg {
  position: absolute;
  width: 92%;
  top: 116%;
  left: 12%;
  transform: rotate(14deg);
  stroke-width: 3;
}

.print {
  width: 32%;
  padding: 1.5em 1.5em 1em;
  background: #fffef9;
  position: absolute;
  border-radius: .5em;
  box-shadow: 0 2.2em 4em -1em #79381940, 0 .3em .9em #6f361530, inset 0 0 0 .12em #6236180d;
  transform: rotate(var(--tilt));
  transition: transform .25s;
}

.print::before {
  content: '';
  position: absolute;
  width: 49%;
  height: 11%;
  top: -4%;
  left: 24%;
  background: repeating-linear-gradient(92deg, #f4dbad1c 0 .3em, #b5844410 .35em .52em), #eed2a4bf;
  clip-path: polygon(0 0,100% 0,98% 12%,100% 20%,98% 40%,100% 62%,98% 78%,100% 100%,0 100%,2% 80%,0 65%,2% 45%,0 25%,2% 12%);
  transform: rotate(-5deg);
}

.print img { width: 100%; }
.print span { display: block; margin-top: .18em; font: 600 4.55em/1.15 Caveat, cursive; }
.left-print span { padding-right: .6em; }
.left-print { left: 3%; top: 20%; --tilt: -13deg; }
.right-print { right: -.2%; top: 45%; --tilt: 11deg; z-index: 1; }
.right-print::before { transform: rotate(7deg); }

.phone {
  position: absolute;
  left: 31%;
  top: 2%;
  width: 41%;
  aspect-ratio: 1/2.04;
  transform: rotate(6deg);
  padding: 1.55em;
  border-radius: 6.9em;
  background: #131211;
  box-shadow:
    inset 0 0 0 .18em #34312e,
    inset 0 0 0 .37em #d1c8bb,
    inset .3em .4em .25em .27em #93897e,
    .24em .36em .16em #5a4d40,
    0 1em 2.2em #4c280432, .8em 4em 6.5em -1em #682e1347;
}

.phone::before, .phone::after {
  content: '';
  position: absolute;
  width: .5em;
  background: #645e53;
  border-radius: .3em;
}

.phone::before { left: -.39em; top: 21em; height: 5.5em; box-shadow: 0 7em #645e53; }
.phone::after { right: -.45em; top: 26em; height: 9em; }

.screen {
  height: 100%;
  position: relative;
  border-radius: 5.45em;
  color: white;
  overflow: hidden;
  background: #312216;
}

.screen::after {
  content: '';
  position: absolute;
  bottom: 1.1em;
  width: 13em;
  height: .6em;
  border-radius: 1em;
  left: 50%;
  transform: translateX(-50%);
  background: white;
}

.picture, .picture img, .picture::after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.picture .sunset { object-position: 35%; }
.picture::after {
  content: '';
  background: linear-gradient(#241c1738, transparent 18%, transparent 46%, #1c0a037d 72%, #170a04a8);
}
.picture:focus-visible { outline-offset: -.8em; outline-color: #fff; }
.status, .entry { position: absolute; z-index: 1; }
.status {
  inset: .8em 10% auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 650 2.15em/1.4 Arial, sans-serif;
}

.status svg { width: 27%; }
.status::before {
  content: '';
  position: absolute;
  width: 36%;
  height: 1.4em;
  border-radius: 3em;
  background: #050505;
  left: 32%;
  top: 0;
}

.entry {
  inset: auto 5% 21%;
  text-shadow: 0 .14em .75em #120b03a1;
}

.date { font-size: 2.05em; font-weight: 600; }
.caption { display: block; font: 650 5.9em/1.1 Caveat, cursive; letter-spacing: -.04em; overflow-wrap: anywhere; }
.caption.long { font-size: 4.2em; }
.strip {
  display: flex;
  position: absolute;
  bottom: 5.3em;
  left: 10%;
  width: 80%;
  gap: 1.25em;
}

.strip button { width: 100%; position: relative; }
.strip button::before { content: ''; position: absolute; inset: -1.5em -.6em; }
.strip img, .choices img { border-radius: 21%; width: 100%; }
.strip img { opacity: .78; transition: opacity .2s; }
.strip [aria-pressed="true"] img { outline: .36em solid white; outline-offset: .3em; opacity: 1; }
@supports not (font-size: 1cqw) {
  @media (max-width: 740px) {
    .collage { font-size: min(.89vw, 5.1px); }
  }
}
@media (hover: hover) {
  .strip button:hover img { opacity: 1; }
  .print:hover { transform: translateY(-1em) rotate(var(--tilt)); }
}

dialog {
  margin: auto;
  padding: 0;
  border-radius: 26px;
  width: min(92vw, 460px);
  color: var(--ink);
  background: #fffcf6;
}
dialog::backdrop { background: #22130a70; backdrop-filter: blur(6px); }
form { padding: clamp(22px, 5vw, 36px); }
h2 { font-size: 32px; font-weight: 780; letter-spacing: -.05em; }
p { margin-top: 6px; color: var(--secondary); }
.close { position: absolute; top: 16px; right: 16px; background: #f3eee7; padding: 10px; border-radius: 50%; }
.close svg { width: 20px; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
.choices { display: flex; gap: 12px; margin-block: 26px; }
.choices button { width: 25%; border-radius: 21%; }
.choices [aria-pressed="true"] { outline: 3px solid var(--accent); outline-offset: 2px; }
label { font-weight: 700; }
input, .apply { width: 100%; padding: 13px 16px; border-radius: 14px; }
input { margin-top: 8px; background: white; border: 1px solid #cdc5bd; }
.apply { margin-top: 24px; color: white; background: var(--ink); font-weight: 700; }
:global(html:has(.preview dialog[open])) { overflow: hidden; }
</style>
