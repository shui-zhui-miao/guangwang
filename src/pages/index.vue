<script setup lang="ts">
import { useClipboard } from '@vueuse/core'
import { ref } from 'vue'

const email = 'arabellam@pinnaclemanagement.lol'
const contact = ref<HTMLDialogElement>()
const { copy, copied, isSupported } = useClipboard()
const copyFailed = ref(false)

async function copyEmail() {
  try {
    await copy(email)
    copyFailed.value = false
  }
  catch {
    copyFailed.value = true
  }
}

const questions = [
  {
    question: 'Can I use Comhe if I’m new to fitness?',
    answer: 'Yes. Tell Comhe AI what you’d like to work on, what equipment you have and how much time you can set aside. Ask for a beginner plan or explore workouts shared by other members.',
  },
  {
    question: 'What can I ask the AI coach?',
    answer: 'Try asking for a workout that fits your day. For example, “I have 20 minutes, a pair of dumbbells and a small apartment. Can you plan a quiet strength session?” You can ask follow-up questions to adjust the plan.',
  },
  {
    question: 'How do I share a workout?',
    answer: 'Use the + button in the app to add a photo or video. Write a caption about your session and post it to the community feed.',
  },
  {
    question: 'How do I connect with other members?',
    answer: 'Open a profile from the feed to follow someone. You can leave a comment on a workout, celebrate a milestone with a like or start a conversation in Messages.',
  },
]
</script>

<template>
  <div id="home" class="home-page">
    <section class="hero" aria-labelledby="headline">
      <img class="sprint" src="/comhe/sprint.webp" alt="" fetchpriority="high">
      <header class="wrap masthead">
        <a class="brand" href="#home" aria-label="Comhe home">
          <img src="/comhe/mark.svg" alt="" width="48" height="36">
          Comhe
        </a>
        <nav aria-label="Main">
          <a href="#home" aria-current="page">Home</a>
          <a href="#features">Features</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button class="contact-link" type="button" @click="contact?.showModal()">
          Contact us
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
        </button>
      </header>

      <div class="wrap intro">
        <p class="kicker">
          Fitness community &amp; AI coach
        </p>
        <h1 id="headline">
          Stronger <span>Together.</span>
        </h1>
        <p class="description">
          Get personalized AI coaching, share your workouts, and connect with people who keep you moving.
        </p>
        <a class="action" href="#features">
          Explore features
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18m-8-8 8 8 8-8" /></svg>
        </a>
      </div>
    </section>

    <section id="features" class="wrap benefits" aria-label="Comhe features">
      <article>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="m18 4-2.5 9a5 5 0 0 1-3.5 3.5L3 19l9 2.5a5 5 0 0 1 3.5 3.5l2.5 9 2.5-9a5 5 0 0 1 3.5-3.5l9-2.5-9-2.5a5 5 0 0 1-3.5-3.5L18 4Z" />
          <path d="M32 3v8m-4-4h8m-5 20v8m-4-4h8" />
        </svg>
        <div>
          <h2>AI Coaching</h2>
          <p>Get a workout plan that fits your goals and schedule.</p>
        </div>
      </article>
      <article>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <g transform="rotate(-45 20 20)">
            <rect x="5" y="10" width="6" height="20" rx="2" />
            <rect x="29" y="10" width="6" height="20" rx="2" />
            <path d="M1 20h4m30 0h4M11 17h18m-18 6h18" />
          </g>
        </svg>
        <div>
          <h2>Workout Feed</h2>
          <p>Discover routines and post your own workout videos.</p>
        </div>
      </article>
      <article>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="15" cy="13" r="7" />
          <path d="M2 34v-2a8 8 0 0 1 8-8h10a8 8 0 0 1 8 8v2m0-28a7.2 7.2 0 0 1 0 14m3 4.5a8 8 0 0 1 6 7.5v2" />
        </svg>
        <div>
          <h2>Community</h2>
          <p>Follow other members, swap tips and celebrate progress.</p>
        </div>
      </article>
    </section>

    <section id="faq" class="wrap questions" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title">
          FAQ<span>.</span>
        </h2>
        <button class="help" type="button" @click="contact?.showModal()">
          Ask us a question
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
        </button>
      </div>
      <div>
        <details v-for="item in questions" :key="item.question">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </section>

    <footer class="wrap">
      <a class="brand" href="#home" aria-label="Back to top">
        <img src="/comhe/mark.svg" alt="" width="48" height="36">
        Comhe
      </a>
      <a :href="`mailto:${email}`">{{ email }}</a>
      <nav aria-label="Legal">
        <a href="/privacy">Privacy Policy</a>
        <a href="/users">User Agreement</a>
      </nav>
    </footer>

    <dialog ref="contact" class="contact" aria-labelledby="contact-title" @click.self="contact?.close()" @close="copyFailed = false">
      <div class="contact-body">
        <button class="close" type="button" aria-label="Close" @click="contact?.close()">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg>
        </button>
        <p class="kicker">
          Comhe support
        </p>
        <h2 id="contact-title">
          Get in touch<span>.</span>
        </h2>
        <a class="address" :href="`mailto:${email}`">{{ email }}</a>
        <div class="contact-actions">
          <a class="action" :href="`mailto:${email}`">Send email</a>
          <button v-if="isSupported" type="button" aria-live="polite" @click="copyEmail">
            {{ copied ? 'Copied!' : 'Copy address' }}
          </button>
        </div>
        <p v-if="copyFailed" role="alert">
          Select the address above to copy it manually.
        </p>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
