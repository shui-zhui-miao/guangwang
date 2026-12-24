<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useEventListener } from '@vueuse/core'

const props = defineProps<{
  page: 'privacy' | 'users'
  summary: string
  sections: { id: string; title: string }[]
}>()

const email = 'yejinmei19681027@icloud.com'
const titles = { privacy: 'Privacy Policy', users: 'User Agreement' }
const [firstWord, secondWord] = titles[props.page].split(' ')
const article = ref<HTMLElement>()
const contentsOpen = ref(false)
const active = ref(props.sections[0].id)

const previousTitle = document.title
const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
const previousDescription = description?.content
document.title = `${titles[props.page]} — Ozune`
if (description)
  description.content = props.summary

onUnmounted(() => {
  document.title = previousTitle
  if (description && previousDescription !== undefined)
    description.content = previousDescription
})

function highlightSection() {
  const chapters = article.value?.querySelectorAll('section')
  if (!chapters?.length)
    return
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  let id = chapters[0].id
  for (const chapter of Array.from(chapters)) {
    if (!atEnd && chapter.getBoundingClientRect().top > 96)
      break
    id = chapter.id
  }
  active.value = id
}

useEventListener('scroll', highlightSection, { passive: true })
useEventListener('resize', highlightSection)
onMounted(async () => {
  await document.fonts.ready
  const target = window.location.hash.slice(1)
  if (props.sections.some(section => section.id === target))
    document.getElementById(target)?.scrollIntoView()
  highlightSection()
})
</script>

<template>
  <div id="top" class="legal">
    <header class="legal-head frame">
      <a class="brand" href="/" aria-label="Ozune home">
        <img src="/favicon.svg" width="44" height="44" alt="">Ozune
      </a>
      <nav aria-label="Legal documents">
        <a
          v-for="(title, slug) in titles" :key="slug" :href="`/${slug}`"
          :aria-current="page === slug ? 'page' : undefined"
        >{{ title }}</a>
      </nav>
      <a href="#contact" class="contact">
        Get in touch
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
      </a>
    </header>

    <div class="frame intro">
      <div class="date">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 1Q18 14 31 16 18 18 16 31 14 18 1 16 14 14 16 1Z" /></svg>
        Last updated <time datetime="2026-12-24">December 24, 2026</time>
      </div>
      <h1>
        {{ firstWord }} <em>{{ secondWord }}
          <svg viewBox="0 0 314 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 15Q150-13 312 14Q316 17 310 17Q165-2 6 20Q0 20 2 15M65 17Q173 2 263 14Q191 9 65 19Z" />
          </svg>
        </em>
      </h1>
      <p>{{ summary }}</p>
    </div>

    <div class="frame reading">
      <nav class="legal-toc" aria-label="On this page">
        <span class="legal-toc-label">On this page</span>
        <button type="button" :aria-expanded="contentsOpen" aria-controls="chapter-list" @click="contentsOpen = !contentsOpen">
          On this page
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
        </button>
        <ol id="chapter-list" :class="{ expanded: contentsOpen }">
          <li v-for="(section, i) in sections" :key="section.id">
            <a
              :href="`#${section.id}`" :aria-current="active === section.id ? 'location' : undefined"
              @click="contentsOpen = false"
            >
              <span aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>{{ section.title }}
            </a>
          </li>
        </ol>
      </nav>

      <article ref="article" :aria-label="titles[page]">
        <section v-for="(section, i) in sections" :id="section.id" :key="section.id" :aria-labelledby="`${section.id}-title`" tabindex="-1">
          <h2 :id="`${section.id}-title`">
            <span aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ section.title }}
          </h2>
          <slot :name="section.id" />
        </section>
        <a href="#top" class="back">
          Back to top
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V3M4 11l8-8 8 8" /></svg>
        </a>
      </article>
    </div>

    <footer id="contact">
      <div class="frame">
        <h2>Get in <em>touch.</em></h2>
        <a class="email" :href="`mailto:${email}`">
          {{ email }}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
        </a>
        <div class="links">
          <a class="brand" href="/" aria-label="Ozune home"><img src="/favicon.svg" width="36" height="36" alt="">Ozune</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/users">User Agreement</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
