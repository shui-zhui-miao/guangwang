<script setup lang="ts">
defineOptions({ name: 'IndexPage' })

const contactEmail = 'tanyunxiu19631011@icloud.com'
</script>

<template>
  <div class="landing">
    <header class="topbar">
      <a class="brand" href="/" aria-label="Fulgo home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 36 36" fill="none">
            <path d="M18 4.75c3.2 5.17 4.35 6.31 9.5 9.5-5.15 3.19-6.3 4.33-9.5 9.5-3.19-5.17-4.34-6.31-9.5-9.5 5.16-3.19 6.31-4.33 9.5-9.5Z" fill="currentColor" />
            <circle cx="27.8" cy="26.8" r="3.2" fill="currentColor" />
          </svg>
        </span>
        <span class="brand-name">Fulgo</span>
        <span class="brand-note">COSPLAY, YOUR WAY</span>
      </a>

      <nav class="main-nav" aria-label="Main navigation">
        <a href="#discover">Discover</a>
        <a href="#make">Make</a>
        <a href="#community">Community</a>
      </nav>

      <a class="topbar-link" :href="`mailto:${contactEmail}`">
        Say hello <span aria-hidden="true">↗</span>
      </a>
    </header>

    <main>
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-dot" /> A HOME FOR COSPLAY CREATORS</p>
          <h1 id="hero-title">Step into the <em>character</em> you love.</h1>
          <p class="hero-description">
            Find fresh inspiration, try a new transformation, and share the little details that make a look yours.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#discover">
              Explore Fulgo <span aria-hidden="true">↗</span>
            </a>
            <a class="button button-quiet" href="#make">
              <span class="play-mark" aria-hidden="true">→</span> See what you can make
            </a>
          </div>
          <div class="hero-note">
            <span class="note-stars" aria-hidden="true">✳ ✦ ✳</span>
            <span>A little more magic in every detail.</span>
          </div>
        </div>

        <div class="hero-art" aria-label="A cosplayer dressed as a playful witch, with a black cat">
          <div class="art-orbit orbit-one" />
          <div class="art-orbit orbit-two" />
          <div class="art-glow" />
          <div class="art-spark spark-one" aria-hidden="true">✦</div>
          <div class="art-spark spark-two" aria-hidden="true">✳</div>
          <figure class="character-card">
            <img src="/tangi-welcome/character.png" alt="A playful witch in a purple costume with a black cat" width="603" height="603">
          </figure>
          <div class="floating-card look-card">
            <span class="floating-icon" aria-hidden="true">✦</span>
            <span><small>YOUR NEXT LOOK</small><strong>Starts with an idea</strong></span>
          </div>
          <div class="floating-card people-card">
            <span class="people-avatars" aria-hidden="true"><i>F</i><i>✷</i><i>+</i></span>
            <span><small>GOOD COMPANY</small><strong>Find your people</strong></span>
          </div>
          <p class="art-caption"><span>01</span> Make believe, beautifully real.</p>
        </div>
      </section>

      <div class="ticker" aria-label="Discover, create, and connect">
        <div class="ticker-track" aria-hidden="true">
          <span>DISCOVER</span><b>✳</b><span>CREATE</span><b>✳</b><span>TRANSFORM</span><b>✳</b><span>CONNECT</span><b>✳</b><span>DISCOVER</span><b>✳</b><span>CREATE</span><b>✳</b><span>TRANSFORM</span><b>✳</b><span>CONNECT</span><b>✳</b>
        </div>
      </div>

      <section id="discover" class="discover section-wrap" aria-labelledby="discover-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</p>
            <h2 id="discover-title">A place for every part<br class="desktop-break"> of your <em>transformation.</em></h2>
          </div>
          <p class="section-intro">From the first spark of an idea to the final photo, Fulgo gives your creativity room to grow.</p>
        </div>

        <div class="feature-grid">
          <article class="feature-card feature-lilac">
            <div class="feature-top"><span class="feature-icon" aria-hidden="true">✧</span><span class="feature-number">01 / FIND</span></div>
            <div><h3>Follow the spark.</h3><p>Explore cosplay and makeup looks to find your next character, color palette, or creative idea.</p></div>
            <span class="feature-arrow" aria-hidden="true">↗</span>
          </article>
          <article class="feature-card feature-peach">
            <div class="feature-top"><span class="feature-icon" aria-hidden="true">✳</span><span class="feature-number">02 / CREATE</span></div>
            <div><h3>Make it your own.</h3><p>Share the photos and videos behind your transformation, from first brush to final reveal.</p></div>
            <span class="feature-arrow" aria-hidden="true">↗</span>
          </article>
          <article class="feature-card feature-cream">
            <div class="feature-top"><span class="feature-icon" aria-hidden="true">✦</span><span class="feature-number">03 / LEARN</span></div>
            <div><h3>Get a little guidance.</h3><p>Ask the AI makeup assistant about techniques, products, and character styling.</p></div>
            <span class="feature-arrow" aria-hidden="true">↗</span>
          </article>
          <article id="community" class="feature-card feature-rose">
            <div class="feature-top"><span class="feature-icon" aria-hidden="true">♡</span><span class="feature-number">04 / CONNECT</span></div>
            <div><h3>Find your kind of people.</h3><p>Meet creators who get the joy of a great look, a shared fandom, and a little extra glitter.</p></div>
            <span class="feature-arrow" aria-hidden="true">↗</span>
          </article>
        </div>
      </section>

      <section id="make" class="make-section">
        <div class="make-inner">
          <div class="make-copy">
            <p class="eyebrow"><span class="eyebrow-dot" /> THE ART IS IN THE DETAILS</p>
            <h2>Dream it.<br>Shape it.<br><em>Step into it.</em></h2>
            <p>There is no one way to become a character. Collect ideas, experiment with your look, and let your version take shape.</p>
            <a class="button button-dark" href="#community">Find your creative corner <span aria-hidden="true">↗</span></a>
          </div>
          <div class="make-steps" aria-label="A simple creative journey">
            <article class="step-row"><span class="step-index">01</span><div><small>THE SPARK</small><h3>Find an idea worth chasing.</h3><p>Discover characters, looks, and people who inspire you.</p></div><span class="step-symbol" aria-hidden="true">✧</span></article>
            <article class="step-row"><span class="step-index">02</span><div><small>THE MAKE</small><h3>Try things. Keep what feels like you.</h3><p>Explore makeup, styling, and all the small details.</p></div><span class="step-symbol" aria-hidden="true">✳</span></article>
            <article class="step-row"><span class="step-index">03</span><div><small>THE REVEAL</small><h3>Share the look you brought to life.</h3><p>Celebrate your work with a community that understands.</p></div><span class="step-symbol" aria-hidden="true">✦</span></article>
          </div>
        </div>
      </section>

      <section class="closing section-wrap" aria-labelledby="closing-title">
        <div class="closing-star" aria-hidden="true">✳</div>
        <p class="eyebrow">YOUR IMAGINATION LOOKS GOOD HERE</p>
        <h2 id="closing-title">Ready when you<br>are, <em>creator.</em></h2>
        <p>Questions, ideas, or just want to say hi? We’d love to hear from you.</p>
        <a class="button button-primary" :href="`mailto:${contactEmail}`">Get in touch <span aria-hidden="true">↗</span></a>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-brand" href="/">Fulgo <span>· cosplay, your way</span></a>
      <a class="footer-email" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
      <nav aria-label="Legal links"><a href="/privacy">Privacy policy</a><a href="/users">User agreement</a></nav>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  --ink: #27152e;
  --muted: #766c7a;
  --purple: #864ce0;
  --pink: #f1509c;
  color: var(--ink);
  min-height: 100vh;
  overflow: hidden;
  background: #fffdfd;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.landing * { box-sizing: border-box; }
