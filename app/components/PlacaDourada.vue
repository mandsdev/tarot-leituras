<script setup lang="ts">
  withDefaults(defineProps<{ fundo?: string; borda?: string; dupla?: boolean }>(), {
    fundo: '#fff',
    borda: 'var(--ouro)',
  })
</script>

<template>
  <svg class="placa" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 30L10 1H190L199 30L190 59H10Z" :fill="fundo" :stroke="borda" stroke-width="2" />
    <path
      v-if="dupla"
      d="M5 30L12 5.500H188L195 30L188 54.500H12Z"
      fill="none"
      :stroke="borda"
      stroke-width="1" />
  </svg>
</template>

<style scoped>
  .placa {
    position: absolute;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
  }

  path {
    vector-effect: non-scaling-stroke;
  }
</style>
