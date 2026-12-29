<script setup lang="ts">
import { IconCheck, IconChevronDown, IconDownload } from '@tabler/icons-vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const selectedValue = defineModel<string>({ default: 'windows' })
const menuOpen = ref(false)
const root = ref<HTMLElement | null>(null)

const platforms = [
  { value: 'windows', label: 'Windows (x64)' },
  { value: 'macos', label: 'macOS 10+' },
  { value: 'deb-linux', label: 'Debian Linux' },
  { value: 'arch-linux', label: 'Arch Linux' },
  { value: 'rpm-linux', label: 'Fedora Linux' },
]

const selectedPlatform = computed(
  () => platforms.find((platform) => platform.value === selectedValue.value) ?? platforms[0],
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
        <IconDownload :size="18" :stroke="1.9" aria-hidden="true" />
        <span>{{ selectedPlatform.label }} үшін жүктеп алу</span>
      </button>
      <button
        class="platform-toggle"
        type="button"
        :aria-label="`${selectedPlatform.label} платформасын таңдау`"
        aria-haspopup="menu"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <IconChevronDown
          class="chevron"
          :class="{ 'chevron--open': menuOpen }"
          :size="17"
          :stroke="2"
          aria-hidden="true"
        />
      </button>
    </div>

    <Transition name="menu">
      <div v-if="menuOpen" class="platform-menu" role="menu" aria-label="Платформаны таңдаңыз">
        <button
          v-for="platform in platforms"
          :key="platform.value"
          class="menu-item"
          :class="{ 'menu-item--selected': selectedValue === platform.value }"
          type="button"
          role="menuitemradio"
          :aria-checked="selectedValue === platform.value"
          @click="choosePlatform(platform.value)"
        >
          <span>{{ platform.label }}</span>
          <IconCheck
            v-if="selectedValue === platform.value"
            class="selected-check"
            :size="17"
            :stroke="2"
            aria-hidden="true"
          />
        </button>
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

.platform-menu {
  position: absolute;
  right: 0;
  bottom: calc(100% + 9px);
  width: 190px;
  padding: 6px;
  border: 1px solid rgb(167 229 251 / 28%);
  border-radius: 12px;
  background: #010415f5;
  box-shadow: 0 20px 55px rgb(0 0 0 / 48%);
  backdrop-filter: blur(14px);
}

.menu-item {
  display: flex;
  width: 100%;
  min-height: 42px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: $paper;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: background 160ms ease;

  &:hover,
  &--selected {
    background: rgb(167 229 251 / 11%);
  }

  &:active {
    background: rgb(167 229 251 / 19%);
  }
}

.selected-check {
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
  transform: translateY(4px);
  opacity: 0;
}

@media (max-width: 560px) {
  .platform-picker {
    width: 100%;
  }

  .download-control {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
