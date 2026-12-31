<script setup lang="ts">
import threeUrl from 'three/build/three.min.js?url'
import cloudsUrl from 'vanta/dist/vanta.clouds.min.js?url'

type VantaWindow = Window & {
  VANTA?: { CLOUDS: (options: Record<string, unknown>) => { destroy: () => void } }
  THREE?: unknown
}

const platforms = [
  { value: 'windows', label: 'Windows (x64)' },
  { value: 'macos', label: 'macOS 10+' },
  { value: 'deb-linux', label: 'Debian Linux' },
  { value: 'arch-linux', label: 'Arch Linux' },
  { value: 'rpm-linux', label: 'Fedora Linux' },
]

const platform = ref(platforms[0]!.value)
const selectedLabel = computed(() => platforms.find((item) => item.value === platform.value)?.label)

const links = [
  {
    to: 'https://github.com/qazaqscript',
    icon: 'i-tabler-brand-github',
    label: 'GitHub-тағы жоба',
  },
  {
    to: 'https://github.com/sponsors/qazaqscript',
    icon: 'i-tabler-heart',
    label: 'Жобаны қолдау',
    text: 'Қолдау көрсету',
  },
]

let clouds: { destroy: () => void } | undefined
const cloudscape = ref<HTMLElement>()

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
    if (!browser.THREE) await loadScript(threeUrl)
    if (!browser.VANTA?.CLOUDS) await loadScript(cloudsUrl)
    if (!browser.VANTA?.CLOUDS || !cloudscape.value) return

    // Vanta divides devicePixelRatio by scale on every resize.
    const ratio = window.devicePixelRatio || 1
    const scale = Math.max(3, ratio * Math.max(2.5, Math.sqrt((innerWidth * innerHeight) / 300000)))

    clouds = browser.VANTA.CLOUDS({
      el: cloudscape.value,
      THREE: browser.THREE,
      mouseControls: false,
      touchControls: false,
      gyroControls: false,
      minHeight: 100,
      minWidth: 100,
      mouseEase: false,
      backgroundColor: 0x020312,
      skyColor: 0x2b4169,
      cloudColor: 0xb2c5dc,
      cloudShadowColor: 0x172444,
      sunColor: 0x52739a,
      sunGlareColor: 0xa7e5fb,
      sunlightColor: 0x7296bb,
      speed: 0.45,
      scale,
      scaleMobile: Math.max(scale, ratio * 4),
    })
  } catch {
    // Keep the dark gradient background if the local Vanta scripts are unavailable.
  }
})

onBeforeUnmount(() => clouds?.destroy())
</script>