@font-face {
  font-family: 'DM Serif Display';
  font-weight: 400;
  font-style: italic;
  font-display: swap;
  src: url('/fonts/dm-serif-display-italic.woff2') format('woff2');
}

.legal {
  --blue: #244bfa;
  --paper: #faf9f4;
  --ink: #181815;
  --rule: #d9d8d1;
  background: var(--paper);
  color: var(--ink);
  font: 450 16px/1.5 'DM Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
}

.frame { width: min(87%, 1200px); margin-inline: auto; }
svg { width: 1.15em; height: 1.15em; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
.legal-head, .brand, .legal-head nav, .contact, .legal-toc button, .date, .email, .back, .links { display: flex; align-items: center; }
.legal-head { min-height: clamp(84px, 7.3vw, 110px); justify-content: space-between; letter-spacing: -.025em; font-weight: 550; }
.brand { gap: .21em; font-weight: 820; font-size: clamp(32px, 2.9vw, 46px); line-height: 1; letter-spacing: -.07em; }
.brand img { width: 1.02em; height: 1.02em; }
.legal-head nav { gap: clamp(24px, 3vw, 54px); }
.legal-head nav a { padding: 12px 0; position: relative; }
.legal-head nav a:hover, .legal-toc a:hover, .legal-toc a[aria-current] { color: var(--blue); }
.legal-head a[aria-current]::after {
  position: absolute;
  content: '';
  width: 94%;
  left: 3%;
  bottom: 2px;
  height: 8px;
  border-radius: 50%;
  border-top: 3px solid var(--blue);
  transform: rotate(-2deg);
}

.contact { gap: .85em; font-weight: 600; padding: .8em 1.35em; border: 1.4px solid; border-radius: 40px; line-height: 1.2; }
.contact:hover { color: white; background: var(--ink); border-color: var(--ink); }
:focus-visible { outline: 3px solid var(--blue); outline-offset: 4px; }
.intro { padding-block: clamp(50px, 5vw, 84px) clamp(44px, 4.6vw, 76px); border-bottom: 1px solid var(--rule); }
.date { gap: .32em; font-size: 15px; color: #565650; }
.date svg { fill: #ffda40; stroke: var(--ink); stroke-width: 1.55; width: 21px; height: 21px; margin-right: 5px; }
h1, footer h2 { font-size: clamp(64px, 7vw, 102px); line-height: 1.06; font-weight: 700; letter-spacing: -.07em; }
h1 { margin: .16em 0 .42em; }
em { position: relative; display: inline-block; font: italic 400 1.065em/.98 'DM Serif Display', Georgia, serif; color: var(--blue); letter-spacing: -.045em; }
em svg { position: absolute; top: 105%; right: 0; width: 96%; height: .16em; fill: currentColor; stroke: none; }
.intro p { max-width: 38em; text-wrap: balance; font-size: clamp(18px, 1.5vw, 22px); letter-spacing: -.021em; line-height: 1.54; color: #4b4a47; }
.reading { display: grid; grid-template-columns: 27% 1fr; gap: 8%; align-items: start; padding-block: 58px 96px; }
.legal-toc { position: sticky; top: 28px; max-height: calc(100vh - 56px); overflow: auto; }
.legal-toc-label { display: block; margin-bottom: 18px; font-size: 20px; font-weight: 700; letter-spacing: -.045em; }
.legal-toc button { display: none; }
.legal-toc li a { display: flex; gap: 14px; align-items: baseline; color: #595954; padding-block: 9px; letter-spacing: -.022em; }
.legal-toc a[aria-current] { font-weight: 700; }
.legal-toc a:focus-visible { outline-offset: -2px; }
.legal-toc a span, article h2 span { font-variant-numeric: tabular-nums; font-size: 14px; font-weight: 550; letter-spacing: 0; }
article { min-width: 0; max-width: 735px; font-size: clamp(17px, 1.32vw, 19px); line-height: 1.72; letter-spacing: -.014em; color: #41413e; overflow-wrap: anywhere; }
article section { scroll-margin-top: 32px; outline: none; }
article section + section { border-top: 1px solid var(--rule); margin-top: 42px; padding-top: 42px; }
article h2 { display: flex; gap: 14px; align-items: baseline; margin-bottom: 20px; font-size: clamp(28px, 2.6vw, 38px); color: var(--ink); font-weight: 680; line-height: 1.14; letter-spacing: -.05em; }
article h2 span { color: var(--blue); font-weight: 700; font-size: .53em; }
article :deep(p + p), article :deep(ul + p), article :deep(ul) { margin-top: 16px; }
article :deep(ul) { list-style: disc; padding-left: 1.24em; }
article :deep(li) { padding-left: .18em; margin-top: .5em; }
article :deep(li::marker) { color: var(--blue); }
article :deep(strong) { font-weight: 670; color: var(--ink); }
article :deep(a) { color: #163bd8; text-decoration: underline; text-underline-offset: .17em; }
article :deep(a:hover) { text-decoration-thickness: 2px; }
article .back { width: fit-content; gap: .55em; padding: 12px 0; font-size: 16px; font-weight: 650; margin-top: 32px; text-decoration: none; }
footer { color: white; background: var(--ink); padding: clamp(54px, 5vw, 80px) 0 40px; }
footer h2 { font-size: clamp(44px, 5.25vw, 82px); }
footer em, footer a:hover { color: #ffdf57; }
footer :focus-visible { outline-color: #ffdf57; }
.email { width: fit-content; gap: .4em; font-size: clamp(17px, 2vw, 32px); margin-top: 22px; letter-spacing: -.035em; }
.links { gap: 30px; border-top: 1px solid #ffffff40; margin-top: 62px; padding-top: 30px; font-size: 15px; }
.links .brand { margin-right: auto; font-size: 32px; }
.links img { filter: grayscale(1) invert(1) contrast(4); }

@media (max-width: 860px) {
  .frame { width: 88%; }
  .legal-head { min-height: 78px; font-size: 15px; }
  .legal-head .contact { display: none; }
  .reading { display: block; padding: 0 0 50px; }
  .legal-toc { position: static; max-height: none; overflow: visible; margin-bottom: 36px; border-bottom: 1px solid var(--rule); }
  .legal-toc-label, .legal-toc ol { display: none; }
  .legal-toc button { display: flex; width: 100%; padding-block: 17px; justify-content: space-between; font-weight: 650; }
  .legal-toc button[aria-expanded="true"] svg { transform: rotate(180deg); }
  .legal-toc ol.expanded { display: block; padding-bottom: 15px; }
  .legal-toc li a { padding-block: 10px; }
  article { max-width: none; }
  article section { scroll-margin-top: 18px; }
  article section + section { padding-top: 30px; margin-top: 30px; }
  article h2 { gap: 10px; font-size: 27px; margin-bottom: 14px; }
}

@media (max-width: 600px) {
  .legal-head nav a[aria-current] { display: none; }
  .legal-head nav a::after { content: ' ↗'; color: var(--blue); }
  .brand { font-size: 29px; }
  .intro { padding-block: 22px 28px; }
  .date { font-size: 13px; }
  h1 { font-size: 12.45vw; margin-block: .33em .52em; }
  .intro p { font-size: 17px; }
  article { font-size: 16px; line-height: 1.68; }
  .links { flex-wrap: wrap; gap: 18px; margin-top: 44px; font-size: 14px; }
  .links .brand { width: 100%; }
}
</style>
