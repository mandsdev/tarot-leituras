<script setup lang="ts">
  import type { Metodo } from '~/data/baralhos'

  const props = defineProps<{ metodo: Metodo; verso: string }>()

  const caixa = computed(() => {
    const larguras = props.metodo.posicoes.map((posicao) => Math.abs(posicao.x))
    const alturas = props.metodo.posicoes.map((posicao) => Math.abs(posicao.y))
    const x = Math.max(...larguras) + 14
    const y = Math.max(...alturas) + 21
    return `${-x} ${-y} ${x * 2} ${y * 2}`
  })
</script>

<template>
  <svg :class="{ fechadas: !metodo.imagens }" :viewBox="caixa" aria-hidden="true">
    <g
      v-for="(posicao, indice) in metodo.posicoes"
      :key="indice"
      :transform="`translate(${posicao.x} ${posicao.y}) rotate(${posicao.giro ?? 0})`">
      <rect x="-10.300" y="-17" width="21" height="35" rx="1.800" fill="#2f2a40" opacity=".22" />
      <image
        :href="metodo.imagens?.[indice] ?? `${verso}-mini.webp`"
        x="-10.500"
        y="-17.500"
        width="21"
        height="35" />
    </g>
  </svg>
</template>

<style scoped>
  svg {
    display: block;
    width: 100%;
    height: 124px;
  }

  [data-tema='escuro'] .fechadas {
    filter: brightness(1.35) saturate(1.1);
  }
</style>
