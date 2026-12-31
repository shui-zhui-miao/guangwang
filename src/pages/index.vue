<script setup lang="ts">
import DiaryPreview from '../components/DiaryPreview.vue'

const preview = ref<InstanceType<typeof DiaryPreview>>()
const email = 'fengmingxi1969123@icloud.com'

const features = [
  { icon: 'camera', title: 'Capture your day', text: 'Snap a photo or record a short video on the go.' },
  { icon: 'journal', title: 'Make it yours', text: 'Write down the little details a photo can’t capture.' },
  { icon: 'plane', title: 'Share a story', text: 'Share a favorite moment and chat with friends.' },
]

const questions = [
  { title: 'What is Vilog?', answer: 'Vilog is a photo and video diary for iPhone. Keep the story behind a picture, from a quick coffee with a friend to a whole weekend away.' },
  { title: 'Can I include more than one photo?', answer: 'Yes. Take a few photos in Vilog, select the ones you want to keep together, then add a note for the day.' },
  { title: 'Does this demo save my entry?', answer: 'The demo uses sample photos and keeps your notes on this page only. Nothing is posted to Vilog. Refresh the page to start over.' },
  { title: 'How can I get help?', answer: 'Send us a note about what happened and which iPhone and iOS version you’re using.', contact: true },
]
</script>

<template>
  <div id="home" class="landing">
    <div class="paper">
      <header class="wrap masthead">
        <a class="wordmark" href="#home" aria-label="Vilog home">
          <img src="/favicon.svg" width="43" height="43" alt="">
          Vilog
        </a>
        <nav aria-label="Main">
          <a href="#home" aria-current="page">Home</a>
          <a href="#features">Features</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a class="contact" aria-label="Contact us" :href="`mailto:${email}`">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" />
            <path d="m4 7 6 5a3 3 0 0 0 4 0l6-5" />
          </svg>
          <span>Contact us</span>
        </a>
      </header>

      <section class="wrap hero" aria-labelledby="headline">
        <div class="intro">
          <h1 id="headline">
            Keep the little
            <span>moments.<svg viewBox="0 0 408 27" aria-hidden="true">
              <path d="M3 23C69 1 271-7 395 12q16 3 8 6C269 6 125 10 4 27Q-2 27 3 23Z" />
            </svg></span>
          </h1>
          <p>Turn your photos, short videos, and a few words into a diary you’ll love looking back on.</p>
          <div class="actions">
            <button class="try" type="button" aria-haspopup="dialog" @click="preview?.open()">
              Try the diary
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3.5 12h17m-7-7 7 7-7 7" />
              </svg>
            </button>
            <a href="#features">
              Explore features
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v17m-6-6 6 6 6-6" />
              </svg>
            </a>
          </div>
        </div>
        <DiaryPreview ref="preview" />
      </section>
    </div>

    <section id="features" class="wrap benefits" aria-label="Features">
      <article v-for="feature in features" :key="feature.icon">
        <img :src="`/illustrations/${feature.icon}.svg`" width="76" height="76" alt="">
        <div>
          <h2>{{ feature.title }}</h2>
          <p>{{ feature.text }}</p>
        </div>
      </article>
    </section>

    <section id="faq" class="wrap questions" aria-labelledby="faq-heading">
      <h2 id="faq-heading">
        Frequently asked<br> questions<span>.</span>
      </h2>
      <div>
        <details v-for="question in questions" :key="question.title">
          <summary>{{ question.title }}</summary>
          <p>
            {{ question.answer }}
            <a v-if="question.contact" :href="`mailto:${email}`">{{ email }}</a>
          </p>
        </details>
      </div>
    </section>
    <footer class="wrap">
      <a class="wordmark" href="#home" aria-label="Back to top">
        <img src="/favicon.svg" width="32" height="32" alt="">
        Vilog
      </a>
      <a :href="`mailto:${email}`">{{ email }}</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/users">User Agreement</a>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  --accent: #fa6338;
  --ink: #24221f;
  --secondary: #655f5a;
  color: var(--ink);
  font: 500 16px/1.5 'DM Sans', sans-serif;
  background: #fff;
  -webkit-font-smoothing: antialiased;
}