@font-face {
  font-family: Anton;
  src: url('/comhe/anton.woff2') format('woff2');
  font-display: swap;
}

:global(html:has(dialog[open].contact)) {
  overflow: hidden;
}

.home-page {
  --accent: #ff601c;
  --line: #ffffff24;
  --muted: #b0b0b4;
  color-scheme: dark;
  background: #090909;
  color: #fff;
  font: 400 16px/1.5 'DM Sans', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.wrap {
  width: min(86%, 1440px);
  margin-inline: auto;
}

svg {
  width: 1.15em;
  height: 1.15em;
  flex: none;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

:focus-visible {
  outline: 2px solid white;
  outline-offset: 5px;
}

a, button, summary {
  transition: color .18s, background-color .18s, border-color .18s;
}

.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  min-height: clamp(610px, 83svh, 62vw);
  background: #050505;
}

.sprint, .hero::after {
  position: absolute;
  z-index: -1;
  inset: auto 0 0;
  width: 100%;
  height: calc(100% - 4vw);
}

.sprint {
  object-fit: cover;
  object-position: 86% 13%;
}

.hero::after {
  content: '';
  background:
    linear-gradient(#050505, transparent 12%, transparent 75%, #090909),
    linear-gradient(90deg, #050505 3%, #050505eb 24%, #050505ab 40%, transparent 62%);
}

.brand, nav, .contact-link, .action, .kicker, .help, footer, .contact-actions {
  display: flex;
  align-items: center;
}

.masthead {
  display: grid;
  align-items: center;
  grid-template-columns: 1fr auto 1fr;
  min-height: clamp(86px, 7.1vw, 122px);
}

.brand {
  gap: .26em;
  width: fit-content;
  font-size: clamp(28px, 2.35vw, 40px);
  letter-spacing: -.065em;
  font-weight: 950;
  line-height: 1;
  transform: skew(-9deg);
}

.brand img {
  width: 1.33em;
  transform: skew(9deg);
}

nav {
  gap: clamp(28px, 3.4vw, 64px);
}

.masthead nav {
  color: #cdcdcf;
  font-size: 15px;
  font-weight: 600;
}

.masthead nav a {
  position: relative;
  padding-block: 10px;
}

[aria-current] {
  color: #fff;
}

[aria-current]::after {
  content: '';
  position: absolute;
  inset: auto 18% 0;
  height: 2px;
  background: var(--accent);
}

.contact-link, .action {
  width: fit-content;
  border-radius: 50px;
  font-weight: 700;
  justify-content: center;
}

.contact-link {
  justify-self: end;
  gap: 14px;
  border: 1px solid #ffffff70;
  padding: 11px 22px;
  font-size: 15px;
  background: #05050540;
}

.contact-link:hover {
  background: white;
  color: #080808;
}

.intro {
  margin-block: auto;
  padding: 32px 0 48px;
}

.kicker {
  gap: 14px;
  font-size: clamp(12px, .93vw, 16px);
  font-weight: 750;
  letter-spacing: .16em;
  line-height: 1.35;
  text-transform: uppercase;
}

.kicker::before {
  content: '';
  width: 6px;
  height: 1.15em;
  margin: 0 22px 0 3px;
  transform: skew(-23deg);
  background: var(--accent);
  box-shadow: 10px 0 var(--accent), 20px 0 var(--accent);
}

h1, .questions h2, dialog h2 {
  width: fit-content;
  padding-left: .08em;
  font: 400 clamp(68px, 8.65vw, 148px)/1.01 Anton, Impact, sans-serif;
  transform: skewX(-9deg);
  text-transform: uppercase;
}

h1 {
  margin: .2em 0 .23em;
}

h1 span {
  display: block;
}

h1 span, h2 span, .help, footer a:not(.brand):hover, .masthead nav a:hover,
summary:hover, .contact-actions button:hover, .address:hover, .close:hover {
  color: var(--accent);
}

.description {
  color: #d6d6d8;
  max-width: 25em;
  text-wrap: pretty;
  font-size: clamp(17px, 1.38vw, 23px);
  line-height: 1.55;
}

.action {
  gap: 26px;
  padding: 17px 28px;
  background: var(--accent);
  color: #080808;
}

.intro .action {
  margin-top: clamp(26px, 2.4vw, 44px);
  font-size: clamp(16px, 1.15vw, 19px);
}

.action:hover {
  background: #ff8049;
}

.action svg {
  stroke-width: 2.3;
}

.benefits {
  scroll-margin-top: 28svh;
}

.benefits, .questions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding-block: clamp(26px, calc(8.5svh - 43px), 56px);
  border-block: 1px solid var(--line);
}

article {
  display: flex;
  gap: clamp(14px, 1.4vw, 24px);
  padding-inline: min(2.8vw, 50px);
}

article:first-child {
  padding-left: 0;
}

article:last-child {
  padding-right: 0;
}

article + article {
  border-left: 1px solid var(--line);
}

article svg {
  color: var(--accent);
  width: clamp(32px, 2.9vw, 52px);
  height: auto;
  align-self: flex-start;
  margin-top: 3px;
  stroke-width: 2.4;
}

article h2 {
  font-size: clamp(20px, 1.56vw, 26px);
  letter-spacing: -.035em;
  line-height: 1.25;
  font-weight: 750;
}

article p, details p {
  color: var(--muted);
  margin-top: 8px;
  line-height: 1.55;
  font-size: clamp(15px, 1.1vw, 18px);
  text-wrap: pretty;
}

article p {
  max-width: 29ch;
}

.questions {
  grid-template-columns: 1fr 2fr;
  padding-block: clamp(64px, 7vw, 130px);
  border-top: 0;
}

.questions h2 {
  font-size: clamp(58px, 6vw, 104px);
}

.help {
  margin-top: 24px;
  gap: 10px;
  font-weight: 600;
}

.help:hover {
  color: white;
}

details + details {
  border-top: 1px solid var(--line);
}

summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  cursor: pointer;
  list-style: none;
  padding: 24px 0;
  font-weight: 600;
  font-size: clamp(18px, 1.46vw, 24px);
  letter-spacing: -.025em;
}

summary::-webkit-details-marker {
  display: none;
}

summary::after {
  content: '';
  width: 18px;
  height: 18px;
  flex: none;
  background: linear-gradient(currentColor 0 0) center / 100% 2px no-repeat,
              linear-gradient(currentColor 0 0) center / 2px 100% no-repeat;
}

[open] summary::after {
  background-size: 100% 2px, 0;
  color: var(--accent);
}

details p {
  margin: -8px 34px 26px 0;
  max-width: 65ch;
}

footer {
  padding-block: 38px;
  gap: 32px;
  color: var(--muted);
  font-size: 14px;
  flex-wrap: wrap;
}

footer .brand {
  font-size: 25px;
  color: #fff;
}

footer nav {
  margin-left: auto;
  gap: 26px;
}

dialog {
  margin: auto;
  width: min(92%, 465px);
  padding: 0;
  background: #141414;
  color: #fff;
  border-radius: 22px;
  border: 1px solid var(--line);
}

dialog::backdrop {
  background: #000b;
  backdrop-filter: blur(7px);
}

.contact-body {
  padding: 44px 8% 36px;
}

.close {
  position: absolute;
  top: 9px;
  right: 9px;
  padding: 11px;
}

dialog h2 {
  font-size: clamp(38px, 10vw, 56px);
  margin: 24px 0;
}

.address {
  user-select: all;
  overflow-wrap: anywhere;
  color: #eee;
  font-size: clamp(14px, 4vw, 18px);
}

.contact-actions {
  margin-top: 28px;
  flex-wrap: wrap;
  gap: 22px;
  font-weight: 600;
  font-size: 15px;
}

.contact-actions a {
  padding: 13px 22px;
}

@media (max-width: 960px) {
  .wrap {
    width: 89%;
  }

  .description {
    max-width: 44vw;
  }

  .hero::after {
    background:
      linear-gradient(#050505, transparent 17%, transparent 75%, #090909),
      linear-gradient(90deg, #050505 3%, #050505df 22%, #0505058c 43%, transparent 69%);
  }

  article {
    flex-direction: column;
  }

  footer {
    gap: 20px;
  }

  footer nav {
    gap: 16px;
  }
}

@media (max-width: 700px) {
  .hero {
    min-height: auto;
    --photo-height: min(86vw, 440px);
  }

  .masthead {
    min-height: 72px;
    grid-template-columns: 1fr auto;
  }

  .masthead nav {
    display: none;
  }

  .contact-link {
    padding: 9px 15px;
    font-size: 14px;
    gap: 8px;
  }

  .sprint, .hero::after {
    inset: 60px 0 auto;
    height: var(--photo-height);
  }

  .sprint {
    object-position: 95% 30%;
  }

  .hero::after {
    background: linear-gradient(#050505, transparent 18%, transparent 51%, #050505 100%);
  }

  .intro {
    padding: calc(var(--photo-height) * .76) 0 44px;
  }

  .kicker {
    font-size: clamp(10px, 2.8vw, 13px);
    letter-spacing: .12em;
    gap: 10px;
  }

  .kicker::before {
    width: 5px;
    margin-right: 17px;
    box-shadow: 8px 0 var(--accent), 16px 0 var(--accent);
  }

  h1 {
    font-size: min(19.6vw, 103px);
    margin: .25em 0 .3em;
  }

  .description {
    max-width: 29em;
    font-size: 16px;
  }

  .intro .action {
    padding: 14px 23px;
    margin-top: 22px;
  }

  .benefits {
    scroll-margin-top: 16px;
  }

  .benefits, .questions {
    grid-template-columns: 1fr;
    padding-block: 12px;
  }

  article {
    flex-direction: row;
    padding: 24px 0;
    gap: 20px;
  }

  article + article {
    border-left: 0;
    border-top: 1px solid var(--line);
  }

  article p {
    max-width: 38ch;
    margin-top: 6px;
  }

  .questions {
    padding-block: 40px 22px;
  }

  .questions > div:first-child {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .help {
    margin: 0;
    font-size: 14px;
  }

  summary {
    padding-block: 20px;
  }

  footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding-block: 30px;
    overflow-wrap: anywhere;
  }

  footer nav {
    margin: 0;
    gap: 24px;
  }
}

@media (max-width: 700px) and (max-height: 680px) {
  .hero {
    --photo-height: min(69vw, 390px);
  }

  .description {
    font-size: 15px;
  }

  .intro .action {
    margin-top: 16px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  :global(html:has(.home-page)) {
    scroll-behavior: smooth;
  }
}
</style>
