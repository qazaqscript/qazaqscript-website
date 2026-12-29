<script setup lang="ts">
import { ChevronDown, Download } from '@lucide/vue'

const platform = defineModel<string>({ default: 'windows' })
</script>

<template>
  <div class="download-control">
    <label class="platform-select">
      <span class="sr-only">Платформаны таңдау</span>
      <select v-model="platform" aria-label="Платформаны таңдау">
        <option value="windows">Windows</option>
        <option value="linux">Linux</option>
        <option value="macos">macOS</option>
      </select>
      <ChevronDown class="select-chevron" :size="15" :stroke-width="1.8" aria-hidden="true" />
    </label>
    <span class="divider" aria-hidden="true"></span>
    <button class="download-button" type="button" aria-label="Таңдалған платформаға жүктеп алу">
      <Download :size="17" :stroke-width="1.8" aria-hidden="true" />
      <span>Жүктеп алу</span>
      <span class="soon">Жақында</span>
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use '../assets/scss/tokens' as *;

.download-control {
  display: inline-flex;
  align-items: center;
  min-height: 52px;
  padding: 5px;
  border: 1px solid rgb(167 229 251 / 34%);
  border-radius: 12px;
  background: rgb(1 4 21 / 86%);
  box-shadow: 0 12px 34px rgb(1 4 21 / 30%);
  transition:
    border-color 180ms ease,
    box-shadow 180ms ease,
    transform 180ms ease;

  &:hover {
    border-color: rgb(167 229 251 / 70%);
    box-shadow:
      0 14px 40px rgb(1 4 21 / 44%),
      0 0 24px rgb(167 229 251 / 8%);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(1px) scale(0.985);
  }
}

.platform-select {
  position: relative;
  display: flex;
  align-items: center;

  select {
    min-width: 129px;
    height: 40px;
    padding: 0 34px 0 12px;
    appearance: none;
    border: 0;
    border-radius: 8px;
    outline: 0;
    background: transparent;
    color: $paper;
    font-size: 13px;
    cursor: pointer;
  }

  option {
    background: $deep;
    color: $paper;
  }
}

.select-chevron {
  position: absolute;
  right: 10px;
  color: $sky;
  pointer-events: none;
}

.divider {
  width: 1px;
  height: 25px;
  background: rgb(167 229 251 / 24%);
}

.download-button {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  height: 40px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: $sky;
  color: $ink;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  transition:
    background 180ms ease,
    box-shadow 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-1px);
    background: #c3efff;
    box-shadow: 0 6px 18px rgb(167 229 251 / 30%);
  }

  &:active {
    transform: translateY(1px) scale(0.96);
    background: #8ed6ee;
  }
}

.soon {
  padding: 4px 7px;
  border-radius: 5px;
  background: rgb(2 3 18 / 10%);
  color: rgb(2 3 18 / 75%);
  font-size: 10px;
  font-weight: 550;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 420px) {
  .download-control {
    width: 100%;
    justify-content: space-between;
  }

  .platform-select select {
    min-width: 106px;
  }

  .download-button {
    gap: 6px;
    padding-inline: 9px;
    font-size: 12px;
  }

  .soon {
    font-size: 9px;
  }
}
</style>
