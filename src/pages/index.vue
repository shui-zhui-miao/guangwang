<script setup lang="ts">
import { computed, ref } from 'vue'

const email = 'yejinmei19681027@icloud.com'
const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'lookbook', label: 'Lookbook' },
  { id: 'features', label: 'How it works' },
  { id: 'faq', label: 'FAQ' },
]
const topics = ['Pre-loved finds', 'Outfit inspiration', 'AI styling', 'Community', 'Personal style']

const looks = [
  {
    title: 'A pop of red',
    alt: 'Red suede sneakers with rolled blue jeans and white socks',
    note: 'Roll straight-leg jeans just above the ankle so a little white sock shows. The gap makes a pair of red suede sneakers stand out. Pick up the red again with a tiny detail, like a hair clip.',
  },
  {
    title: 'Butter yellow',
    alt: 'A butter yellow cardigan, a cotton skirt and a brown leather bag',
    note: 'Layer a soft yellow cardigan over a white cotton dress. Fasten just the middle buttons to leave some movement in the skirt, then add a worn leather bag for contrast.',
  },
  {
    title: 'Off-duty stripes',
    alt: 'A green striped rugby shirt with loose trousers and a canvas tote',
    note: 'Try a vintage rugby shirt one size up. Match the light stripe with loose cream trousers, tuck in just the front of the shirt and push the sleeves up to the elbows.',
  },
  {
    title: 'Burgundy accents',
    alt: 'A burgundy shoulder bag against a blue striped shirt and gray denim',
    note: 'Give an oversized blue shirt some shape by rolling the cuffs and tucking one side into faded jeans. A short, deep red shoulder bag sits high enough to show the line of the waist.',
  },
]

const features = [
  { title: 'Share your closet', text: 'Photograph a piece you’re ready to pass on. Tell people how it fits, what you paired it with and why you loved it.' },
  { title: 'Find your people', text: 'Browse outfits from the community, follow people whose style you like and message them about a piece that catches your eye.' },
  { title: 'Try an AI stylist', text: 'Pick a photo and an occasion. Get an outfit idea and styling notes, then save your favorites for the next time you get dressed.' },
]

const questions = [
  { title: 'What is Ozune?', text: 'Ozune is an iPhone app for sharing secondhand clothing and outfit ideas. You can post a look, chat with people about their finds and get styling ideas for your own clothes.' },
  { title: 'Can I share an outfit if I’m keeping the clothes?', text: 'Yes. Share a favorite outfit, a detail you love or a new way to wear an old piece. You can also post individual items you’re ready to pass on.' },
  { title: 'How does AI styling work?', text: 'Choose a photo and select Workplace, Vacation, Sports or Party. Each outfit costs 300 diamonds. You can check your balance before confirming and save the result to your history.' },
  { title: 'How do I ask about a piece?', text: 'Open the item in Ozune and use the chat button to message the person who posted it. It’s a good place to ask about the fit, fabric or condition.' },
]

const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement>()
const lookDialog = ref<HTMLDialogElement>()
const selectedIndex = ref(0)
const selectedLook = computed(() => looks[selectedIndex.value])

function showLook(index: number) {
  selectedIndex.value = index
  lookDialog.value?.showModal()
}

function stepLook(delta: number) {
  selectedIndex.value = (selectedIndex.value + delta + looks.length) % looks.length
}

function dismissMenu() {
  if (menuOpen.value) {
    menuOpen.value = false
    menuButton.value?.focus()
  }
}
</script>

