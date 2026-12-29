<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

type VantaEffect = { destroy: () => void }
type VantaWindow = Window & {
  VANTA?: { CLOUDS: (options: Record<string, unknown>) => VantaEffect }
  THREE?: unknown
}

const platform = ref('windows')
let clouds: VantaEffect | undefined

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`Could not load ${src}`))
    document.head.appendChild(script)
  })
}

onMounted(async () => {
  const browser = window as VantaWindow
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js')
    await loadScript('https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.clouds.min.js')
    if (browser.VANTA?.CLOUDS) {
      clouds = browser.VANTA.CLOUDS({
        el: '#cloudscape',
        THREE: browser.THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        backgroundColor: 0x101725,
        skyColor: 0x34485f,
        cloudColor: 0x9eafc1,
        cloudShadowColor: 0x172339,
        sunColor: 0xf5c89d,
        sunGlareColor: 0xd5e0eb,
        sunlightColor: 0xf6dfc6,
        speed: 0.3,
        scale: 2,
        scaleMobile: 3,
      })
    }
  } catch {
    // Keep the dark gradient background if the external Vanta scripts are unavailable.
  }
})

onBeforeUnmount(() => clouds?.destroy())
</script>

<template>
  <main id="cloudscape" class="landing">
    <div class="shade" aria-hidden="true"></div>

    <header class="topbar">
      <a class="wordmark" href="#home" aria-label="QazaqScript — басты бет">
        <img src="/images/qazaqscript-snow-leopard.png" alt="" />
        <span>QazaqScript</span>
      </a>

      <nav class="navigation" aria-label="Негізгі навигация">
        <a href="#about">Тіл туралы</a>
        <a href="#libraries">Кітапханалар</a>
        <a href="#download">Жүктеп алу</a>
      </nav>

      <div class="socials">
        <a class="icon-link" href="https://github.com/qazaqscript" target="_blank" rel="noreferrer" aria-label="GitHub-тағы жоба">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.51-1.3-1.24-1.64-1.24-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08V22c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
        </a>
        <a class="support-link" href="https://github.com/sponsors/qazaqscript" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8.25-4.78-8.25-11.1A4.65 4.65 0 0 1 12 7.3a4.65 4.65 0 0 1 8.25 2.6C20.25 16.22 12 21 12 21Z"/></svg>
          <span>Қолдау көрсету</span>
        </a>
      </div>
    </header>

    <section id="home" class="hero">
      <div class="hero-content">
        <div class="logo-frame">
          <img class="hero-logo" src="/images/qazaqscript-snow-leopard.png" alt="QazaqScript жобасының қар барысы бейнеленген логотипі" />
        </div>
        <p class="eyebrow"><span></span> Жаңа бағдарламалау тілі</p>
        <h1>QazaqScript</h1>
        <p class="subtitle">Қазақша ойла. Кодпен жаса.</p>
        <p class="description">Қазақ тілінің нақышын заманауи бағдарламалаумен ұштастыратын жаңа тіл.</p>

        <div id="download" class="actions">
          <label class="platform-picker">
            <span class="sr-only">Платформаны таңдаңыз</span>
            <select v-model="platform" aria-label="Платформаны таңдау">
              <option value="windows">Windows</option>
              <option value="linux">Linux</option>
              <option value="macos">macOS</option>
            </select>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
          </label>
          <button class="button button-primary" type="button" disabled>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v10m0 0 4-4m-4 4L6 8M3 14v3h14v-3"/></svg>
            Жүктеп алу
            <span class="soon">Жақында</span>
          </button>
          <a class="button button-secondary is-disabled" href="#about" aria-disabled="true" @click.prevent>
            Құжаттаманы оқу <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p class="availability">Тіл әзірленіп жатыр · Алғашқы нұсқа жақында</p>
      </div>
      <a class="scroll-cue" href="#about"><span></span> Төмен қарай</a>
    </section>

    <section id="about" class="info-strip">
      <div class="info-item"><span class="info-number">01</span><span>Қазақша кілтсөздер</span></div>
      <div class="info-item"><span class="info-number">02</span><span>Статикалық типтеу</span></div>
      <div id="libraries" class="info-item"><span class="info-number">03</span><span>Rust негізіндегі VM</span></div>
      <span class="info-status"><i></i> Белсенді әзірленуде</span>
    </section>
  </main>
