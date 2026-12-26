<script setup lang="ts">
  import { escreverPreco, precoMatriz } from '~/data/precos'
  import type { DataNascimento, Matriz } from '~/utils/matriz'

  const matriz = ref<Matriz>()
  const nascimento = ref('')
  const carrossel = ref<{ irPara: (indice: number) => void }>()
  const mapa = ref<HTMLElement>()

  function mostrar(nova: Matriz, data: DataNascimento): void {
    matriz.value = nova
    nascimento.value = escreverData(data)
    carrossel.value?.irPara(0)
    mapa.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
</script>

<template>
  <div class="painel">
    <div ref="mapa" class="mapa">
      <MatrizCarrossel ref="carrossel" :matriz="matriz" />
      <p v-if="!matriz" class="vazia">Coloque a sua data para ver.</p>
    </div>
    <div class="formulario">
      <h2>Leitura de matriz do destino</h2>
      <p>O dia, o mês e o ano em que você nasceu dizem muito sobre você.</p>
      <MatrizFormulario @calculada="mostrar" />
      <p class="valor">
        Ver o seu mapa é grátis. A leitura completa custa
        <strong>{{ escreverPreco(precoMatriz) }}</strong>.
      </p>
    </div>
    <MatrizResultado v-if="matriz" class="resultado" :matriz="matriz" :nascimento="nascimento" />
  </div>
</template>
