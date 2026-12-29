<script setup lang="ts">
import { onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { useEventListener, useResizeObserver } from '@vueuse/core'

const props = defineProps<{ title: string }>()
const words = props.title.split(' ')
const lastWord = words.pop()
const previousTitle = document.title

const article = ref<HTMLElement>()
const toolbar = ref<HTMLElement>()
const headings = shallowRef<HTMLElement[]>([])
const current = ref(0)
const progress = ref(0)
const size = ref(0)
let selectedSection = 0

function updatePosition() {
  const end = document.documentElement.scrollHeight - window.innerHeight
  progress.value = end > 0 ? Math.min(1, Math.max(0, window.scrollY / end)) : 0
  // The last few headings can share one scroll position on tall screens.
  if (progress.value === 1) {
    current.value = selectedSection || headings.value.length
    return
  }
  selectedSection = 0
  const top = (toolbar.value?.offsetHeight ?? 0) + 48
  const next = headings.value.findIndex(heading => heading.getBoundingClientRect().top > top)
  current.value = next < 0 ? headings.value.length : next
}

onMounted(() => {
  document.title = `${props.title} · Luket`
  headings.value = Array.from(article.value!.querySelectorAll('h2'))
  updatePosition()
})
onUnmounted(() => {
  document.title = previousTitle
})
useResizeObserver(article, updatePosition)
useEventListener(window, 'scroll', updatePosition, { passive: true })
useEventListener(window, 'resize', updatePosition)

function jump(index: number) {
  selectedSection = index
  if (index === 0)
    window.scrollTo({ top: 0 })
  else
    headings.value[index - 1].scrollIntoView({ block: 'start' })
  updatePosition()
}

function chooseSection(event: Event) {
  const select = event.target as HTMLSelectElement
  jump(Number(select.value))
  select.value = ''
}
</script>

<template>
  <div class="reader">
    <header ref="toolbar">
      <div class="tools">
        <div class="brand">
          <img src="/luket.jpg" alt="" width="42" height="42">
          Luket
        </div>
        <div class="text-size" role="group" aria-label="Text size">
          <button type="button" aria-label="Decrease text size" :disabled="size <= -1" @click="size--">
            A−
          </button>
          <button type="button" aria-label="Increase text size" :disabled="size >= 3" @click="size++">
            A+
          </button>
        </div>
        <label class="choose">
          Contents
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <select aria-label="Jump to section" @change="chooseSection">
            <option value="" disabled selected>Contents</option>
            <option value="0">Introduction</option>
            <option v-for="(heading, i) in headings" :key="i" :value="i + 1">
              {{ i + 1 }}. {{ heading.dataset.label }}
            </option>
          </select>
        </label>
      </div>
      <div class="reading-progress" :style="{ transform: `scaleX(${progress})` }" />
    </header>

    <div class="layout">
      <nav aria-label="On this page">
        <p>Contents</p>
        <button v-for="(heading, i) in headings" :key="i" type="button" :aria-current="current === i + 1 ? 'location' : undefined" @click="jump(i + 1)">
          <span>{{ String(i + 1).padStart(2, '0') }}</span>
          {{ heading.dataset.label }}
        </button>
        <button type="button" class="back" @click="jump(0)">
          Back to top ↑
        </button>
      </nav>
      <article ref="article" :style="{ fontSize: `${1 + size * 0.1}em` }">
        <h1>
          {{ words.join(' ') }} <em>{{ lastWord }}<svg viewBox="0 0 250 32" aria-hidden="true">
            <path d="M3 19C39 5 150 -7 239 7Q248 9 247 14C246 18 240 16 232 15C160 7 77 14 11 27Q1 29 3 19Z" />
            <path d="M60 27C102 17 184 14 211 19Q218 21 215 24Q142 21 67 31Z" />
          </svg></em>
        </h1>
        <slot />
        <button type="button" class="back" @click="jump(0)">
          Back to top ↑
        </button>
      </article>
    </div>
  </div>
</template>

<style scoped>
.reader {
  --ink: #151412;
  --orange: #ff8426;
  --line: #e2dfd8;
  --bar: 82px;
  background: #faf9f5;
  color: var(--ink);
  font: 17px/1.72 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

header {
  position: sticky;
  z-index: 2;
  top: 0;
  background: inherit;
  border-bottom: 1px solid var(--line);
}

.tools, .layout {
  width: min(88%, 1110px);
  margin: auto;
}

.tools, .brand, .text-size {
  display: flex;
  align-items: center;
}

.tools { height: var(--bar); }

.brand {
  gap: 10px;
  margin-right: auto;
  font-size: 32px;
  letter-spacing: -.052em;
  font-weight: 800;
}

.brand img { border-radius: 25%; }
.choose { display: none; }

.text-size {
  border: 1px solid #cecac2;
  border-radius: 24px;
  font-weight: 500;
}

.text-size button {
  width: 52px;
  height: 39px;
  line-height: 1;
}

.text-size button:first-child { font-size: 14px; }

.text-size button + button {
  background: linear-gradient(#cecac2, #cecac2) left center / 1px 44% no-repeat;
}

.text-size button:disabled { color: #aaa79f; }

.reading-progress {
  position: absolute;
  bottom: -1px;
  width: 100%;
  height: 3px;
  background: var(--orange);
  transform-origin: left;
}

.layout {
  display: grid;
  grid-template-columns: 25% minmax(0, 1fr);
  column-gap: 8%;
  align-items: start;
  padding-block: 64px 100px;
}

nav {
  position: sticky;
  top: calc(var(--bar) + 45px);
  max-height: calc(100vh - var(--bar) - 68px);
  overflow: auto;
  font-size: 15px;
  line-height: 1.4;
}

nav p {
  margin-bottom: 16px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .12em;
}

nav button:not(.back) {
  display: flex;
  width: 100%;
  gap: 15px;
  padding: 10px 8px 10px 17px;
  border-left: 2px solid var(--line);
  text-align: left;
  color: #5d5a54;
}

nav button span {
  color: #79766f;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  line-height: 21px;
}

nav button[aria-current]:not(.back) {
  border-color: var(--orange);
  color: var(--ink);
  font-weight: 600;
  background: linear-gradient(to right, #ff842616, transparent);
}

nav button[aria-current] span { color: #ac4d04; }

.back {
  display: block;
  margin-top: 22px;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 500;
}

article {
  min-width: 0;
  overflow-wrap: anywhere;
  color: #413f3b;
}

h1 {
  margin: -.07em 0 .7em;
  color: var(--ink);
  font-size: clamp(46px, 5vw, 72px);
  font-weight: 700;
  letter-spacing: -.046em;
  line-height: 1.08;
}

h1 em {
  position: relative;
  font: italic 1.07em/.98 'Times New Roman', Times, serif;
  letter-spacing: -.042em;
}

h1 svg {
  position: absolute;
  top: 101%;
  right: 0;
  width: 76%;
  height: .3em;
  fill: var(--orange);
  transform: rotate(-3deg);
}

article :deep(h2) {
  margin: 1.65em 0 .8em;
  padding-top: 1.38em;
  border-top: 1px solid var(--line);
  scroll-margin-top: var(--bar);
  font-size: 1.6em;
  font-weight: 600;
  letter-spacing: -.035em;
  line-height: 1.25;
  color: var(--ink);
  text-wrap: pretty;
}

article :deep(h2 span) { color: #c65a0c; }
article :deep(p + p) { margin-top: 1em; }
article :deep(p) { text-wrap: pretty; }
article :deep(strong) { color: var(--ink); font-weight: 600; }

article :deep(h3) {
  margin: 1.5em 0 .6em;
  font-size: 1.2em;
  line-height: 1.4;
  color: var(--ink);
  font-weight: 600;
  letter-spacing: -.02em;
}

article .back {
  margin-top: 3em;
  padding: 10px 20px;
  border-radius: 30px;
  background: var(--ink);
  color: white;
}

@media (hover: hover) {
  button:enabled:hover { color: #ad4b00; }
  nav button:not(.back):hover { background-color: #ff842610; }
  article .back:hover { background: var(--orange); color: var(--ink); }
}

@media (max-width: 900px) {
  .reader { --bar: 64px; font-size: 16px; }
  .tools, .layout { width: min(90%, 700px); }
  .layout { display: block; padding-block: 38px 64px; }
  .brand { font-size: 25px; gap: 7px; }
  .brand img { width: 34px; height: auto; }
  .text-size button { width: 42px; height: 40px; }
  nav { display: none; }

  .choose {
    display: flex;
    align-items: center;
    gap: 6px;
    position: relative;
    margin-left: 12px;
    padding: 0 13px;
    height: 42px;
    border-radius: 24px;
    background: var(--ink);
    color: white;
    font-size: 14px;
    font-weight: 500;
  }

  select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    font-size: 16px;
  }

  .choose:focus-within { outline: 2px solid var(--orange); outline-offset: 2px; }
  h1 { font-size: clamp(34px, 10.8vw, 58px); margin-bottom: .85em; }
  article :deep(h2) { font-size: 1.42em; }
}

@media (max-width: 360px) {
  .brand { font-size: 22px; gap: 5px; }
  .brand img { width: 28px; }
  .choose { margin-left: 6px; padding: 0 10px; }
  .text-size button { width: 35px; }
}
</style>
