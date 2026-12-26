<script setup lang="ts">
  import { buscarArcano } from '~/data/arcanos'
  import { escreverPreco, precoMatriz } from '~/data/precos'
  import type { Matriz } from '~/utils/matriz'

  const props = defineProps<{ matriz: Matriz; nascimento: string }>()

  const centro = computed(() => buscarArcano(props.matriz.e))
  const amor = computed(() => buscarArcano(props.matriz.amor))
  const mensagem = computed(
    () =>
      `Oi! Quero a leitura completa da minha matriz do destino (${escreverPreco(precoMatriz)}).\nNasci em ${props.nascimento}.`,
  )

  const perguntas = [
    'Quem combina com você de verdade',
    'Por que certas histórias se repetem',
    'O que esperar do seu próximo amor',
  ]
</script>

<template>
  <div class="resultado" role="status">
    <ArcanoRevelado :arcano="centro" lugar="No centro da sua matriz" :texto="centro.previa" />
    <div class="amor">
      <ArcanoRevelado :arcano="amor" lugar="No seu canal do amor" :texto="amor.amor" claro />
      <p class="mais">Tem muito mais sobre o seu par amoroso:</p>
      <ul>
        <li v-for="pergunta in perguntas" :key="pergunta">{{ pergunta }}</li>
      </ul>
    </div>
    <BotaoAgendar class="agendar" :mensagem="mensagem"
      >Agendar a leitura por {{ escreverPreco(precoMatriz) }}</BotaoAgendar
    >
  </div>
</template>

<style scoped>
  .resultado {
    position: relative;
    display: grid;
    gap: 32px;
    width: 100%;
    max-width: 520px;
    margin: 12px auto 0;
    padding: 32px 24px;
    border: 1px solid var(--borda);
    border-radius: 20px;
    background: var(--creme);
  }

  .amor {
    padding-top: 32px;
    border-top: 1px solid var(--borda);
  }

  .mais {
    margin-top: 20px;
    font-weight: 700;
  }

  ul {
    display: grid;
    gap: 10px;
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
  }

  li {
    position: relative;
    padding-left: 28px;
    color: var(--texto);
    line-height: 1.45;
  }

  li::before {
    content: '';
    position: absolute;
    top: 3px;
    left: 0;
    width: 16px;
    height: 16px;
    background: var(--ouro);
    clip-path: polygon(50% 0, 59% 41%, 100% 50%, 59% 59%, 50% 100%, 41% 59%, 0 50%, 41% 41%);
  }

  @media (min-width: 900px) {
    .resultado {
      grid-template-columns: 1fr 1fr;
      gap: 40px 64px;
      max-width: none;
      padding: 48px;
    }

    .amor {
      padding: 0 0 0 64px;
      border-top: 0;
      border-left: 1px solid var(--borda);
    }

    .agendar {
      grid-column: 1 / 3;
      width: 100%;
      max-width: 440px;
      margin: 0 auto;
    }
  }
</style>
