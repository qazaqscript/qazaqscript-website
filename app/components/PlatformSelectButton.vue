<script setup lang="ts">
import { Check, ChevronDown, Download } from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

type PlatformOption = { value: string; label: string; detail: string }
type PlatformGroup = { label: string; options: PlatformOption[] }

const selectedValue = defineModel<string>({ default: 'windows-x64' })
const menuOpen = ref(false)
const root = ref<HTMLElement | null>(null)

const groups: PlatformGroup[] = [
  {
    label: 'Windows',
    options: [{ value: 'windows-x64', label: 'Windows', detail: 'x64 · Windows 10 және 11' }],
  },
  {
    label: 'macOS',
    options: [
      { value: 'macos-arm64', label: 'macOS Apple Silicon', detail: 'M1, M2, M3 және жаңалары' },
      { value: 'macos-x64', label: 'macOS Intel', detail: 'Intel процессорлары' },
    ],
  },
  {
    label: 'Linux',
    options: [
      { value: 'ubuntu-debian', label: 'Ubuntu / Debian', detail: '.deb · x64 және ARM64' },
      { value: 'fedora', label: 'Fedora / RHEL', detail: '.rpm · x64 және ARM64' },
      { value: 'arch', label: 'Arch Linux', detail: '.pkg.tar.zst · x64' },
      { value: 'alpine', label: 'Alpine Linux', detail: '.apk · musl · x64 және ARM64' },
      { value: 'opensuse', label: 'openSUSE', detail: '.rpm · x64' },
      { value: 'linux-gnu', label: 'Басқа Linux', detail: 'GNU · x64 және ARM64' },
    ],
  },
]

const selectedPlatform = computed(() =>
  groups.flatMap((group) => group.options).find((option) => option.value === selectedValue.value),
)

function closeOnOutside(event: PointerEvent) {
  if (event.target instanceof Node && !root.value?.contains(event.target)) menuOpen.value = false
}

function closeOnEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') menuOpen.value = false
}

function choosePlatform(value: string) {
  selectedValue.value = value
  menuOpen.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', closeOnOutside)
  document.addEventListener('keydown', closeOnEscape)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOnOutside)
  document.removeEventListener('keydown', closeOnEscape)
})
</script>

<template>
  <div ref="root" class="platform-picker">
    <div class="download-control">
      <button class="download-button" type="button">
        <Download :size="17" :stroke-width="1.9" aria-hidden="true" />
        <span>Жүктеп алу</span>
      </button>
      <span class="divider" aria-hidden="true"></span>
      <button
        class="platform-toggle"
        type="button"
        aria-label="Платформаны таңдау"
        aria-haspopup="menu"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <span>{{ selectedPlatform?.label ?? 'Платформа' }}</span>
        <ChevronDown
          class="chevron"
          :class="{ 'chevron--open': menuOpen }"
          :size="16"
          :stroke-width="1.9"
          aria-hidden="true"
        />
      </button>
    </div>

    <Transition name="menu">
      <div v-if="menuOpen" class="platform-menu" role="menu" aria-label="Платформаны таңдаңыз">
        <section v-for="group in groups" :key="group.label" class="platform-group">
          <h2 class="group-label">{{ group.label }}</h2>
          <button
            v-for="option in group.options"
            :key="option.value"
            class="menu-item"
            :class="{ 'menu-item--selected': selectedValue === option.value }"
            type="button"
            role="menuitemradio"
            :aria-checked="selectedValue === option.value"
            @click="choosePlatform(option.value)"
          >
            <span class="menu-item-copy">
              <span class="menu-item-label">{{ option.label }}</span>
              <span class="menu-item-detail">{{ option.detail }}</span>
            </span>
            <Check
              v-if="selectedValue === option.value"
              class="selected-check"
              :size="16"
              :stroke-width="2"
              aria-hidden="true"
            />
          </button>
        </section>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss" scoped>
@use '../assets/scss/tokens' as *;

.platform-picker {
  position: relative;
  z-index: 3;
}

.download-control {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  padding: 5px;
  border: 1px solid rgb(167 229 251 / 78%);
  border-radius: 12px;
  background: $sky;
  box-shadow:
    0 10px 30px rgb(1 4 21 / 38%),
    0 0 24px rgb(167 229 251 / 14%);
  transition:
    box-shadow 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow:
      0 14px 38px rgb(1 4 21 / 44%),
      0 0 32px rgb(167 229 251 / 28%);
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

.platform-toggle {
  min-width: 143px;
  justify-content: space-between;
  gap: 16px;
  font-weight: 550;
}

.chevron {
  flex: none;
  transition: transform 180ms ease;

  &--open {
    transform: rotate(180deg);
  }
}

.divider {
  width: 1px;
  height: 25px;
  background: rgb(2 3 18 / 20%);
}

.platform-menu {
  position: absolute;
  bottom: calc(100% + 9px);
  right: 0;
  width: min(320px, calc(100vw - 40px));
  max-height: min(390px, 48svh);
  padding: 8px;
  overflow-y: auto;
  border: 1px solid rgb(167 229 251 / 28%);
  border-radius: 12px;
  background: #010415f5;
  box-shadow: 0 20px 55px rgb(0 0 0 / 48%);
  backdrop-filter: blur(14px);
}

.platform-group + .platform-group {
  margin-top: 5px;
  padding-top: 7px;
  border-top: 1px solid rgb(252 251 252 / 9%);
}

.group-label {
  margin: 3px 8px 5px;
  color: rgb(167 229 251 / 72%);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.menu-item {
  display: flex;
  width: 100%;
  min-height: 48px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 9px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: $paper;
  text-align: left;
  cursor: pointer;
  transition:
    background 160ms ease,
    color 160ms ease;

  &:hover,
  &--selected {
    background: rgb(167 229 251 / 11%);
  }

  &:active {
    background: rgb(167 229 251 / 19%);
  }
}

.menu-item-copy {
  display: grid;
  gap: 2px;
}

.menu-item-label {
  font-size: 12px;
  font-weight: 600;
}

.menu-item-detail {
  color: rgb(252 251 252 / 62%);
  font-size: 10px;
}

.selected-check {
  flex: none;
  color: $sky;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    transform 150ms ease,
    opacity 150ms ease;
}

.menu-enter-from,
.menu-leave-to {
  transform: translateY(-4px);
  opacity: 0;
}

@media (max-width: 560px) {
  .download-control {
    width: 100%;
    justify-content: space-between;
  }

  .platform-picker {
    width: 100%;
  }

  .download-button {
    padding-inline: 10px;
  }

  .platform-toggle {
    min-width: 0;
    flex: 1;
    gap: 8px;
    padding-inline: 8px;
  }
}
</style>