<template>
  <div id="home" class="ozune">
    <header class="site-head wrap" @keydown.esc="dismissMenu">
      <a href="#home" class="wordmark" aria-label="Ozune home" @click="menuOpen = false">
        <img src="/favicon.svg" alt="" width="44" height="44">Ozune
      </a>
      <button
        ref="menuButton" class="menu-toggle" type="button" aria-controls="navigation"
        :aria-expanded="menuOpen" :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="menuOpen = !menuOpen"
      >
        <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="menuOpen ? 'M5 5l14 14M19 5 5 19' : 'M2 8h20M2 16h20'" />
        </svg>
      </button>
      <nav id="navigation" aria-label="Main" :class="{ expanded: menuOpen }">
        <a v-for="link in navigation" :key="link.id" :href="`#${link.id}`" @click="menuOpen = false">
          {{ link.label }}
        </a>
      </nav>
      <a class="contact-link" href="#contact" @click="menuOpen = false">
        Get in touch
        <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 19 19 5M6 5h13v13" />
        </svg>
      </a>
    </header>

    <section class="wrap hero" aria-labelledby="headline">
      <div class="hero-copy">
        <h1 id="headline">
          Secondhand.<br>
          <em>First choice.
            <svg viewBox="0 0 355 26" preserveAspectRatio="none" aria-hidden="true">
              <path fill="currentColor" d="M2 17Q127-5 264 4Q330 9 354 18Q355 20 351 20Q202 1 54 18L18 22Q-4 27 2 17Z" />
              <path fill="currentColor" d="M69 20Q177 4 282 14Q285 16 281 16Q168 12 71 23Z" />
            </svg>
          </em>
        </h1>
        <p>Discover pre-loved pieces, share your outfits, and try AI styling with Ozune for iPhone.</p>
        <div class="hero-actions">
          <a class="primary-link" href="#lookbook">
            Explore looks
            <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v18M4 13l8 8 8-8" />
            </svg>
          </a>
          <a class="text-link" href="#features">How it works</a>
        </div>
      </div>

      <div class="collage">
        <div class="portrait print">
          <img
            src="../assets/ozune-leather.webp" width="1122" height="1402" fetchpriority="high"
            alt="A vintage brown leather jacket styled with a white tee and light blue jeans"
          >
        </div>
        <svg class="doodle sparks" viewBox="0 0 100 84" aria-hidden="true">
          <path d="M44 22C43 42 39 49 12 52C37 52 43 56 45 80C48 56 53 51 76 48C52 48 48 42 44 22ZM75 3Q73 19 60 22Q74 22 76 37Q77 21 91 19Q77 18 75 3Z" />
        </svg>
        <div class="print snapshot">
          <span class="look-photo look-0" role="img" :aria-label="looks[0].alt" />
          <span class="caption">
            On repeat
            <svg class="doodle" viewBox="0 0 44 40" aria-hidden="true">
              <path d="M22 37C-10 18 3 -5 16 8Q20 12 21 19C28 -6 49 2 37 19Q30 28 22 37Z" />
            </svg>
          </span>
        </div>
        <svg class="smile" viewBox="0 0 120 120" aria-hidden="true">
          <path
            fill="#ffda40" stroke="white" stroke-width="3"
            d="M45 11Q60-6 75 11Q97 5 99 28Q121 35 111 55Q126 73 105 85Q105 108 82 105Q70 125 53 111Q33 121 25 100Q2 99 8 77Q-7 60 9 46Q3 24 26 22Q30 4 45 11Z"
          />
          <g fill="#181816">
            <ellipse cx="45" cy="48" rx="5" ry="11" />
            <ellipse cx="73" cy="48" rx="5" ry="11" />
          </g>
          <path fill="none" stroke="#181816" stroke-width="4.5" stroke-linecap="round" d="M30 68C45 100 78 96 90 64M25 71L35 65M84 62L95 67" />
        </svg>
        <svg class="doodle flourish" viewBox="0 0 122 114" aria-hidden="true">
          <path d="M116 7C123 75 49 99 49 66C49 36 114 63 61 95Q43 105 6 94M24 80 5 94 22 110" />
        </svg>
      </div>
    </section>

    <div class="ribbon" aria-hidden="true">
      <div class="ribbon-track">
        <span v-for="topic in topics" :key="topic">
          <svg viewBox="0 0 40 40">
            <path d="M20 0Q22 18 40 20Q22 22 20 40Q18 22 0 20Q18 18 20 0" />
          </svg>
          {{ topic }}
        </span>
        <svg viewBox="0 0 40 40">
          <path d="M20 0Q22 18 40 20Q22 22 20 40Q18 22 0 20Q18 18 20 0" />
        </svg>
      </div>
    </div>

    <section id="lookbook" class="wrap chapter" aria-labelledby="looks-title">
      <div class="chapter-head">
        <h2 id="looks-title">
          The <em>lookbook</em>
        </h2>
        <p>Pick a look for styling notes.</p>
      </div>
      <div class="look-grid">
        <button v-for="(look, i) in looks" :key="look.title" type="button" aria-haspopup="dialog" @click="showLook(i)">
          <span class="look-crop"><span class="look-photo" :class="[`look-${i}`]" /></span>
          <span class="look-title">
            {{ look.title }}
            <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h16M12 4v16" />
            </svg>
          </span>
        </button>
      </div>
    </section>

    <section id="features" class="features" aria-labelledby="features-title">
      <div class="chapter wrap">
        <h2 id="features-title">
          Inside <em>Ozune</em>
        </h2>
        <div class="feature-grid">
          <article v-for="(feature, i) in features" :key="feature.title">
            <svg class="line-icon" viewBox="0 0 48 48" aria-hidden="true">
              <path v-if="i === 0" d="M18 13a6 6 0 1 1 8 6q-2 1-2 4L5 34a3 3 0 0 0 2 6h34a3 3 0 0 0 2-6L24 23" />
              <path v-else-if="i === 1" d="M22 5C11 5 4 11 4 20q0 7 6 11L7 40l12-5C42 38 47 5 22 5ZM39 20q10 7 1 16l2 7-10-4h-6M14 20h.5m6.5 0h.5m6.5 0h.5" />
              <path v-else d="M19 6Q18 22 3 25q15 2 16 18 3-16 17-18Q21 22 19 6ZM37 3q0 8-7 9 7 1 7 9 1-8 8-9-7-1-8-9Z" />
            </svg>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="faq" class="chapter wrap faq" aria-labelledby="faq-title">
      <h2 id="faq-title">
        FAQs
      </h2>
      <div>
        <details v-for="question in questions" :key="question.title">
          <summary>{{ question.title }}</summary>
          <p>{{ question.text }}</p>
        </details>
      </div>
    </section>

    <footer id="contact">
      <div class="wrap">
        <h2>Get in <em>touch.</em></h2>
        <a class="email-link" :href="`mailto:${email}`">
          {{ email }}
          <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
        </a>
        <div class="foot-links">
          <a class="wordmark" href="#home" aria-label="Ozune, back to top"><img src="/favicon.svg" alt="" width="36" height="36">Ozune</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/users">User Agreement</a>
        </div>
      </div>
    </footer>

    <dialog
      ref="lookDialog" aria-labelledby="look-name" @click.self="lookDialog?.close()"
      @keydown.left.prevent="stepLook(-1)" @keydown.right.prevent="stepLook(1)"
    >
      <div class="look-details">
        <button class="circle-button close-look" type="button" aria-label="Close styling notes" @click="lookDialog?.close()">
          <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
        </button>
        <span class="look-photo" :class="[`look-${selectedIndex}`]" role="img" :aria-label="selectedLook.alt" />
        <div class="look-notes">
          <div aria-live="polite">
            <h3 id="look-name">
              {{ selectedLook.title }}
            </h3>
            <p>{{ selectedLook.note }}</p>
          </div>
          <div class="look-controls">
            <span>0{{ selectedIndex + 1 }} / 0{{ looks.length }}</span>
            <button class="circle-button" type="button" aria-label="Previous look" @click="stepLook(-1)">
              <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m8 8-8-8 8-8" /></svg>
            </button>
            <button class="circle-button" type="button" aria-label="Next look" @click="stepLook(1)">
              <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-8 8 8-8-8-8" /></svg>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped src="../styles/home.css"></style>
