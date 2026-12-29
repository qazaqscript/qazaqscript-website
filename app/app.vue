<script setup lang="ts">
import { IconArrowUpRight, IconBook } from '@tabler/icons-vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'

type VantaEffect = {
  destroy: () => void
  renderer?: { setPixelRatio: (ratio: number) => void }
  resize?: () => void
}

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
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const browser = window as VantaWindow
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js')
    await loadScript('https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.clouds.min.js')
    if (!browser.VANTA?.CLOUDS) return

    clouds = browser.VANTA.CLOUDS({
      el: '#cloudscape',
      THREE: browser.THREE,
      mouseControls: false,
      touchControls: false,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      backgroundColor: 0x020312,
      skyColor: 0x2b4169,
      cloudColor: 0xb2c5dc,
      cloudShadowColor: 0x172444,
      sunColor: 0x52739a,
      sunGlareColor: 0xa7e5fb,
      sunlightColor: 0x7296bb,
      speed: 0.45,
      scale: 4,
      scaleMobile: 5,
    })

    // Keep the decorative background at a lower render resolution to reduce GPU work.
    clouds.renderer?.setPixelRatio(window.innerWidth < 720 ? 0.55 : 0.75)
    clouds.resize?.()
  } catch {
    // Keep the dark gradient background if the external Vanta scripts are unavailable.
  }
})

onBeforeUnmount(() => clouds?.destroy())
</script>

<template>
  <main id="cloudscape" class="landing">
    <div class="cloud-tint" aria-hidden="true"></div>
    <SiteHeader />

    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-content">
        <img
          class="hero-logo"
          src="/images/qazaqscript-snow-leopard.png"
          alt="QazaqScript қар барысының логотипі"
          width="400"
          height="400"
          fetchpriority="high"
        />

        <h1 id="hero-title">QazaqScript</h1>
        <p class="description">
          Қазақша кілтсөздер мен таныс синтаксисті біріктіретін жаңа бағдарламалау тілі, QazaqScript
          статикалық типтеуді, өз орындау ортасын және қазақтілді кітапханалар экожүйесін
          қалыптастыруды көздейді
        </p>

        <div class="actions">
          <PlatformSelectButton v-model="platform" />
          <button class="docs-button" type="button">
            <IconBook :size="17" :stroke="1.8" aria-hidden="true" />
            Құжаттаманы оқу
            <IconArrowUpRight :size="16" :stroke="1.8" aria-hidden="true" />
          </button>
        </div>

        <p class="availability">Қазақша код жазудың жаңа кезеңі осында басталады</p>
      </div>
    </section>
  </main>
</template>

<style lang="scss">
@use './assets/scss/tokens' as *;

@font-face {
  font-family: 'Nauryz Red Keds';
  src: url('/fonts/nauryz-red-keds.ttf') format('truetype');
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}

.landing {
  position: relative;
  isolation: isolate;
  display: flex;
  min-height: 100svh;
  flex-direction: column;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 47%, rgb(33 46 94 / 62%) 0%, transparent 52%),
    linear-gradient(135deg, $deep 0%, $ink 62%, #080e2b 100%);
}

.cloud-tint {
  position: absolute;
  z-index: 0;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse at 50% 40%,
      rgb(2 3 18 / 8%) 0%,
      rgb(2 3 18 / 39%) 64%,
      rgb(1 4 21 / 72%) 100%
    ),
    linear-gradient(180deg, rgb(1 4 21 / 52%) 0%, rgb(2 3 18 / 19%) 38%, rgb(1 4 21 / 62%) 100%);
}

.hero {
  position: relative;
  z-index: 1;
  display: grid;
  width: 100%;
  min-height: calc(100svh - 64px);
  flex: 1;
  place-items: center;
  padding: 40px 24px 20px;
}

.hero-content {
  position: relative;
  isolation: isolate;
  display: flex;
  width: min(100%, 740px);
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: hero-enter 650ms cubic-bezier(0.2, 0.75, 0.25, 1) both;

  &::before {
    position: absolute;
    z-index: -1;
    top: 48%;
    left: 50%;
    width: min(780px, 100vw);
    aspect-ratio: 1.3;
    border-radius: 50%;
    background: radial-gradient(
      ellipse,
      rgb(167 229 251 / 13%) 0%,
      rgb(33 46 94 / 30%) 36%,
      transparent 72%
    );
    content: '';
    filter: blur(20px);
    pointer-events: none;
    transform: translate(-50%, -50%);
  }
}

