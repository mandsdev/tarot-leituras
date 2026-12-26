<script setup lang="ts">
  import { buscarArcano } from '~/data/arcanos'
  import { escreverPreco, precoCasal } from '~/data/precos'
  import type { DataNascimento, Matriz } from '~/utils/matriz'

  const sua = ref<DataNascimento>({ dia: '', mes: '', ano: '' })
  const outra = ref<DataNascimento>({ dia: '', mes: '', ano: '' })
  const matriz = ref<Matriz>()
  const mensagem = ref('')
  const erro = ref('')
  const mapa = ref<HTMLElement>()

  const centro = computed(() => (matriz.value ? buscarArcano(matriz.value.e) : undefined))

  function combinar(): void {
    const uma = abrirMatriz(sua.value)
    const duas = abrirMatriz(outra.value)
    if (!uma || !duas) {
      erro.value = uma
        ? 'Confere a data da outra pessoa e tenta de novo.'
        : 'Confere a sua data e tenta de novo.'
      return
    }
    erro.value = ''
    matriz.value = combinarMatrizes(uma, duas)
    mensagem.value = `Oi! Quero a leitura completa da nossa compatibilidade (${escreverPreco(precoCasal)}).\nMinha data: ${escreverData(sua.value)}\nData da outra pessoa: ${escreverData(outra.value)}`
    mapa.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
</script>

<template>
  <div class="painel">
    <div ref="mapa" class="mapa" :class="{ cheia: matriz }">
      <QuadroMatriz>
        <MatrizCasal :matriz="matriz" />
      </QuadroMatriz>
      <p v-if="!matriz" class="vazia">Coloque as duas datas para ver.</p>
    </div>
    <div class="formulario">
      <h2>Matriz de compatibilidade</h2>
      <p>Coloque a sua data e a da outra pessoa e veja o que existe entre vocês.</p>
      <form novalidate @submit.prevent="combinar">
        <CampoData id="minha" v-model="sua" titulo="Você" />
        <CampoData id="outra" v-model="outra" titulo="A outra pessoa" />
        <p v-if="erro" class="erro" role="alert">{{ erro }}</p>
        <BotaoPlaca type="submit">Ver nossa compatibilidade</BotaoPlaca>
      </form>
      <p class="valor">
        Ver o mapa de vocês é grátis. A leitura completa custa
        <strong>{{ escreverPreco(precoCasal) }}</strong>.
      </p>
    </div>
    <div v-if="centro" class="resultado" role="status">
      <ArcanoRevelado :arcano="centro" lugar="No centro de vocês dois" :texto="centro.casal" />
      <div class="convite">
        <p>Isso é só um pedacinho da história de vocês. O resto eu te conto na leitura.</p>
        <BotaoAgendar :mensagem="mensagem"
          >Agendar a leitura por {{ escreverPreco(precoCasal) }}</BotaoAgendar
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
  .cheia {
    padding-bottom: 88px;
  }

  form {
    display: grid;
    gap: 18px;
  }

  .erro {
    color: var(--erro);
    font-weight: 700;
  }

  .resultado {
    display: grid;
    gap: 28px;
    width: 100%;
    max-width: 520px;
    margin: 12px auto 0;
    padding: 32px 24px;
    border: 1px solid var(--borda);
    border-radius: 20px;
    background: var(--creme);
  }

  .convite p {
    margin-bottom: 18px;
    color: var(--texto);
    line-height: 1.55;
  }

  @media (min-width: 900px) {
    .resultado {
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
      max-width: none;
      padding: 48px;
    }
  }
</style>
