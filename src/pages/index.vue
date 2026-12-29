<script setup lang="ts">
import { ref } from 'vue'
import Lookbook from '../components/Lookbook.vue'

const email = 'dengyaohong2008717@icloud.com'
const contact = ref<HTMLDialogElement>()
const copyStatus = ref('')

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copyStatus.value = 'Email copied'
  }
  catch {
    copyStatus.value = 'Select the address above to copy it manually.'
  }
}
</script>

<template>
  <div id="home" class="homepage">
    <div class="wrap">
      <header>
        <a href="#home" class="wordmark">
          <img src="/luket.jpg" width="48" height="48" alt="">
          Luket
        </a>
        <nav aria-label="Main">
          <a href="#home" aria-current="page">Home</a>
          <a href="#features">Features</a>
          <button class="contact pill" type="button" aria-haspopup="dialog" @click="contact?.showModal()">
            Contact us
            <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>
          </button>
        </nav>
      </header>

      <div class="hero">
        <div class="intro">
          <h1>
            <span>Wear it<svg class="rays" viewBox="0 0 68 65" aria-hidden="true">
              <path d="M6 31Q8 13 12 4M24 38Q37 20 49 13M32 55Q48 49 63 51" />
            </svg></span><br>
            your <em>way.<svg class="swash" viewBox="0 0 250 32" aria-hidden="true">
              <path d="M3 19C39 5 150 -7 239 7Q248 9 247 14C246 18 240 16 232 15C160 7 77 14 11 27Q1 29 3 19Z" />
              <path d="M60 27C102 17 184 14 211 19Q218 21 215 24Q142 21 67 31Z" />
            </svg></em>
          </h1>
          <p>Find outfits you love, share your own, and ask Luket’s AI stylist what to wear next.</p>
          <a href="#features" class="pill explore">
            Explore features
            <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v19M4 13l8 8 8-8" /></svg>
          </a>
        </div>
        <Lookbook />
      </div>

      <section id="features" aria-label="Luket features">
        <article>
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <path fill="var(--orange)" stroke="none" d="M7 38 25 25 43 37Z" />
            <path d="M19 15a6.5 6.5 0 1 1 9 6c-2.4 1-2.4 2.7-2.4 5M25.6 26 5 37c-3 1.7-2.1 5.4 1.2 5.4h39.6c3.3 0 4.2-3.7 1.2-5.4L25.6 26Z" />
            <path d="M39 17l5-4m-4 10 7-1" stroke="var(--orange)" />
          </svg>
          <h2>Outfit inspiration</h2>
          <p>See how others style their favorite pieces, from streetwear to everyday basics.</p>
        </article>
        <article>
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <path d="M21 10Q19 28 4 29Q19 30 21 47Q23 30 38 29Q23 28 21 10Z" />
            <path fill="var(--orange)" stroke="var(--orange)" d="M38 4Q37 13 30 14Q37 15 38 23Q39 15 47 14Q39 13 38 4Z" />
            <path d="M42 35v9m-4.5-4.5h9" />
          </svg>
          <h2>AI stylist</h2>
          <p>Get outfit ideas based on your plans, the season, and your personal style.</p>
        </article>
        <article>
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <rect x="6" y="9" width="40" height="34" rx="8" />
            <path d="M7 18h38m-31 0 6-9m5 9 6-9m5 9 5-8" />
            <path d="M22 25v11l10-5.5Z" fill="var(--orange)" stroke="var(--orange)" />
          </svg>
          <h2>Style videos</h2>
          <p>Watch a look come together in short clips and share your own styling tips.</p>
        </article>
      </section>

      <footer>
        <span>© {{ new Date().getFullYear() }} Luket</span>
        <a :href="`mailto:${email}`">{{ email }}</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/users">User Agreement</a>
      </footer>
    </div>

    <dialog ref="contact" aria-labelledby="contact-heading" @close="copyStatus = ''" @click.self="contact?.close()">
      <div class="contact-panel">
        <button class="dismiss" type="button" aria-label="Close" @click="contact?.close()">
          <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5" /></svg>
        </button>
        <h2 id="contact-heading">
          Contact Luket
        </h2>
        <a :href="`mailto:${email}`">{{ email }}</a>
        <button class="pill" type="button" @click="copyEmail">
          Copy email
        </button>
        <p role="status">
          {{ copyStatus }}
        </p>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.homepage {
  --ink: #151412;
  --orange: #ff8426;
  --line: #deddd7;
  --paper: #faf9f5;
  min-height: 100vh;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

.wrap {
  display: flex;
  flex-direction: column;
  min-height: min(100vh, 1360px);
  width: min(87%, 1280px);
  margin: auto;
}

header, nav, .wordmark, .pill, footer {
  display: flex;
  align-items: center;
}

header {
  justify-content: space-between;
  padding: 26px 0;
}

.wordmark {
  gap: 11px;
  font-size: 35px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -.052em;
}

.wordmark img {
  width: 47px;
  border-radius: 25%;
}

nav {
  gap: clamp(26px, 3.4vw, 54px);
  font-weight: 500;
  letter-spacing: -.005em;
}

nav a { position: relative; }

nav a[aria-current]::after {
  content: '';
  position: absolute;
  background: var(--orange);
  left: 0;
  right: 0;
  bottom: -5px;
  height: 3px;
  border-radius: 50%;
  transform: rotate(-3deg);
}

.pill {
  width: fit-content;
  gap: 14px;
  border-radius: 99px;
  padding: 15px 26px;
  background: var(--ink);
  color: white;
  font-weight: 500;
  letter-spacing: -.01em;
  transition: background .2s, color .2s;
}

.contact {
  padding: 11px 21px;
  background: transparent;
  color: inherit;
  border: 1.4px solid currentColor;
}

.arrow {
  width: 1.15em;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

.hero {
  flex: 1;
  display: grid;
  grid-template-columns: 46% 51%;
  gap: 3%;
  align-items: center;
  padding: clamp(52px, 5.8vw, 96px) 0 clamp(46px, 4.4vw, 76px);
}

.intro { padding-bottom: 6%; }

h1 {
  font-size: min(8.8vw, 130px);
  font-weight: 700;
  letter-spacing: -.05em;
  line-height: .94;
  margin-left: -.04em;
  word-spacing: .01em;
}

h1 span, h1 em {
  display: inline-block;
  position: relative;
}

h1 em {
  font: italic 1.1em/.86 'Times New Roman', Times, serif;
  letter-spacing: -.052em;
}

.rays, .swash {
  position: absolute;
  color: var(--orange);
}

.rays {
  width: .52em;
  left: 104%;
  top: -.08em;
  stroke: currentColor;
  stroke-width: 7;
  stroke-linecap: round;
  fill: none;
}

.swash {
  width: 101%;
  top: 116%;
  left: 2%;
  fill: currentColor;
  transform: rotate(-3deg);
}

.intro p {
  margin: clamp(42px, 4.7vw, 72px) 0 clamp(26px, 2.5vw, 38px);
  max-width: 22em;
  text-wrap: balance;
  font-size: clamp(17px, 1.42vw, 22px);
  line-height: 1.53;
  letter-spacing: -.005em;
  color: #55544f;
}

.explore {
  gap: 21px;
  padding: 17px 28px;
  font-size: 17px;
}

#features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: clamp(40px, 4.1vw, 65px) 0;
  border-block: 1px solid var(--line);
}

#features:target { border-top-color: var(--orange); }

article { padding-inline: 13%; }
article:first-child { padding-left: 0; }
article:last-child { padding-right: 0; }
article + article { border-left: 1px solid var(--line); }

article svg {
  width: 46px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  margin: 0 0 16px -2px;
}

h2 {
  font-size: clamp(23px, 1.95vw, 30px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -.03em;
}

article p {
  margin-top: 11px;
  max-width: 34ch;
  text-wrap: pretty;
  color: #595854;
  font-size: clamp(16px, 1.13vw, 18px);
  line-height: 1.55;
}

footer {
  gap: 28px;
  font-size: 14px;
  padding: 32px 0;
  color: #53514b;
}

footer span { margin-right: auto; }

dialog {
  width: min(430px, 92%);
  max-width: none;
  margin: auto;
  border-radius: 22px;
  background: var(--paper);
  color: inherit;
  padding: 0;
}

dialog::backdrop { background: #14121077; }

.contact-panel {
  padding: 46px 20px 16px;
  text-align: center;
}

.dismiss {
  position: absolute;
  right: 6px;
  top: 6px;
  padding: 13px;
}

.contact-panel a {
  display: block;
  margin: 18px 0 26px;
  text-decoration: underline;
  text-underline-offset: 4px;
  overflow-wrap: anywhere;
  -webkit-user-select: all;
  user-select: all;
}

.contact-panel .pill { margin: auto; }
.contact-panel p { margin-top: 10px; min-height: 1.5em; font-size: 14px; }

@media (hover: hover) {
  .pill:hover { background: var(--orange); color: var(--ink); }
  .contact:hover { background: var(--ink); color: white; border-color: var(--ink); }
  nav a:not([aria-current]):hover, footer a:hover { text-decoration: underline; text-underline-offset: 5px; }
}

@media (max-width: 980px) {
  .wrap { width: 90%; }
  article { padding-inline: 8%; }
  .intro p { max-width: 95%; }
  .hero { padding: 44px 0; }
  .intro { padding-bottom: 0; }
}

@media (max-width: 760px) {
  .wrap { max-width: 520px; min-height: auto; }
  header { padding: 20px 0; }
  .wordmark { gap: 8px; font-size: 27px; }
  .wordmark img { width: 38px; }
  nav a { display: none; }
  .contact { gap: 9px; padding: 10px 17px; font-size: 14px; }
  .hero { grid-template-columns: 100%; gap: 48px; padding: 36px 0 40px; }
  .intro { text-align: center; }
  h1 { font-size: min(17vw, 92px); }
  .intro p { margin: 35px auto 22px; max-width: 22em; }
  .explore { margin: auto; padding: 14px 23px; font-size: 16px; }
  #features { grid-template-columns: 100%; gap: 32px; }
  article { display: grid; grid-template-columns: 40px auto; padding: 0; column-gap: 18px; }
  article + article { border: 0; }
  article svg { width: 40px; grid-row: span 2; }
  article p { margin-top: 7px; max-width: none; }
  footer { flex-wrap: wrap; gap: 16px 20px; justify-content: center; }
  footer span { order: 1; width: 100%; text-align: center; }
  footer a:first-of-type { order: -1; width: 100%; text-align: center; overflow-wrap: anywhere; }
}

@media (prefers-reduced-motion: no-preference) {
  :global(html:has(.homepage)) { scroll-behavior: smooth; }
}
</style>