.wrap {
  width: min(84%, 1220px);
  margin-inline: auto;
}

.paper {
  overflow: clip;
  background: radial-gradient(ellipse 56% 82% at 80% 68%, #ffdab8 0%, #ffead7 42%, transparent 84%), #fffaf3;
}

.masthead, .wordmark, nav, .contact, .actions, .actions > *, footer {
  display: flex;
  align-items: center;
}

.masthead {
  justify-content: space-between;
  padding-block: 32px;
  font-weight: 650;
}

.wordmark {
  gap: .26em;
  font-size: 36px;
  letter-spacing: -.065em;
  font-weight: 850;
  line-height: 1.2;
  color: var(--ink);
}

nav {
  gap: clamp(30px, 4vw, 64px);
}

nav a {
  position: relative;
  padding-block: 8px;
}

nav [aria-current]::after {
  content: '';
  position: absolute;
  inset: auto -3px 0;
  height: 8px;
  border-top: 3px solid var(--accent);
  border-radius: 50%;
  transform: rotate(-4deg);
}

.contact, .actions > * {
  gap: 9px;
  border-radius: 100px;
}

.contact {
  padding: 12px 21px;
  border: 1.5px solid var(--ink);
  font-size: 15px;
}

.contact svg, .actions svg {
  width: 1.22em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hero {
  display: grid;
  grid-template-columns: 46% 54%;
  align-items: center;
  padding-block: clamp(20px, 2vw, 34px) clamp(46px, 4.7vw, 74px);
}

.intro {
  position: relative;
  z-index: 1;
  padding-bottom: 2%;
}

h1 {
  font-size: min(6vw, 88px);
  line-height: 1.08;
  letter-spacing: -.055em;
  font-weight: 780;
}

h1 span {
  display: block;
  position: relative;
  width: fit-content;
  margin: -.12em 0 .35em -.04em;
  font: 700 1.69em/1.03 Caveat, cursive;
  letter-spacing: -.028em;
  color: var(--accent);
  transform: rotate(-4deg);
}

h1 svg {
  position: absolute;
  top: 93%;
  left: 5%;
  width: 93%;
  fill: currentColor;
}

.intro p {
  max-width: 23em;
  font-size: clamp(17px, 1.48vw, 21px);
  line-height: 1.6;
  letter-spacing: -.018em;
  color: var(--secondary);
}

.actions {
  margin-top: clamp(26px, 2.5vw, 40px);
  gap: clamp(22px, 2.5vw, 40px);
  font-size: clamp(15px, 1.23vw, 18px);
  font-weight: 700;
  letter-spacing: -.02em;
}

.try {
  background: var(--ink);
  color: white;
  padding: 1em 1.6em;
  gap: 1em;
}

.actions a {
  padding-block: 12px;
}

.actions a svg { width: 1.06em; }

.benefits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding-block: clamp(44px, 4.6vw, 74px);
}

.benefits article {
  display: flex;
  align-items: flex-start;
  gap: clamp(14px, 1.35vw, 24px);
}

.benefits article + article {
  border-left: 1px solid #ece6de;
  padding-left: min(2.8vw, 42px);
}

.benefits article:not(:last-child) {
  padding-right: min(2vw, 36px);
}

.benefits img {
  width: min(5.6vw, 82px);
  margin-top: -6px;
}

.benefits h2 {
  font-size: clamp(20px, 1.56vw, 24px);
  line-height: 1.24;
  letter-spacing: -.04em;
  font-weight: 750;
}

.benefits p {
  text-wrap: balance;
  margin-top: 9px;
  font-size: clamp(15px, 1.14vw, 17px);
  color: var(--secondary);
  line-height: 1.6;
}

.questions, footer {
  border-top: 1px solid #ece6de;
}

.questions {
  display: grid;
  grid-template-columns: 42% 1fr;
  padding-block: clamp(56px, 6vw, 90px);
}

.questions h2 {
  font-size: clamp(34px, 3.3vw, 52px);
  line-height: 1.1;
  letter-spacing: -.055em;
  font-weight: 760;
}

.questions span { color: var(--accent); }
details { border-bottom: 1px solid #ece6de; }
details:first-child { margin-top: -20px; }
details p { color: var(--secondary); padding-bottom: 22px; }
details a { text-decoration: underline; overflow-wrap: anywhere; }
summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  padding-block: 20px;
  font-size: clamp(18px, 1.4vw, 21px);
  font-weight: 650;
  letter-spacing: -.025em;
  cursor: pointer;
}

summary::-webkit-details-marker { display: none; }
summary::after { content: '+'; font: 400 26px/1 'DM Sans', sans-serif; }
details[open] summary::after { content: '−'; }

footer {
  padding-block: 38px;
  gap: 30px;
  color: var(--secondary);
  font-size: 15px;
}
footer .wordmark { margin-right: auto; font-size: 26px; }
a, button { transition: color .18s, background .18s, transform .18s; }

@media (hover: hover) {
  a:hover, summary:hover { color: #c74421; }
  .contact:hover { background: var(--ink); color: white; }
  .try:hover { background: #403832; transform: translateY(-2px); }
}

@media (max-width: 1080px) {
  .wrap { width: 88%; }
  .hero { padding-top: 16px; padding-bottom: 56px; }
  h1 { font-size: 6.3vw; }
  .masthead { padding-block: 24px; }
  .intro p { max-width: 93%; }
  .benefits article { flex-direction: column; }
  .benefits img { width: 68px; }
}

@media (max-width: 890px) {
  .actions { gap: 14px; }
  .try { padding: 14px 16px; gap: 8px; }
  .actions > * { font-size: 14px; }
  .intro p { font-size: 16px; }
  footer { flex-wrap: wrap; font-size: 14px; gap: 20px; }
}

@media (max-width: 740px) {
  .wrap { width: min(89%, 510px); }
  .paper { background: radial-gradient(ellipse 90% 42% at 60% 82%, #ffddbf, transparent), #fffaf3; }
  .masthead { padding-block: 20px; }
  .wordmark { font-size: 26px; }
  .wordmark img { width: 32px; }
  nav { gap: 16px; font-size: 14px; }
  nav [aria-current], .contact svg { display: none; }
  .contact { padding: 8px 12px; font-size: 14px; }
  .hero { grid-template-columns: 1fr; gap: 28px; padding-block: 28px 36px; }
  .intro { text-align: center; padding: 0; }
  h1 { font-size: min(13.4vw, 72px); }
  h1 span { margin-inline: auto; }
  .intro p { margin-inline: auto; max-width: 23em; text-wrap: balance; }
  .actions { justify-content: center; margin-top: 22px; gap: 24px; }
  .actions > * { font-size: 15px; }
  .try { padding: 14px 22px; }
  .benefits { grid-template-columns: 1fr; gap: 32px; }
  .benefits article { flex-direction: row; gap: 18px; }
  .benefits article + article { border: 0; padding: 0; }
  .benefits article:not(:last-child) { padding: 0; }
  .benefits p { margin-top: 6px; }
  .questions { grid-template-columns: 1fr; gap: 42px; padding-block: 44px; }
  .questions br { display: none; }
  footer { justify-content: center; }
  footer .wordmark { justify-content: center; margin: 0; width: 100%; }
  footer a:nth-child(2) { width: 100%; text-align: center; }
}

@media (max-width: 389px) {
  nav { gap: 12px; }
  .contact { padding-inline: 10px; }
  .actions { gap: 16px; }
  .actions > * { font-size: 14px; }
  .try { padding-inline: 16px; }
}

@media (max-width: 356px) {
  .contact svg { display: block; }
  .contact { padding: 10px; }
  .contact span, .actions a svg { display: none; }
  .actions { gap: 14px; }
  .try { gap: 6px; padding-inline: 12px; }
}

@media (prefers-reduced-motion: no-preference) {
  :global(html:has(.landing)) { scroll-behavior: smooth; }
}
</style>
