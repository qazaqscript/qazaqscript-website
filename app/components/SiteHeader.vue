<script setup lang="ts">
import { IconBrandGithub, IconHeart } from '@tabler/icons-vue'
</script>

<template>
  <header class="site-header">
    <a class="brand" href="/" aria-label="QazaqScript — басты бет">QazaqScript</a>

    <nav class="navigation" aria-label="Негізгі мәзір">
      <button type="button">Тіл туралы</button>
      <button type="button">Кітапханалар</button>
      <button type="button">Жүктеп алу</button>
    </nav>

    <div class="header-actions">
      <IconLink
        href="https://github.com/qazaqscript"
        label="GitHub-тағы жоба"
        :icon="IconBrandGithub"
      />
      <IconLink
        href="https://github.com/sponsors/qazaqscript"
        label="Жобаны қолдау"
        text="Қолдау көрсету"
        :icon="IconHeart"
      />
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '../assets/scss/tokens' as *;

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
  font-family: 'Nauryz Red Keds', 'Manrope Variable', sans-serif;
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
      transform: translateY(-1px);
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
</style>
