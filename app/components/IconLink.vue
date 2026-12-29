<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  href: string
  label: string
  icon: Component
  text?: string
}>()
</script>

<template>
  <a
    class="icon-link"
    :class="{ 'icon-link--with-text': text }"
    :href="href"
    :aria-label="label"
    target="_blank"
    rel="noreferrer"
  >
    <component :is="icon" :size="17" :stroke-width="1.8" aria-hidden="true" />
    <span v-if="text">{{ text }}</span>
  </a>
</template>

<style lang="scss" scoped>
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

  :deep(svg) {
    width: 17px;
    height: 17px;
    flex: none;
  }

  &:hover {
    transform: translateY(-1px);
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
</style>
