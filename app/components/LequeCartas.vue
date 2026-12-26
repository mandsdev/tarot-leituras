<script setup lang="ts">
  defineProps<{ cartas: { imagem: string; nome: string }[] }>()
</script>

<template>
  <div class="leque">
    <img
      v-for="(carta, indice) in cartas"
      :key="indice"
      :class="`carta-${indice}`"
      :src="carta.imagem"
      :alt="carta.nome"
      width="600"
      height="1000" />
  </div>
</template>

<style scoped>
  .leque {
    position: relative;
    width: min(100%, 440px);
    margin: 0 auto;
    aspect-ratio: 430 / 340;
  }

  @media (min-width: 900px) {
    .leque {
      width: 80%;
    }
  }

  img {
    position: absolute;
    height: auto;
    filter: drop-shadow(0 8px 12px #2f2a4048);
    transition: translate 0.3s;
  }

  img:hover {
    translate: 0 -8px;
  }

  .carta-0,
  .carta-1 {
    top: 25%;
    width: 32%;
  }

  .carta-0 {
    left: -13%;
    rotate: -19deg;
  }

  .carta-1 {
    right: -13%;
    rotate: 19deg;
  }

  .carta-2,
  .carta-3 {
    top: 13%;
    width: 36%;
  }

  .carta-2 {
    left: 3%;
    rotate: -8deg;
  }

  .carta-3 {
    right: 3%;
    rotate: 8deg;
  }

  .carta-4 {
    top: 2%;
    left: 28.5%;
    width: 43%;
  }
</style>
