<script setup lang="ts">
defineOptions({ name: 'IndexPage' })

onMounted(() => {
  document.title = 'NovaGo — Bring the story back'
})

const contactEmail = 'wa68294618@icloud.com'
</script>

<template>
  <div class="landing-page">
    <header class="site-header">
      <RouterLink class="brand-lockup" to="/" aria-label="NovaGo home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M8 24V8l16 16V8" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M16 16l5-5" stroke="#D889FF" stroke-width="3" stroke-linecap="round" />
          </svg>
        </span>
        <span class="brand-name">NovaGo</span>
      </RouterLink>

      <nav class="main-nav" aria-label="Main navigation">
        <a href="#discover">Discover</a>
        <a href="#plan">Plan</a>
        <RouterLink to="/users">
          User agreement
        </RouterLink>
      </nav>

      <a class="header-action" :href="`mailto:${contactEmail}`">
        Say hello <span aria-hidden="true">↗</span>
      </a>
    </header>

    <main>
      <section class="hero-section" aria-labelledby="hero-title">
        <div class="hero-copy">
          <div class="eyebrow">
            <span class="eyebrow-dot" /> A little more wonder, every mile
          </div>
          <h1 id="hero-title">
            Go somewhere.<br><span>Bring the story back.</span>
          </h1>
          <p class="hero-description">
            NovaGo brings your travel notes, favorite finds and next-trip ideas together — with a little help from AI along the way.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#discover">Explore NovaGo <span aria-hidden="true">↗</span></a>
            <a class="button button-quiet" :href="`mailto:${contactEmail}`">Get in touch</a>
          </div>
          <div class="hero-note">
            <span class="note-sparkle">✳</span> Keep the moments. Find your next way out.
          </div>
        </div>

        <div class="hero-art" aria-label="A preview of the NovaGo travel feed">
          <div class="orbit orbit-one" />
          <div class="orbit orbit-two" />
          <div class="floating-note floating-note--route">
            <span class="mini-icon mini-icon--route" aria-hidden="true">↗</span>
            <span><strong>Weekend, found.</strong><small>3 stops · one good story</small></span>
          </div>
          <div class="phone-frame">
            <div class="phone-island" />
            <div class="phone-topline">
              <span>9:41</span><span>•••  ▰</span>
            </div>
            <div class="phone-heading">
              <span>Explore</span><span class="phone-avatar">n</span>
            </div>
            <div class="phone-search">
              <span>⌕</span> Where to next?
            </div>
            <div class="phone-trip-image">
              <svg viewBox="0 0 260 220" role="img" aria-label="Illustrated mountain landscape">
                <defs>
                  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#E6B8FF" />
                    <stop offset="1" stop-color="#8268C2" />
                  </linearGradient>
                  <linearGradient id="valley" x1="0" y1="0" x2="1" y2="1">
                    <stop stop-color="#304B63" />
                    <stop offset="1" stop-color="#121A28" />
                  </linearGradient>
                </defs>
                <rect width="260" height="220" rx="18" fill="url(#sky)" />
                <circle cx="195" cy="48" r="21" fill="#FFD9B7" opacity=".94" />
                <path d="M0 147 72 64l53 71 40-49 95 96v38H0z" fill="#645683" />
                <path d="m0 166 66-54 46 50 49-68 99 78v48H0z" fill="url(#valley)" />
                <path d="m51 87 21-23 20 27-18-9-8 11zM145 101l20-15 14 19-15-6-8 9z" fill="#F8F3FF" opacity=".85" />
                <path d="M0 185c46-30 68-10 100-28 33-18 57-12 83 2 28 15 48 5 77-12v63H0z" fill="#303754" />
                <path d="M13 186c46-22 63-7 99-19 32-11 64-6 83 3 24 11 38 2 52-5" fill="none" stroke="#C69BFF" stroke-width="3" stroke-linecap="round" />
              </svg>
              <span class="image-tag">A route worth keeping</span>
            </div>
            <div class="phone-trip-copy">
              <div class="trip-copy-top">
                <span>THE OUTSIDE EDIT</span><span>♡ 248</span>
              </div>
              <strong>Somewhere above the noise</strong>
              <p>Quiet trails, warm light, and a long way home.</p>
            </div>
            <div class="phone-bottom">
              <span>⌂</span><span>⌕</span><span class="phone-add">+</span><span>♡</span><span>◉</span>
            </div>
          </div>
          <div class="floating-note floating-note--ai">
            <span class="ai-mark" aria-hidden="true">✳</span>
            <span><small>NOVAGO AI</small><strong>Make room for a detour.</strong></span>
          </div>
          <div class="art-caption">
            <span>01 / YOUR NEXT CHAPTER</span><span>Tap into the journey <b>↗</b></span>
          </div>
        </div>
      </section>

      <section id="discover" class="story-section section-grid">
        <div class="section-intro">
          <p class="section-kicker">
            A TRAVEL FEED WITH FEELING
          </p>
          <h2>Not just where you went.<br><span>What it felt like.</span></h2>
          <p>Post the small discoveries, save the places you want to remember, and pick up ideas from people who have actually been there.</p>
        </div>
        <div class="story-collage" aria-label="Travel story cards">
          <article class="story-tile story-tile--sunset">
            <div class="tile-art tile-art--sunset">
              <span class="tile-sun" /><span class="tile-horizon" />
            </div>
            <div class="tile-copy">
              <span class="tile-label">A SLOW EVENING · LISBON</span><strong>The long way by the water.</strong><span class="tile-author"><span class="author-avatar avatar-one">m</span> by Maya · 8 min read</span>
            </div>
          </article>
          <article class="story-tile story-tile--small">
            <div class="tile-art tile-art--coast">
              <span class="coast-wave coast-wave-one" /><span class="coast-wave coast-wave-two" />
            </div>
            <div class="tile-copy">
              <span class="tile-label">SAVED FOR LATER</span><strong>Little corners of the coast</strong><span class="tile-author"><span class="author-avatar avatar-two">j</span> 12 places</span>
            </div>
          </article>
          <div class="collage-stamp">
            <span>GO</span><small>WITH<br>FEELING</small>
          </div>
        </div>
      </section>

      <section id="plan" class="plan-section">
        <div class="plan-art" aria-hidden="true">
          <div class="map-grid" />
          <svg class="route-line" viewBox="0 0 500 300" fill="none">
            <path d="M42 236c52-92 93 12 142-62 39-59 68-24 96-75 27-47 67-54 94-20 31 40 60-1 83-43" stroke="#D59AFF" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 13" />
            <circle cx="42" cy="236" r="9" fill="#FCF7FF" stroke="#D59AFF" stroke-width="4" />
            <circle cx="457" cy="36" r="12" fill="#D59AFF" stroke="#FCF7FF" stroke-width="4" />
          </svg>
          <div class="map-pin map-pin--one">
            <span>01</span> Coffee, then the coast
          </div>
          <div class="map-pin map-pin--two">
            <span>✦</span> Your AI travel buddy
          </div>
          <div class="map-coordinate">
            35° 41' 22.2&quot; N<br>139° 41' 30.1&quot; E
          </div>
        </div>
        <div class="plan-copy">
          <p class="section-kicker">
            A GOOD PLACE TO START
          </p>
          <h2>One idea can<br>open up <span>a whole trip.</span></h2>
          <p>Tell NovaGo AI what you are in the mood for. Explore thoughtful suggestions, then shape the journey around your own pace.</p>
          <a class="text-link" :href="`mailto:${contactEmail}`">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section class="closing-section">
        <div class="closing-glow" />
        <p class="section-kicker">
          YOUR NEXT STORY IS OUT THERE
        </p>
        <h2>Go a little further.<br><span>Remember a little more.</span></h2>
        <a class="button button-primary" :href="`mailto:${contactEmail}`">Say hello to NovaGo <span aria-hidden="true">↗</span></a>
      </section>
    </main>

    <footer class="site-footer">
      <RouterLink class="brand-lockup footer-brand" to="/">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M8 24V8l16 16V8" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" /><path d="M16 16l5-5" stroke="#D889FF" stroke-width="3" stroke-linecap="round" /></svg></span>
        <span class="brand-name">NovaGo</span>
      </RouterLink>
      <p>Keep the moments that move you.</p>
      <nav class="footer-links" aria-label="Legal and contact">
        <RouterLink to="/privacy">
          Privacy policy
        </RouterLink>
        <RouterLink to="/users">
          User agreement
        </RouterLink>
        <a :href="`mailto:${contactEmail}`">Contact</a>
      </nav>
      <span class="copyright">© {{ new Date().getFullYear() }} NovaGo</span>
    </footer>
  </div>
</template>