.topbar, .section-wrap, .make-inner, .footer { width: min(100% - 64px, 1200px); margin-inline: auto; }
.topbar { min-height: 88px; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
.brand { display: flex; align-items: center; gap: 10px; color: var(--ink); text-decoration: none; white-space: nowrap; }
.brand-mark { width: 35px; height: 35px; display: grid; place-items: center; color: #fff; border-radius: 12px; background: linear-gradient(140deg, #ff5da8, #8d53e9); box-shadow: 0 7px 18px #d97bc13d; }
.brand-mark svg { width: 25px; height: 25px; }
.brand-name { font-size: 23px; font-weight: 760; letter-spacing: -1.5px; }
.brand-note { margin-left: 8px; padding-left: 17px; border-left: 1px solid #e9e1e9; color: #948a98; font-size: 9px; font-weight: 750; letter-spacing: 1.25px; }
.main-nav { display: flex; align-items: center; gap: 36px; margin-left: auto; margin-right: 24px; }
.main-nav a, .topbar-link { color: #554b59; font-size: 13px; font-weight: 620; text-decoration: none; transition: color .2s ease; }
.main-nav a:hover, .topbar-link:hover { color: var(--purple); }
.topbar-link { display: inline-flex; align-items: center; gap: 10px; padding: 11px 16px; border: 1px solid #eee6ef; border-radius: 999px; color: var(--ink); }
.topbar-link span { color: var(--purple); font-size: 16px; }
.hero { width: min(100% - 64px, 1200px); min-height: 650px; display: grid; grid-template-columns: 1fr .92fr; align-items: center; gap: 42px; margin: 0 auto; padding: 46px 0 66px; }
.hero-copy { position: relative; z-index: 2; max-width: 590px; padding-bottom: 17px; }
.eyebrow { display: flex; align-items: center; gap: 10px; margin: 0; color: #8d668f; font-size: 10px; font-weight: 760; letter-spacing: 1.65px; line-height: 1.5; }
.eyebrow-dot { flex: 0 0 auto; width: 7px; height: 7px; border-radius: 50%; background: #e75aa5; box-shadow: 0 0 0 4px #f8e2f0; }
.hero h1 { max-width: 660px; margin: 23px 0 18px; font-size: clamp(54px, 6.1vw, 79px); font-weight: 700; letter-spacing: -5.7px; line-height: .99; }
.hero h1 em, .section-heading h2 em, .make-copy h2 em, .closing h2 em { color: #a05be9; font-family: Georgia, "Times New Roman", serif; font-weight: 500; }
.hero-description { max-width: 430px; margin: 0; color: var(--muted); font-size: 16px; line-height: 1.8; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 13px 21px; margin-top: 29px; }
.button { min-height: 49px; display: inline-flex; align-items: center; justify-content: center; gap: 18px; padding: 0 19px; border-radius: 999px; font-size: 13px; font-weight: 690; text-decoration: none; transition: transform .2s ease, box-shadow .2s ease, background .2s ease; }
.button:hover { transform: translateY(-2px); }
.button-primary { color: white; background: linear-gradient(110deg, #ed55a2, #9150e1); box-shadow: 0 10px 24px #d558ad37; }
.button-primary:hover { box-shadow: 0 13px 30px #d558ad4d; }
.button-primary span { font-size: 17px; }
.button-quiet { padding-inline: 2px; color: #4e4054; }
.play-mark { width: 25px; height: 25px; display: grid; place-items: center; border: 1px solid #eaddec; border-radius: 50%; color: var(--purple); font-size: 14px; }
.hero-note { display: flex; align-items: center; gap: 11px; margin-top: 43px; color: #948897; font-size: 11px; }
.note-stars { color: #e496b7; letter-spacing: 4px; font-size: 13px; }
.hero-art { position: relative; width: min(100%, 520px); height: 520px; justify-self: end; }
.art-glow { position: absolute; inset: 9% 4% 3% 10%; border-radius: 48% 52% 46% 54% / 45% 42% 58% 55%; background: radial-gradient(ellipse at 50% 49%, #f6b3d7 0%, #eec9f2 43%, #f5e5fb 68%, #fbf3f8 100%); transform: rotate(-8deg); }
.art-orbit { position: absolute; z-index: 0; border: 1px solid #d9b8e6; border-radius: 50%; transform: rotate(-28deg); }
.orbit-one { inset: 3% 3% 2% 6%; }
.orbit-two { inset: 11% -3% 9% 12%; border-color: #f4cade; transform: rotate(24deg); }
.character-card { position: absolute; z-index: 1; inset: 15px 25px -3px 35px; display: flex; align-items: end; justify-content: center; margin: 0; overflow: hidden; }
.character-card img { display: block; width: min(100%, 430px); height: auto; filter: drop-shadow(0 15px 18px #51304b24); }
.art-spark { position: absolute; z-index: 2; color: #fff; text-shadow: 0 2px 11px #d96da9; }
.spark-one { top: 14%; left: 16%; font-size: 27px; }
.spark-two { right: 8%; top: 27%; color: #9e63d9; font-size: 25px; }
.floating-card { position: absolute; z-index: 3; display: flex; align-items: center; gap: 11px; padding: 12px 16px 12px 12px; border: 1px solid #fff; border-radius: 15px; background: #ffffffed; box-shadow: 0 14px 40px #4d2d5b16; backdrop-filter: blur(10px); }
.floating-card small, .floating-card strong { display: block; }
.floating-card small { margin-bottom: 3px; color: #9b849c; font-size: 8px; font-weight: 770; letter-spacing: 1px; }
.floating-card strong { color: #392740; font-size: 11px; font-weight: 690; }
.floating-icon { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 10px; color: #9c4fd5; background: #f1e4fb; }
.look-card { top: 17%; right: -1%; }
.people-card { bottom: 14%; left: -5%; }
.people-avatars { display: flex; padding-left: 3px; }
.people-avatars i { width: 26px; height: 26px; display: grid; place-items: center; margin-left: -3px; border: 2px solid white; border-radius: 50%; color: white; background: #d886b8; font-size: 9px; font-style: normal; font-weight: 700; }
.people-avatars i:nth-child(2) { background: #9274ce; }
.people-avatars i:nth-child(3) { background: #f0b76e; }
.art-caption { position: absolute; right: 0; bottom: 1%; margin: 0; color: #8e778f; font-size: 10px; letter-spacing: .2px; }
.art-caption span { margin-right: 8px; color: #d9559e; font-size: 9px; font-weight: 760; letter-spacing: 1px; }
.ticker { overflow: hidden; border-top: 1px solid #f0e9f0; border-bottom: 1px solid #f0e9f0; background: #fff9fc; }
.ticker-track { width: max-content; min-height: 60px; display: flex; align-items: center; gap: 29px; padding: 0 31px; color: #887788; font-size: 9px; font-weight: 760; letter-spacing: 2px; }
.ticker-track b { color: #e45ca3; font-size: 13px; }
.discover { padding-top: 106px; padding-bottom: 117px; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 35px; margin-bottom: 37px; }
.section-heading h2 { margin: 17px 0 0; font-size: clamp(38px, 4.2vw, 54px); font-weight: 680; letter-spacing: -3px; line-height: 1.08; }
.section-intro { max-width: 330px; margin: 0 0 5px; color: var(--muted); font-size: 14px; line-height: 1.8; }
.feature-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.feature-card { position: relative; min-height: 254px; display: flex; flex-direction: column; justify-content: space-between; padding: 19px 19px 23px; border: 1px solid #f1e7f0; border-radius: 19px; transition: transform .2s ease, box-shadow .2s ease; }
.feature-card:hover { transform: translateY(-4px); box-shadow: 0 17px 33px #39243c0d; }
.feature-lilac { background: #f7f0fb; }
.feature-peach { background: #fff2ed; }
.feature-cream { background: #fff9e9; }
.feature-rose { background: #fff0f6; }
.feature-top { display: flex; align-items: center; justify-content: space-between; }
.feature-icon { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid #ffffffbc; border-radius: 12px; color: #8d57ce; background: #ffffff9c; font-size: 19px; }
.feature-number { color: #907f92; font-size: 8px; font-weight: 740; letter-spacing: 1.15px; }
.feature-card h3 { margin: 0 0 9px; font-size: 17px; font-weight: 690; letter-spacing: -.45px; }
.feature-card p { max-width: 240px; margin: 0; color: #786d7b; font-size: 11px; line-height: 1.7; }
.feature-arrow { position: absolute; right: 20px; bottom: 23px; color: #aa79c7; font-size: 14px; }
.make-section { position: relative; overflow: hidden; background: #25152b; color: white; }
.make-section::before, .make-section::after { position: absolute; width: 460px; height: 460px; border-radius: 50%; content: ""; filter: blur(1px); pointer-events: none; }
.make-section::before { top: -310px; right: 3%; background: radial-gradient(circle, #9c48b652, transparent 68%); }
.make-section::after { bottom: -385px; left: -120px; background: radial-gradient(circle, #c8438952, transparent 66%); }
.make-inner { position: relative; z-index: 1; display: grid; grid-template-columns: .85fr 1.15fr; gap: 95px; padding-top: 102px; padding-bottom: 105px; }
.make-copy .eyebrow { color: #d4a3cf; }
.make-copy h2 { margin: 22px 0 19px; font-size: clamp(43px, 5vw, 64px); font-weight: 640; letter-spacing: -3.6px; line-height: 1.02; }
.make-copy h2 em { color: #e99bd4; }
.make-copy > p:not(.eyebrow) { max-width: 350px; margin: 0; color: #c1b3c4; font-size: 13px; line-height: 1.8; }
.button-dark { margin-top: 25px; color: #29192e; background: #fff; }
.button-dark span { color: #a456d5; font-size: 16px; }
.make-steps { align-self: center; }
.step-row { display: grid; grid-template-columns: 37px 1fr 28px; align-items: start; gap: 16px; padding: 22px 0 24px; border-bottom: 1px solid #ffffff1d; }
.step-row:first-child { border-top: 1px solid #ffffff1d; }
.step-index { padding-top: 2px; color: #ef8fca; font-family: Georgia, serif; font-size: 14px; }
.step-row small { display: block; margin-bottom: 8px; color: #b79abb; font-size: 8px; font-weight: 760; letter-spacing: 1.5px; }
.step-row h3 { margin: 0 0 6px; color: #fff; font-size: 15px; font-weight: 630; letter-spacing: -.2px; }
.step-row p { margin: 0; color: #b7aab9; font-size: 11px; line-height: 1.6; }
.step-symbol { justify-self: end; color: #e997cf; font-size: 17px; }
.closing { position: relative; display: flex; flex-direction: column; align-items: center; padding-top: 105px; padding-bottom: 108px; text-align: center; }
.closing-star { margin-bottom: 17px; color: #e568ae; font-size: 29px; }
.closing .eyebrow { color: #96799a; }
.closing h2 { margin: 19px 0 12px; font-size: clamp(45px, 5.1vw, 67px); font-weight: 670; letter-spacing: -4px; line-height: 1.02; }
.closing > p:not(.eyebrow) { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.7; }
.closing .button { margin-top: 22px; }
.footer { min-height: 84px; display: flex; align-items: center; justify-content: space-between; gap: 18px; border-top: 1px solid #f0e8ef; }
.footer a { color: #706474; font-size: 10px; text-decoration: none; }
.footer a:hover { color: var(--purple); }
.footer-brand { color: var(--ink) !important; font-size: 15px !important; font-weight: 750; letter-spacing: -.6px; }
.footer-brand span { margin-left: 4px; color: #9a8e9d; font-size: 9px; font-weight: 450; letter-spacing: 0; }
.footer-email { margin-left: auto; margin-right: 18px; }
.footer nav { display: flex; gap: 20px; }

@media (max-width: 980px) {
  .hero { min-height: 560px; grid-template-columns: 1fr .8fr; gap: 12px; }
  .hero h1 { font-size: clamp(53px, 7.5vw, 70px); letter-spacing: -4.7px; }
  .hero-art { height: 450px; }
  .character-card { inset: 10px 6px 0 12px; }
  .look-card { right: -4%; }
  .people-card { left: -1%; }
  .feature-grid { grid-template-columns: repeat(2, 1fr); }
  .feature-card { min-height: 225px; }
  .make-inner { gap: 45px; }
}

@media (max-width: 680px) {
  .topbar, .section-wrap, .make-inner, .footer { width: min(100% - 40px, 520px); }
  .topbar { min-height: 73px; gap: 12px; }
  .brand { gap: 8px; }
  .brand-mark { width: 31px; height: 31px; border-radius: 10px; }
  .brand-name { font-size: 21px; }
  .brand-note { display: none; }
  .main-nav { display: none; }
  .topbar-link { padding: 9px 12px; font-size: 11px; }
  .hero { width: min(100% - 40px, 520px); min-height: 0; grid-template-columns: 1fr; gap: 2px; padding: 52px 0 36px; }
  .hero-copy { padding: 0; }
  .eyebrow { font-size: 9px; letter-spacing: 1.35px; }
  .hero h1 { max-width: 470px; margin-top: 19px; margin-bottom: 14px; font-size: clamp(51px, 13vw, 70px); letter-spacing: -4px; }
  .hero-description { max-width: 420px; font-size: 14px; line-height: 1.75; }
  .hero-actions { gap: 10px 17px; margin-top: 23px; }
  .button { min-height: 45px; padding-inline: 15px; font-size: 11px; }
  .button-quiet { padding-inline: 0; }
  .hero-note { margin-top: 20px; font-size: 10px; }
  .hero-art { width: min(100%, 430px); height: min(103vw, 405px); justify-self: center; margin-top: 18px; }
  .art-glow { inset: 8% 5% 3% 8%; }
  .character-card { inset: 5px 20px -5px; }
  .character-card img { width: min(100%, 360px); }
  .look-card { top: 14%; right: -3%; }
  .people-card { bottom: 12%; left: -1%; }
  .floating-card { gap: 8px; padding: 9px 11px 9px 9px; border-radius: 13px; }
  .floating-card small { font-size: 7px; }
  .floating-card strong { font-size: 9px; }
  .floating-icon { width: 27px; height: 27px; }
  .people-avatars i { width: 23px; height: 23px; font-size: 8px; }
  .art-caption { right: 2%; bottom: -1%; font-size: 9px; }
  .ticker-track { min-height: 49px; gap: 21px; padding-inline: 20px; font-size: 8px; }
  .discover { padding-top: 72px; padding-bottom: 78px; }
  .section-heading { display: block; margin-bottom: 24px; }
  .section-heading h2 { margin-top: 15px; font-size: clamp(37px, 9.6vw, 48px); letter-spacing: -2.5px; }
  .desktop-break { display: none; }
  .section-intro { max-width: 410px; margin-top: 14px; font-size: 12px; }
  .feature-grid { gap: 10px; }
  .feature-card { min-height: 215px; padding: 14px 13px 19px; border-radius: 15px; }
  .feature-icon { width: 32px; height: 32px; border-radius: 10px; }
  .feature-number { font-size: 7px; letter-spacing: .7px; }
  .feature-card h3 { margin-bottom: 7px; font-size: 14px; line-height: 1.25; }
  .feature-card p { font-size: 10px; line-height: 1.6; }
  .feature-arrow { right: 14px; bottom: 16px; }
  .make-inner { grid-template-columns: 1fr; gap: 39px; padding-top: 72px; padding-bottom: 75px; }
  .make-copy h2 { margin-top: 17px; font-size: 52px; letter-spacing: -3px; }
  .make-copy > p:not(.eyebrow) { font-size: 12px; }
  .make-steps { width: 100%; }
  .step-row { grid-template-columns: 28px 1fr 20px; gap: 11px; padding: 18px 0 19px; }
  .step-row h3 { font-size: 13px; }
  .step-row p { font-size: 10px; }
  .closing { padding-top: 76px; padding-bottom: 80px; }
  .closing h2 { font-size: 55px; letter-spacing: -3px; }
  .closing > p:not(.eyebrow) { max-width: 300px; font-size: 12px; }
  .footer { min-height: 0; flex-wrap: wrap; justify-content: space-between; gap: 10px 15px; padding-top: 18px; padding-bottom: max(20px, env(safe-area-inset-bottom)); }
  .footer-brand { width: 100%; }
  .footer-email { margin: 0; font-size: 9px !important; }
  .footer nav { gap: 12px; }
  .footer nav a { font-size: 9px; }
}

@media (max-width: 375px) {
  .topbar, .section-wrap, .make-inner, .footer, .hero { width: calc(100% - 32px); }
  .hero h1 { font-size: 49px; letter-spacing: -3.8px; }
  .button-quiet { font-size: 10px; }
  .feature-grid { gap: 8px; }
  .feature-card { min-height: 224px; padding: 12px 10px 17px; }
  .feature-card h3 { font-size: 13px; }
  .feature-card p { font-size: 9px; }
  .feature-number { font-size: 6px; }
  .people-card { left: -4%; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
}
</style>
