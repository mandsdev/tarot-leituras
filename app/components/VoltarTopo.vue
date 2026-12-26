<script setup lang="ts">
  const visivel = ref(false)

  function conferir(): void {
    visivel.value = window.scrollY > 600
  }

  function subir(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  onMounted(() => {
    conferir()
    window.addEventListener('scroll', conferir, { passive: true })
  })

  onBeforeUnmount(() => window.removeEventListener('scroll', conferir))
</script>

<template>
  <button
    v-show="visivel"
    type="button"
    aria-label="Voltar ao topo"
    title="Voltar ao topo"
    @click="subir">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20V5M5 11.500L12 4.500L19 11.500" />
    </svg>
  </button>
</template>

<style scoped>
  button {
    position: fixed;
    right: max(16px, env(safe-area-inset-right));
    bottom: calc(16px + env(safe-area-inset-bottom));
    z-index: 4;
    display: grid;
    place-items: center;
    width: 50px;
    height: 50px;
    padding: 0;
    border: 2px solid var(--ouro);
    border-radius: 50%;
    background: var(--creme);
    box-shadow: 0 6px 18px #2f2a4033;
    cursor: pointer;
  }

  button:hover {
    background: var(--lilas-claro);
  }

  svg {
    width: 24px;
    stroke: var(--roxo);
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
