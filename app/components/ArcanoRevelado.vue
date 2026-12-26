<script setup lang="ts">
  import type { Arcano } from '~/data/arcanos'

  defineProps<{ arcano: Arcano; lugar: string; texto: string; claro?: boolean }>()
</script>

<template>
  <article>
    <span class="numero" :class="{ claro }" aria-hidden="true">{{ arcano.numero }}</span>
    <div>
      <p class="lugar">{{ lugar }}</p>
      <h3>{{ arcano.nome }}</h3>
    </div>
    <p class="texto">{{ texto }}</p>
  </article>
</template>

<style scoped>
  article {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 18px;
    align-content: start;
    align-items: center;
  }

  .numero {
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    border: 2px solid var(--ouro);
    border-radius: 50%;
    background: #6f5b9c;
    color: #fff;
    font: 700 38px/1 var(--serifa);
    font-variant-numeric: lining-nums;
  }

  .claro {
    background: #fdfbfa;
    color: #2f2a40;
  }

  .lugar {
    color: var(--roxo-vivo);
    font: italic 500 22px/1.15 var(--serifa);
  }

  h3 {
    margin-top: 2px;
    font-size: clamp(33px, 8.4vw, 42px);
  }

  .texto {
    grid-column: 1 / 3;
    color: var(--tinta);
    font-size: 18px;
    line-height: 1.6;
  }
</style>