<template>
  <UApp
    ><main class="landing">
      <div ref="cloudscape" class="cloudscape" aria-hidden="true"></div>
      <div class="cloud-tint" aria-hidden="true"></div>
      <header class="site-header">
        <ULink class="brand" href="/" aria-label="QazaqScript — басты бет">QazaqScript</ULink>

        <nav class="navigation" aria-label="Негізгі мәзір">
          <UButton
            variant="link"
            color="neutral"
            size="sm"
            class="px-0 text-white/80 hover:text-sky-200"
            >Тіл туралы</UButton
          >
          <UButton
            variant="link"
            color="neutral"
            size="sm"
            class="px-0 text-white/80 hover:text-sky-200"
            >Кітапханалар</UButton
          >
          <UButton
            variant="link"
            color="neutral"
            size="sm"
            class="px-0 text-white/80 hover:text-sky-200"
            >Жүктеп алу</UButton
          >
        </nav>

        <div class="header-actions">
          <UButton
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            target="_blank"
            rel="noreferrer"
            :aria-label="link.label"
            :label="link.text"
            :icon="link.icon"
            color="neutral"
            variant="outline"
            size="sm"
            class="bg-transparent text-white ring-white/40 hover:bg-white/10"
          />
        </div>
      </header>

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
            Қазақша кілтсөздер мен таныс синтаксисті біріктіретін жаңа бағдарламалау тілі,
            QazaqScript статикалық типтеуді, өз орындау ортасын және қазақтілді кітапханалар
            экожүйесін қалыптастыруды көздейді
          </p>

          <div class="actions">
            <UFieldGroup size="xl" class="max-sm:w-full">
              <UButton
                disabled
                variant="solid"
                class="min-h-[54px] justify-center bg-sky-200 text-slate-950 disabled:bg-sky-200 disabled:opacity-100 max-sm:flex-1"
                icon="i-tabler-download"
                :label="selectedLabel + ' • Әзірленуде'"
              />
              <USelect
                v-model="platform"
                :items="platforms"
                :aria-label="selectedLabel + ' платформасын таңдау'"
                :content="{ side: 'top', align: 'end', sideOffset: 9 }"
                variant="ghost"
                class="min-h-[54px] w-12 justify-center bg-sky-200 text-slate-950 hover:bg-sky-100"
                :ui="{
                  content: 'w-48',
                  value: 'sr-only',
                  trailing: 'static p-0',
                  trailingIcon: 'text-current',
                }"
              />
            </UFieldGroup>
            <UButton
              disabled
              variant="outline"
              color="neutral"
              size="xl"
              class="min-h-[54px] justify-center bg-slate-950 text-white ring-white/40 disabled:bg-slate-950 disabled:opacity-100 max-sm:w-full"
              icon="i-tabler-book"
              trailing-icon="i-tabler-arrow-up-right"
              label="Құжаттама әзірленуде"
            />
          </div>

          <p class="availability">Қазақша код жазудың жаңа кезеңі осында басталады</p>
        </div>
      </section>
    </main></UApp
  >
</template>

<style lang="scss" scoped>
@use './assets/scss/tokens' as *;

@font-face {
  font-family: 'Nauryz Red Keds';
  src: url('/fonts/nauryz-red-keds.ttf') format('truetype');
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}

.site-header {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  width: min(1120px, calc(100% - 64px));
  height: 64px;
  margin-inline: auto;
  border-bottom: 1px solid rgb(167 229 251 / 15%);
}

.brand,
h1 {
  font-family: 'Nauryz Red Keds', 'Figtree Variable', sans-serif;
  font-weight: 400;
}
.brand {
  display: inline-block;
  width: fit-content;
  color: $paper;

  font-size: 28px;
  line-height: 1;
  text-decoration: none;
  transition:
    color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-1px);
    color: $sky;
  }

  &:active {
    transform: scale(0.97);
  }
}

.navigation,
.header-actions {
  display: flex;
  align-items: center;
}

.navigation {
  gap: clamp(18px, 3vw, 40px);
}

.header-actions {
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 700px) {
  .site-header {
    grid-template-columns: 1fr auto;
    width: calc(100% - 36px);
    height: 58px;
  }

  .brand {
    font-size: 22px;
  }

  .navigation {
    display: none;
  }

  .header-actions {
    gap: 3px;
  }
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

.cloudscape {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.cloud-tint {
  position: absolute;
  z-index: 0;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(rgb(235 244 255 / 7%), rgb(235 244 255 / 7%)),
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
  bottom: 15px;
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

  font-size: clamp(58px, 8.5vw, 90px);
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.02;
  -webkit-text-stroke: 13px $deep;
  paint-order: stroke fill;
  text-shadow:
    0 5px 30px rgb(1 4 21 / 35%),
    0 0 24px rgb(167 229 251 / 15%);
  transform: translate(-50%, -50%);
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

.availability {
  margin: 15px 0 0;
  color: rgb(252 251 252 / 68%);
  font-size: 12px;
  letter-spacing: 0.03em;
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

  .description {
    margin-top: 8px;
    font-size: 12px;
    line-height: 1.55;
  }

  .actions {
    margin-top: 16px;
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
}

@media (prefers-reduced-motion: reduce) {
  .hero-content,
  .hero-logo {
    animation: none;
  }
}
</style>
