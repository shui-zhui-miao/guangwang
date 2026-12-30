<script setup lang="ts">
import { useEventListener, useResizeObserver } from '@vueuse/core'
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps<{
  title: string
  sections: { id: string; title: string; label?: string }[]
}>()

const previousTitle = document.title
const article = ref<HTMLElement>()
const current = ref(0)
let headings: HTMLElement[] = []

function updateSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  // Short final sections can share the same bottom scroll position.
  if (atEnd && headings[current.value - 1]?.getBoundingClientRect().top >= 0)
    return
  const next = headings.findIndex(heading => heading.getBoundingClientRect().top > 100)
  current.value = atEnd || next === -1 ? headings.length : next
}

// Scroll within this document without adding entries to the in-app browser history.
function goTo(index: number) {
  current.value = index
  if (index === 0) {
    window.scrollTo(0, 0)
    return
  }
  headings[index - 1].scrollIntoView()
}

function selectSection(event: Event) {
  goTo((event.target as HTMLSelectElement).selectedIndex)
}

onMounted(() => {
  document.title = `${props.title} — Comhe`
  headings = Array.from(article.value?.querySelectorAll('h2') ?? [])
  updateSection()
})
onUnmounted(() => {
  document.title = previousTitle
})
useEventListener('scroll', updateSection, { passive: true })
useResizeObserver(article, updateSection)
</script>

<template>
  <div class="legal">
    <header>
      <div class="width">
        <div class="brand">
          <img src="/comhe/mark.svg" width="40" height="30" alt="">
          Comhe
        </div>
        <h1>{{ title }}</h1>
      </div>
    </header>
    <div class="width layout">
      <nav aria-label="On this page">
        <div class="contents">
          <p>On this page</p>
          <button type="button" :aria-current="current === 0 ? 'location' : undefined" @click="goTo(0)">
            Overview
          </button>
          <button
            v-for="(section, i) in sections" :key="section.id"
            type="button" :aria-current="current === i + 1 ? 'location' : undefined"
            @click="goTo(i + 1)"
          >
            <span>{{ String(i + 1).padStart(2, '0') }}</span>
            {{ section.label ?? section.title }}
          </button>
        </div>
        <div class="compact">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5" />
          </svg>
          <select aria-label="On this page" :value="current" @change="selectSection">
            <option value="0">
              On this page
            </option>
            <option v-for="(section, i) in sections" :key="section.id" :value="i + 1">
              {{ i + 1 }}. {{ section.label ?? section.title }}
            </option>
          </select>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
          <button type="button" aria-label="Back to top" @click="goTo(0)">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </button>
        </div>
      </nav>
      <article ref="article">
        <slot name="overview" />
        <section v-for="(section, i) in sections" :key="section.id">
          <h2 :id="section.id">
            <span>{{ i + 1 }}.</span> {{ section.title }}
          </h2>
          <slot :name="section.id" />
        </section>
        <button class="top" type="button" @click="goTo(0)">
          Back to top
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20V4m-7 7 7-7 7 7" />
          </svg>
        </button>
      </article>
    </div>
  </div>
</template>

<style scoped>
@font-face {
  font-family: Anton;
  src: url('/comhe/anton.woff2') format('woff2');
  font-display: swap;
}

