<script setup lang="ts">
const props = defineProps<{
  title: string
  illustration: 'privacy' | 'agreement'
}>()

const article = ref<HTMLElement>()
const contents = ref<HTMLElement>()
const toggle = ref<HTMLButtonElement>()
const list = ref<HTMLOListElement>()
const sections = shallowRef<HTMLElement[]>([])
const active = ref('')
const expanded = ref(false)
const previousTitle = document.title

function updateSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  let current = ''
  for (const heading of sections.value) {
    if (!atEnd && heading.getBoundingClientRect().top > 100)
      break
    current = heading.id
  }
  active.value = current
}

async function toggleContents() {
  expanded.value = !expanded.value
  if (expanded.value) {
    await nextTick()
    list.value?.scrollIntoView?.({ block: 'nearest' })
  }
}

function closeContents() {
  expanded.value = false
  toggle.value?.focus({ preventScroll: true })
}

function printDocument() {
  window.print()
}

onMounted(async () => {
  document.title = `${props.title} · Vilog`
  sections.value = Array.from(article.value?.querySelectorAll<HTMLElement>('h2[id]') ?? [])
  await nextTick()
  // The router loads these documents asynchronously, after the initial anchor lookup.
  const target = sections.value.find(heading => `#${heading.id}` === location.hash)
  target?.scrollIntoView?.()
  updateSection()
})

onUnmounted(() => {
  document.title = previousTitle
})
useEventListener(window, 'scroll', updateSection, { passive: true })
useEventListener(window, 'resize', updateSection)
onClickOutside(contents, () => {
  expanded.value = false
})
</script>

<template>
  <div id="top" class="legal">
    <header>
      <div class="frame banner">
        <div class="brand">
          <img src="/favicon.svg" width="40" height="40" alt="">
          Vilog
        </div>
        <button class="print" type="button" @click="printDocument">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 8V3h12v5M6 17H3V9a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8h-3M6 14h12v7H6zM17 11h1" />
          </svg>
          Print
        </button>
        <h1>
          {{ title }}
          <svg viewBox="0 0 220 14" aria-hidden="true">
            <path fill="currentColor" stroke="none" d="M2 11C45 1 152-6 216 8q7 3 1 4Q122 1 3 14q-5-1-1-3Z" />
          </svg>
        </h1>
        <img class="drawing" :src="`/illustrations/${illustration}.svg`" width="220" height="168" alt="">
      </div>
    </header>

    <div class="frame reading">
      <nav ref="contents" aria-label="On this page" @keydown.esc="closeContents">
        <div class="contents-heading">
          <span>On this page</span>
          <button
            ref="toggle" type="button" :aria-expanded="expanded" aria-controls="chapter-list"
            @click="toggleContents"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h.5M4 12h.5M4 18h.5M9 6h11M9 12h11M9 18h11" />
            </svg>
            Contents
            <svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        </div>
        <ol id="chapter-list" ref="list" :class="{ expanded }">
          <li v-for="(section, i) in sections" :key="section.id">
            <a
              :href="`#${section.id}`" :aria-current="active === section.id ? 'location' : undefined"
              @click="expanded = false"
            >
              <span>{{ String(i + 1).padStart(2, '0') }}</span>
              {{ section.dataset.label }}
            </a>
          </li>
        </ol>
      </nav>

      <article ref="article">
        <slot />
        <footer>
          <a href="#top">
            Back to top
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V3m-7 7 7-7 7 7" /></svg>
          </a>
        </footer>
      </article>
    </div>
  </div>
</template>

<style scoped>
.legal {
  --ink: #24221f;
  --accent: #fa6338;
  --line: #ece6df;
  background: #fff;
  color: var(--ink);
  font: 400 17px/1.78 'DM Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
}

