<script setup lang="ts">
  import type { DataNascimento, Matriz } from '~/utils/matriz'

  const emit = defineEmits<{ calculada: [matriz: Matriz, data: DataNascimento] }>()

  const data = ref<DataNascimento>({ dia: '', mes: '', ano: '' })
  const erro = ref('')

  function calcular(): void {
    const matriz = abrirMatriz(data.value)
    erro.value = matriz ? '' : 'Essa data não deu certo. Confere e tenta de novo.'
    if (matriz) emit('calculada', matriz, { ...data.value })
  }
</script>

<template>
  <form novalidate @submit.prevent="calcular">
    <CampoData id="sua" v-model="data" titulo="Data de nascimento" />
    <p v-if="erro" class="erro" role="alert">{{ erro }}</p>
    <BotaoPlaca type="submit">Calcular minha matriz</BotaoPlaca>
  </form>
</template>

<style scoped>
  form {
    display: grid;
    gap: 14px;
  }

  .erro {
    color: var(--erro);
    font-weight: 700;
  }
</style>