.legal {
  --accent: #ff601c;
  --paper: #fff;
  --ink: #171718;
  --text: #424349;
  --muted: #696970;
  --line: #e5e5e7;
  --highlight: #b73500;
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font: 400 16px/1.72 'DM Sans', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.width {
  width: min(88%, 1120px);
  margin: 0 auto;
}

header {
  position: relative;
  isolation: isolate;
  background: #090909;
  color: white;
  padding: 32px 0 45px;
  overflow: hidden;
}

header::before {
  content: '';
  position: absolute;
  inset: 0 0 0 53%;
  z-index: -1;
  transform: skew(-24deg) translateX(16%);
  background: linear-gradient(90deg,
    #1b1b1b 14%, transparent 14% 18%, #343434 18% 32%,
    transparent 32% 36%, var(--accent) 36% 50%, transparent 50%);
}

.brand {
  display: flex;
  align-items: center;
  gap: .25em;
  font-size: 28px;
  font-weight: 950;
  line-height: 1;
  letter-spacing: -.065em;
  transform: skew(-9deg);
}

.brand img {
  width: 1.35em;
  transform: skew(9deg);
}

h1 {
  margin-top: 42px;
  padding-left: .06em;
  font: 400 clamp(50px, 6.2vw, 88px)/1.08 Anton, Impact, sans-serif;
  text-transform: uppercase;
  transform: skew(-9deg);
}

h1::after {
  content: '.';
  color: var(--accent);
}

.layout {
  display: grid;
  grid-template-columns: minmax(235px, 25%) minmax(0, 1fr);
  gap: min(7vw, 96px);
  padding: 56px 0 80px;
}

nav {
  position: sticky;
  top: 28px;
  align-self: start;
  max-height: calc(100vh - 56px);
  overflow: auto;
}

.contents p {
  margin-bottom: 18px;
  font-weight: 800;
  letter-spacing: .14em;
  text-transform: uppercase;
  font-size: 13px;
}

.contents button {
  display: flex;
  gap: 13px;
  text-align: left;
  width: 100%;
  padding: 10px 0 10px 18px;
  border-left: 2px solid var(--line);
  font-size: 15px;
  font-weight: 550;
  line-height: 1.35;
  color: var(--muted);
}

.contents span {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  margin-top: 2px;
}

.contents button:hover, .top:hover {
  color: var(--highlight);
}

.contents [aria-current] {
  border-color: var(--accent);
  color: var(--highlight);
  font-weight: 750;
}

.compact {
  display: none;
}

article {
  font-size: 17px;
  color: var(--text);
  overflow-wrap: anywhere;
}

section {
  margin-top: 40px;
  padding-top: 36px;
  border-top: 1px solid var(--line);
}

h2 {
  display: flex;
  gap: .4em;
  color: var(--ink);
  font-size: clamp(24px, 2vw, 30px);
  font-weight: 760;
  letter-spacing: -.035em;
  line-height: 1.25;
  scroll-margin-top: 36px;
  margin-bottom: 22px;
}

h2 span {
  flex: none;
  white-space: nowrap;
  color: var(--highlight);
}

:slotted(h3) {
  margin: 1.6em 0 .7em;
  color: var(--ink);
  font-size: 1.15em;
  line-height: 1.4;
  font-weight: 700;
  letter-spacing: -.02em;
}

:slotted(p) {
  margin-block: 0 1.15em;
}

:slotted(strong) {
  color: var(--ink);
  font-weight: 730;
  margin-right: .25em;
}

:slotted(.item) {
  margin: 0 0 .75em 1.8em;
  text-indent: -1.8em;
}

:slotted(.item strong) {
  display: inline-block;
  width: 1.55em;
  margin: 0;
  text-indent: 0;
}

.top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 36px;
  padding-block: 10px;
  color: var(--ink);
  font-size: 15px;
  font-weight: 700;
}

svg {
  flex: none;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

@media (max-width: 850px) {
  .layout {
    display: block;
    padding: 0 0 40px;
    width: 100%;
  }

  header {
    padding: 22px 0 29px;
  }

  .brand {
    font-size: 22px;
  }

  h1 {
    font-size: clamp(32px, 9.3vw, 58px);
    margin-top: 24px;
  }

  header::before {
    left: 72%;
    transform: skew(-24deg) translateX(25%);
  }

  nav {
    top: 0;
    z-index: 1;
    max-height: none;
    background: var(--paper);
    border-bottom: 1px solid var(--line);
  }

  .contents {
    display: none;
  }

  .compact {
    display: flex;
    align-items: center;
    width: 88%;
    margin: auto;
    height: 54px;
  }

  .compact > svg:first-child {
    color: var(--highlight);
    margin-right: -20px;
    pointer-events: none;
  }

  select {
    width: 100%;
    min-width: 0;
    appearance: none;
    padding: 12px 26px 12px 30px;
    background: transparent;
    color: var(--ink);
    text-overflow: ellipsis;
    font-weight: 650;
    font-size: 16px;
  }

  select + svg {
    pointer-events: none;
    margin-left: -20px;
  }

  .compact button {
    display: grid;
    place-items: center;
    min-width: 44px;
    height: 44px;
    margin: 0 -12px 0 18px;
  }

  article {
    width: min(88%, 680px);
    margin: auto;
    padding-top: 28px;
    font-size: 16px;
  }

  section {
    margin-top: 28px;
    padding-top: 28px;
  }

  h2 {
    margin-bottom: 17px;
    scroll-margin-top: 78px;
  }
}

@media screen and (prefers-color-scheme: dark) {
  .legal {
    --paper: #111112;
    --ink: #f8f8f8;
    --text: #d3d3d6;
    --muted: #adadb1;
    --line: #303033;
    --highlight: #ff804a;
    color-scheme: dark;
  }
}

@media print {
  nav, .top, header::before {
    display: none;
  }

  .layout, header {
    display: block;
    width: auto;
    padding: 0;
  }

  header {
    color: #111;
    background: white;
  }

  h1 {
    font-size: 36px;
    margin-block: 20px;
  }

  h2, :slotted(h3) {
    break-after: avoid;
  }
}
</style>
