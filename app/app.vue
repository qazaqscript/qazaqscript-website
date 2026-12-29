<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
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
      skyColor: 0x172444,
      cloudColor: 0x5f7597,
      cloudShadowColor: 0x010415,
      sunColor: 0x212e5e,
      sunGlareColor: 0x607da0,
      sunlightColor: 0x283b67,
      speed: 0.3,
      scale: 3,
      scaleMobile: 4,
    })

    // Keep the decorative background at a lower render resolution to reduce GPU work.
    clouds.renderer?.setPixelRatio(window.innerWidth < 720 ? 0.75 : 1)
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
          width="72"
          height="72"
          fetchpriority="high"
        />

        <p class="eyebrow">Жаңа бағдарламалау тілі</p>
        <h1 id="hero-title">QazaqScript</h1>
        <p class="subtitle">Қазақша ойла. Кодпен жаса.</p>
        <p class="description">
          Қазақша кілтсөздер мен таныс синтаксисті біріктіретін жаңа бағдарламалау тілі. QazaqScript
          статикалық типтеуді, өз орындау ортасын және қазақтілді кітапханалар экожүйесін
          қалыптастыруды көздейді.
        </p>

        <div class="actions">
          <PlatformSelectButton v-model="platform" />
          <button class="docs-button" type="button">
            Құжаттаманы оқу
            <ArrowUpRight :size="16" :stroke-width="1.8" aria-hidden="true" />
          </button>
        </div>

        <p class="availability">Қазақша код жазудың жаңа кезеңі жақында басталады.</p>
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
      rgb(2 3 18 / 18%) 0%,
      rgb(2 3 18 / 52%) 64%,
      rgb(1 4 21 / 82%) 100%
    ),
    linear-gradient(180deg, rgb(1 4 21 / 70%) 0%, rgb(2 3 18 / 40%) 38%, rgb(1 4 21 / 78%) 100%);
}

.hero {
  position: relative;
  z-index: 1;
  display: grid;
  width: 100%;
  min-height: calc(100svh - 64px);
  flex: 1;
  place-items: center;
  padding: 24px 24px 36px;
}

.hero-content {
  display: flex;
  width: min(100%, 740px);
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: hero-enter 650ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.hero-logo {
  display: block;
  width: 72px;
  height: 72px;
  margin-bottom: 19px;
  object-fit: contain;
  filter: drop-shadow(0 8px 18px rgb(1 4 21 / 45%));
  animation: logo-arrive 700ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.eyebrow {
  margin: 0 0 14px;
  padding: 7px 12px;
  border: 1px solid rgb(167 229 251 / 32%);
  border-radius: 999px;
  background: rgb(1 4 21 / 58%);
  color: $sky;
  font-size: 11px;
  font-weight: 620;
  letter-spacing: 0.105em;
  line-height: 1;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: $paper;
  font-family: 'Nauryz Red Keds', 'Google Sans Variable', sans-serif;
  font-size: clamp(58px, 8.5vw, 90px);
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.02;
  text-shadow: 0 5px 34px rgb(1 4 21 / 42%);
}

.subtitle {
  margin: 14px 0 0;
  color: $sky;
  font-size: clamp(18px, 2.4vw, 23px);
  font-weight: 620;
  letter-spacing: -0.025em;
}

.description {
  max-width: 570px;
  margin: 13px 0 0;
  color: rgb(252 251 252 / 88%);
  font-size: 14px;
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
  min-height: 52px;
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
    box-shadow 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: $sky;
    background: rgb(33 46 94 / 76%);
    box-shadow:
      0 10px 25px rgb(1 4 21 / 32%),
      0 0 18px rgb(167 229 251 / 11%);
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
    padding-block: 12px 18px;
  }

  .hero-logo {
    width: 56px;
    height: 56px;
    margin-bottom: 11px;
  }

  .eyebrow {
    margin-bottom: 9px;
  }

  h1 {
    font-size: clamp(48px, 7vw, 66px);
  }

  .subtitle {
    margin-top: 8px;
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
    min-height: 46px;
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
    width: 62px;
    height: 62px;
    margin-bottom: 16px;
  }

  h1 {
    font-size: clamp(48px, 13vw, 68px);
  }

  .description {
    max-width: 440px;
    font-size: 13px;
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
    min-height: 46px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-content,
  .hero-logo {
    animation: none;
  }
}
</style>
