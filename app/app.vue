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
const menuOpen = ref(false)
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
          <UButton variant="link">Тіл туралы</UButton>
          <UButton variant="link">Кітапханалар</UButton>
          <UButton variant="link">Жүктеп алу</UButton>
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
            variant="ghost"
            class="icon-link"
            :class="{ 'icon-link--with-text': link.text }"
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
            <div class="download-control">
              <UButton
                disabled
                variant="ghost"
                class="download-button disabled:opacity-100"
                icon="i-tabler-download"
                :label="selectedLabel + ' • Әзірленуде'"
              />
              <USelect
                v-model="platform"
                v-model:open="menuOpen"
                :items="platforms"
                :aria-label="selectedLabel + ' платформасын таңдау'"
                :content="{ side: 'top', align: 'end', sideOffset: 9 }"
                variant="none"
                class="platform-toggle"
                :ui="{
                  content: 'platform-menu',
                  item: 'menu-item',
                  value: 'sr-only',
                  trailing: 'static p-0',
                }"
              >
                <template #trailing
                  ><UIcon
                    name="i-tabler-chevron-down"
                    class="chevron"
                    :class="{ 'chevron--open': menuOpen }"
                /></template>
              </USelect>
            </div>
            <UButton
              disabled
              variant="ghost"
              class="docs-button disabled:opacity-100"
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

.brand {
  width: fit-content;
  color: $paper;
  font-family: 'Nauryz Red Keds', 'Figtree Variable', sans-serif;
  font-size: 23px;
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

  button {
    padding: 8px 0;
    border: 0;
    background: transparent;
    color: rgb(252 251 252 / 79%);
    font-size: 12px;
    cursor: pointer;
    transition:
      color 180ms ease,
      transform 180ms ease;

    &:hover {
      color: $sky;
    }

    &:active {
      transform: translateY(1px) scale(0.97);
    }
  }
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
    font-size: 20px;
  }

  .navigation {
    display: none;
  }

  .header-actions {
    gap: 3px;
  }
}

.icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-width: 40px;
  height: 38px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 8px;
  border-color: rgb(252 251 252 / 42%);
  color: #fcfbfc;
  text-decoration: none;
  transition:
    color 180ms ease,
    border-color 180ms ease,
    background 180ms ease,
    transform 180ms ease;

  :deep(.iconify) {
    width: 17px;
    height: 17px;
    flex: none;
  }

  &:hover {
    border-color: rgb(167 229 251 / 30%);
    background: rgb(167 229 251 / 9%);
    color: #a7e5fb;
  }

  &:active {
    transform: translateY(1px) scale(0.97);
  }

  &--with-text {
    height: 36px;
    padding-inline: 13px;
    border-color: rgb(167 229 251 / 24%);
    color: #a7e5fb;
    font-size: 12px;
  }
}
.download-control {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  padding: 5px;
  border: 1px solid rgb(167 229 251 / 78%);
  border-radius: 12px;
  background: $sky;
  transition:
    background 180ms ease,
    transform 180ms ease;

  &:hover {
    background: #bcecfb;
  }

  &:active {
    transform: translateY(1px) scale(0.985);
  }
}

.download-button,
.platform-toggle {
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: $ink;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  transition:
    background 160ms ease,
    transform 160ms ease;

  &:hover {
    background: rgb(252 251 252 / 34%);
  }

  &:active {
    transform: scale(0.96);
    background: rgb(252 251 252 / 50%);
  }
}

.download-button {
  white-space: nowrap;
}

.platform-toggle {
  width: 42px;
  padding: 0;
}

.chevron {
  flex: none;
  transition: transform 180ms ease;

  &--open {
    transform: rotate(180deg);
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
  font-family: 'Nauryz Red Keds', 'Figtree Variable', sans-serif;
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

.docs-button {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 17px;
  border: 1px solid rgb(252 251 252 / 42%);
  border-radius: 12px;
  background: $deep;
  color: $paper;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 180ms ease,
    background 180ms ease,
    transform 180ms ease;

  &:enabled:hover {
    color: $deep;
    border-color: $sky;
    background: $paper;

    :deep(.iconify) {
      color: $deep;
    }
  }

  &:active {
    transform: translateY(1px) scale(0.97);
    background: $sky;
  }

  :deep(.iconify) {
    color: inherit;
  }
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

  .download-control {
    justify-content: space-between;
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
