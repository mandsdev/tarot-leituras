<script setup lang="ts">
  const { tema } = useTema()

  useHead({ htmlAttrs: { 'data-tema': tema } })
</script>

<template>
  <div>
    <NuxtPage />
    <VoltarTopo />
  </div>
</template>