</template>

<style>
@font-face {
  font-family: 'Nauryz Red Keds';
  src: url('/fonts/nauryz-red-keds.ttf') format('truetype');
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}

:root {
  color-scheme: dark;
  font-family: 'Segoe UI', Arial, sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  scroll-behavior: smooth;
}

* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; background: #101725; color: #f7f8fa; }
a { color: inherit; text-decoration: none; }
.landing { position: relative; min-height: 100svh; overflow: hidden; background: radial-gradient(ellipse at 51% 43%, #2b3a50 0%, #192438 42%, #101725 100%); }
.shade { position: absolute; inset: 0; z-index: 0; pointer-events: none; background: linear-gradient(180deg, rgb(12 19 31 / 48%), rgb(12 19 31 / 13%) 42%, rgb(12 19 31 / 53%)); }
.topbar { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; width: min(1280px, calc(100% - 96px)); height: 88px; margin: auto; border-bottom: 1px solid rgb(255 255 255 / 14%); }
.wordmark { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 720; letter-spacing: -.04em; }
.wordmark img { width: 36px; height: 36px; object-fit: contain; border-radius: 50%; background: #fff; }
.navigation, .socials { display: flex; align-items: center; }
.navigation { gap: 38px; margin-left: 80px; color: #d4d9e1; font-size: 13px; }
.navigation a, .icon-link, .support-link { transition: color .2s ease, border-color .2s ease, background .2s ease; }
.navigation a:hover, .icon-link:hover { color: #fff; }
.socials { gap: 14px; }
.icon-link { display: grid; width: 38px; height: 38px; place-items: center; color: #e6eaf0; }
.icon-link svg { width: 19px; fill: currentColor; }
.support-link { display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border: 1px solid rgb(255 255 255 / 25%); border-radius: 7px; color: #f4f5f8; font-size: 12px; }
.support-link:hover { border-color: rgb(255 255 255 / 55%); background: rgb(255 255 255 / 8%); }
.support-link svg { width: 15px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linejoin: round; }
.hero { position: relative; z-index: 1; display: grid; min-height: calc(100svh - 145px); place-items: center; padding: 46px 24px 78px; }
.hero-content { display: flex; align-items: center; flex-direction: column; width: min(100%, 780px); text-align: center; }
.logo-frame { position: relative; display: grid; width: 154px; height: 154px; place-items: center; margin-bottom: 16px; border: 1px solid rgb(255 255 255 / 20%); border-radius: 50%; background: rgb(235 240 249 / 9%); box-shadow: 0 18px 55px rgb(7 11 19 / 25%), inset 0 0 32px rgb(255 255 255 / 4%); backdrop-filter: blur(8px); }
.logo-frame::before { position: absolute; inset: 9px; border: 1px solid rgb(255 255 255 / 11%); border-radius: 50%; content: ''; }
.hero-logo { width: 126px; height: 126px; object-fit: contain; border-radius: 50%; background: #fff; }
.eyebrow { display: flex; align-items: center; gap: 9px; margin: 5px 0 13px; color: #ccd6e3; font-size: 11px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.eyebrow span, .info-status i { width: 6px; height: 6px; border-radius: 50%; background: #a6d8c1; box-shadow: 0 0 12px #a6d8c1; }
h1 { margin: 0; font-family: 'Nauryz Red Keds', Georgia, serif; font-size: clamp(58px, 9vw, 100px); font-weight: 400; letter-spacing: .005em; line-height: 1.04; text-shadow: 0 5px 30px rgb(11 16 24 / 25%); }
.subtitle { margin: 12px 0 0; color: #e5e9ef; font-size: clamp(19px, 2.2vw, 24px); font-weight: 520; letter-spacing: -.035em; }
.description { max-width: 470px; margin: 12px 0 0; color: #c2cad5; font-size: 14px; line-height: 1.75; }
.actions { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 28px; }
.platform-picker { position: relative; display: flex; align-items: center; }
.platform-picker select { appearance: none; min-width: 130px; height: 46px; padding: 0 37px 0 14px; border: 1px solid rgb(255 255 255 / 28%); border-radius: 7px; outline: none; background: rgb(18 26 40 / 74%); color: #f6f7f9; font: inherit; font-size: 12px; cursor: pointer; }
.platform-picker select:focus-visible, .button:focus-visible, a:focus-visible { outline: 2px solid #e6c9aa; outline-offset: 3px; }
.platform-picker svg { position: absolute; right: 12px; width: 14px; fill: none; stroke: #d9e0e9; stroke-width: 1.5; pointer-events: none; }
.button { display: inline-flex; align-items: center; justify-content: center; gap: 9px; height: 46px; padding: 0 16px; border: 1px solid transparent; border-radius: 7px; font: inherit; font-size: 12px; font-weight: 650; }
.button-primary { border-color: #f1eee9; background: #f1eee9; color: #18202c; opacity: .9; cursor: not-allowed; }
.button-primary svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
.soon { margin-left: 2px; padding: 4px 6px; border-radius: 4px; background: #e1ded9; color: #66707b; font-size: 9px; }
.button-secondary { border-color: rgb(255 255 255 / 28%); background: rgb(18 26 40 / 52%); color: #edf0f4; }
.button-secondary span { margin-left: 4px; color: #b9c5d3; font-size: 16px; }
.is-disabled { opacity: .67; cursor: not-allowed; }
.availability { margin: 16px 0 0; color: #aeb9c7; font-size: 11px; letter-spacing: .01em; }
.scroll-cue { position: absolute; bottom: 22px; left: 50%; display: flex; align-items: center; gap: 9px; transform: translateX(-50%); color: #c1cad5; font-size: 10px; }
.scroll-cue span { width: 16px; height: 24px; border: 1px solid rgb(255 255 255 / 50%); border-radius: 10px; }
.scroll-cue span::after { display: block; width: 2px; height: 5px; margin: 5px auto; border-radius: 2px; background: #fff; content: ''; animation: scroll 1.5s infinite; }
.info-strip { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; gap: clamp(24px, 5vw, 74px); min-height: 58px; padding: 12px 24px; border-top: 1px solid rgb(255 255 255 / 13%); background: rgb(12 18 28 / 27%); color: #d0d6df; font-size: 11px; backdrop-filter: blur(12px); }
.info-item { display: flex; align-items: center; gap: 9px; }
.info-number { color: #a9bbcd; font-size: 9px; letter-spacing: .06em; }
.info-status { display: flex; align-items: center; gap: 8px; color: #cad4df; }
.info-status i { width: 5px; height: 5px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@keyframes scroll { 0%, 100% { transform: translateY(0); opacity: 1; } 70% { transform: translateY(5px); opacity: .2; } }

@media (max-width: 760px) {
  .topbar { width: calc(100% - 36px); height: 72px; }
  .wordmark { font-size: 14px; }
  .wordmark img { width: 31px; height: 31px; }
  .navigation { gap: 18px; margin-left: auto; margin-right: 20px; font-size: 11px; }
  .navigation a:nth-child(2) { display: none; }
  .socials { gap: 3px; }
  .icon-link { width: 30px; }
  .support-link { padding: 8px; }
  .support-link span { display: none; }
  .hero { min-height: calc(100svh - 145px); padding-top: 25px; }
  .logo-frame { width: 132px; height: 132px; }
  .hero-logo { width: 108px; height: 108px; }
  .description { max-width: 360px; font-size: 13px; }
  .actions { flex-wrap: wrap; max-width: 340px; }
  .platform-picker { flex: 0 0 100%; }
  .platform-picker select { width: 100%; }
  .button { flex: 1; padding: 0 10px; font-size: 11px; }
  .info-strip { flex-wrap: wrap; gap: 12px 22px; min-height: auto; padding: 14px 18px; }
}

@media (max-width: 410px) {
  .navigation { gap: 12px; margin-right: 10px; }
  .navigation a { font-size: 10px; }
  .navigation a:nth-child(3) { display: none; }
  .hero { padding-bottom: 62px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
</style>