.frame { width: min(84%, 1120px); margin-inline: auto; }
header { background: radial-gradient(ellipse 52% 135% at 78% 90%, #ffe0c5, transparent), #fffaf3; }
.brand, button, footer a { display: flex; align-items: center; }
.banner {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  padding-block: 32px 66px;
}

.brand { gap: 9px; font-size: 34px; font-weight: 850; line-height: 1.2; letter-spacing: -.065em; }
.print {
  gap: 9px;
  padding: 8px 20px;
  border-radius: 99px;
  border: 1.5px solid currentColor;
  font-size: 15px;
  font-weight: 650;
}

svg {
  width: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

h1 {
  grid-column: 1 / -1;
  justify-self: start;
  margin: 52px 0 0;
  position: relative;
  font-size: clamp(50px, 5.15vw, 74px);
  letter-spacing: -.059em;
  font-weight: 780;
  line-height: 1.07;
}

h1 svg { position: absolute; width: 52%; top: 101%; right: 0; color: var(--accent); }
.drawing { position: absolute; width: min(21%, 218px); right: 12%; bottom: 32px; }

.reading {
  display: grid;
  grid-template-columns: minmax(250px, 26%) minmax(0, 1fr);
  gap: 8%;
  padding-block: 58px;
}

nav {
  position: sticky;
  top: 30px;
  align-self: start;
  font-size: 15px;
  line-height: 1.45;
}

.contents-heading { font-weight: 750; font-size: 20px; letter-spacing: -.035em; }
.contents-heading button { display: none; }

ol {
  margin-top: 18px;
  max-height: calc(100vh - 104px);
  overflow-y: auto;
  overscroll-behavior: contain;
  border-left: 1px solid var(--line);
}

li a {
  display: flex;
  align-items: baseline;
  gap: 13px;
  padding: 9px 8px 9px 18px;
  border-left: 3px solid transparent;
  color: #615c57;
  font-weight: 550;
  letter-spacing: -.01em;
}

li span { font-size: 13px; font-variant-numeric: tabular-nums; color: #82776e; }
li a[aria-current] { background: #fff4ea; border-left-color: var(--accent); font-weight: 700; }
li a[aria-current], li a[aria-current] span { color: #ac3d13; }
article { color: #4d4945; overflow-wrap: anywhere; }
article :deep(p + p) { margin-top: 1.1em; }
article :deep(strong) { color: var(--ink); font-weight: 720; margin-right: .14em; }

article :deep(h2) {
  margin: 44px 0 22px;
  padding-top: 36px;
  scroll-margin-top: 16px;
  border-top: 1px solid var(--line);
  font-size: clamp(25px, 2.1vw, 32px);
  line-height: 1.25;
  letter-spacing: -.035em;
  font-weight: 740;
  color: var(--ink);
}
article :deep(h2 span) { color: #d94c21; margin-right: .08em; }
article :deep(h3) { margin: 1.5em 0 .5em; color: var(--ink); font-size: 1.17em; font-weight: 700; }
footer { margin-top: 48px; border-top: 1px solid var(--line); padding-top: 24px; }
footer a { width: fit-content; gap: 8px; font-size: 16px; font-weight: 700; color: var(--ink); }

@media (hover: hover) {
  a:hover { color: #ac3d13; }
  .print:hover { background: var(--ink); border-color: var(--ink); color: white; }
}

@media (max-width: 1060px) {
  .frame { width: 89%; }
  .reading { gap: 5%; }
  .drawing { right: 9%; }
}

@media (max-width: 860px) {
  .legal { font-size: 16px; line-height: 1.7; }
  .frame { width: min(89%, 680px); }
  .banner { padding-block: 23px 45px; }
  .brand { font-size: 28px; }
  .brand img { width: 34px; }
  h1 { margin-top: 38px; font-size: clamp(27px, 7.9vw, 50px); }
  .drawing { right: 0; bottom: 18px; width: min(26%, 135px); }
  .print { display: none; }
  .reading { display: block; padding-block: 0 38px; }
  nav { top: 0; background: #fff; margin-bottom: 26px; z-index: 1; }
  .contents-heading { border-bottom: 1px solid var(--line); }
  .contents-heading span { display: none; }
  .contents-heading button {
    display: flex;
    width: 100%;
    padding: 16px 0;
    font-size: 16px;
    font-weight: 700;
    gap: 10px;
  }
  .chevron { margin-left: auto; }
  [aria-expanded="true"] .chevron { transform: rotate(180deg); }
  ol {
    display: none;
    position: absolute;
    width: 100%;
    margin: 0;
    background: white;
    box-shadow: 0 16px 26px #4e301112;
    border: 1px solid var(--line);
    border-top: 0;
    border-radius: 0 0 14px 14px;
    max-height: calc(100vh - 86px);
    max-height: calc(100dvh - 86px);
  }
  .expanded { display: block; }
  li a { padding-block: 12px; }
  article :deep(h2) { margin: 32px 0 18px; padding-top: 26px; scroll-margin-top: 68px; }
}
@media print {
  nav, .print, .drawing, footer { display: none; }
  .frame { width: 100%; }
  .banner, .reading { display: block; padding-block: 0; }
  h1 { font-size: 30pt; margin: 16pt 0 24pt; }
  h1 svg { display: none; }
  .legal { font-size: 11pt; line-height: 1.45; }
  article :deep(h2), article :deep(h3) { break-after: avoid; }
  article :deep(h2) { margin-top: 18pt; padding-top: 12pt; font-size: 17pt; }
}
</style>
