<script setup lang="ts">
  defineProps<{ href?: string }>()
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    class="botao"
    :href="href || undefined"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener' : undefined">
    <slot />
  </component>
</template>

<style scoped>
  .botao {
    display: block;
    width: 100%;
    min-height: 58px;
    padding: 17px 24px;
    border: 0;
    border-radius: 12px;
    background: var(--roxo);
    color: var(--sobre-roxo);
    font: 700 17px/1.4 var(--sem-serifa);
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    outline: 0;
    -webkit-tap-highlight-color: transparent;
    transition: background 0.2s;
  }

  .botao:hover,
  .botao:focus-visible {
    background: var(--roxo-forte);
  }
</style>