.hero-logo {
  position: relative;
  z-index: 3;
  display: block;
  width: min(450px, 66vw);
  height: auto;
  margin-bottom: 30px;
  object-fit: contain;
  filter: drop-shadow(0 0 24px rgb(167 229 251 / 18%)) drop-shadow(0 8px 18px rgb(1 4 21 / 35%));
  animation: logo-arrive 700ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

h1 {
  position: absolute;
  z-index: 2;
  top: calc(min(450px, 66vw) + 0.5em - 64px);
  left: calc(50% - 16px);
  width: max-content;
  margin: 0;
  color: $paper;
  font-family: 'Nauryz Red Keds', 'Manrope Variable', sans-serif;
  font-size: clamp(58px, 8.5vw, 90px);
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.02;
  -webkit-text-stroke: 13px $indigo;
  paint-order: stroke fill;
  text-shadow:
    0 5px 30px rgb(1 4 21 / 35%),
    0 0 24px rgb(167 229 251 / 15%);
  transform: translate(-50%, -50%);
}

.subtitle {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 12px 0 0;
  color: $sky;
  font-size: clamp(18px, 2.4vw, 23px);
  font-weight: 620;
  letter-spacing: -0.025em;
  text-shadow:
    0 4px 18px rgb(167 229 251 / 35%),
    0 0 42px rgb(167 229 251 / 18%);

  &::before,
  &::after {
    width: 8px;
    height: 8px;
    flex: none;
    border: 1px solid $sky;
    border-radius: 2px;
    box-shadow: 0 0 12px rgb(167 229 251 / 32%);
    content: '';
    transform: rotate(45deg);
  }

  &::after {
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }
}

.description {
  max-width: 570px;
  margin: 13px 0 0;
  color: rgb(252 251 252 / 88%);
  font-size: 16px;
  line-height: 1.75;
  text-wrap: pretty;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 11px;
  margin-top: 25px;
}

.docs-button {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 17px;
  border: 1px solid rgb(252 251 252 / 42%);
  border-radius: 12px;
  background: rgb(2 3 18 / 78%);
  color: $paper;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 180ms ease,
    background 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: $sky;
    background: rgb(33 46 94 / 76%);
  }

  &:active {
    transform: translateY(1px) scale(0.97);
    background: rgb(33 46 94 / 94%);
  }

  svg {
    color: $sky;
    transition: transform 180ms ease;
  }

  &:hover svg {
    transform: translate(2px, -2px);
  }
}

.availability {
  margin: 15px 0 0;
  color: rgb(252 251 252 / 68%);
  font-size: 11px;
  letter-spacing: 0.015em;
}

@keyframes hero-enter {
  from {
    transform: translateY(12px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes logo-arrive {
  from {
    transform: translateY(-8px) scale(0.92);
    opacity: 0;
  }

  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

@media (max-height: 650px) {
  .hero {
    padding-block: 22px 10px;
  }

  .hero-logo {
    width: min(260px, 38svh, 66vw);
    margin-bottom: 50px;
  }

  h1 {
    font-size: clamp(48px, 7vw, 66px);
    top: calc(min(260px, 38svh, 66vw) + 0.5em - 64px);
    left: calc(50% - 16px);
  }

  .subtitle {
    margin-top: 7px;
    gap: 9px;
    font-size: 17px;
  }

  .description {
    margin-top: 8px;
    font-size: 12px;
    line-height: 1.55;
  }

  .actions {
    margin-top: 16px;
  }

  .download-control,
  .docs-button {
    min-height: 54px;
  }

  .availability {
    margin-top: 9px;
  }
}

@media (max-width: 560px) {
  .hero {
    padding-inline: 20px;
  }

  .hero-logo {
    width: min(450px, 66vw);
    margin-bottom: 55px;
  }

  h1 {
    font-size: clamp(48px, 13vw, 68px);
    top: calc(min(450px, 66vw) + 0.5em - 64px);
    left: calc(50% - 16px);
  }

  .description {
    max-width: 440px;
    font-size: 15px;
  }

  .actions {
    width: min(100%, 380px);
    flex-direction: column;
  }

  .download-control,
  .docs-button {
    width: 100%;
  }

  .docs-button {
    min-height: 54px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-content,
  .hero-logo {
    animation: none;
  }
}
</style>
