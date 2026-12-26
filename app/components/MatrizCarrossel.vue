<script setup lang="ts">
  import { buscarArcano } from '~/data/arcanos'
  import type { Matriz } from '~/utils/matriz'

  const props = defineProps<{ matriz?: Matriz }>()

  const trilho = ref<HTMLElement>()
  const atual = ref(0)

  const posicoes = computed(() => {
    const m = props.matriz
    if (!m) return []
    return [
      { titulo: 'Personalidade', origem: 'O dia em que você nasceu', arcano: buscarArcano(m.a) },
      { titulo: 'Talentos', origem: 'O mês em que você nasceu', arcano: buscarArcano(m.b) },
      {
        titulo: 'Vida material',
        origem: 'A soma do ano em que você nasceu',
        arcano: buscarArcano(m.c),
      },
      { titulo: 'Sua essência', origem: 'O centro da matriz', arcano: buscarArcano(m.e) },
    ]
  })

  const rotulos = computed(() => ['Mapa', ...posicoes.value.map((posicao) => posicao.titulo)])

  function irPara(indice: number): void {
    const destino = Math.min(Math.max(indice, 0), rotulos.value.length - 1)
    trilho.value?.scrollTo({ left: destino * trilho.value.clientWidth, behavior: 'smooth' })
  }

  function aoRolar(): void {
    if (!trilho.value) return
    atual.value = Math.round(trilho.value.scrollLeft / trilho.value.clientWidth)
  }

  defineExpose({ irPara })
</script>

<template>
  <div class="carrossel">
    <QuadroMatriz>
      <div
        ref="trilho"
        class="trilho"
        tabindex="0"
        role="group"
        aria-label="Sua matriz em detalhes"
        @scroll.passive="aoRolar"
        @keydown.left.prevent="irPara(atual - 1)"
        @keydown.right.prevent="irPara(atual + 1)">
        <div class="slide">
          <MatrizMapa :matriz="matriz" />
        </div>
        <div v-for="posicao in posicoes" :key="posicao.titulo" class="slide detalhe">
          <h3>{{ posicao.titulo }}</h3>
          <p>{{ posicao.origem }}</p>
          <div class="carta">
            <img
              :src="posicao.arcano.imagem ?? '/cartas/verso.webp'"
              alt=""
              width="600"
              height="1000" />
          </div>
          <strong>{{ posicao.arcano.numero }} · {{ posicao.arcano.nome }}</strong>
        </div>
      </div>
    </QuadroMatriz>
    <div v-if="matriz" class="pontos">
      <button
        v-for="(rotulo, indice) in rotulos"
        :key="rotulo"
        type="button"
        :aria-label="`Ver ${rotulo}`"
        :aria-current="atual === indice"
        @click="irPara(indice)" />
    </div>
  </div>
</template>

<style scoped>
  .trilho {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    border-radius: 19px;
  }

  .trilho::-webkit-scrollbar {
    display: none;
  }

  .slide {
    flex: 0 0 100%;
    scroll-snap-align: start;
    padding: 3.5% 3.5% 21%;
  }

  .detalhe {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .detalhe h3 {
    font-size: clamp(28px, 7vw, 40px);
  }

  .detalhe p {
    color: var(--texto);
  }

  .carta {
    width: 38%;
    margin: 14px 0 10px;
    filter: drop-shadow(0 8px 12px #2f2a4038);
  }

  @media (max-width: 360px) {
    .carta {
      width: 28%;
      margin: 8px 0;
    }
  }

  .carta img {
    height: auto;
  }

  .detalhe strong {
    font: 700 26px/1.1 var(--serifa);
    font-variant-numeric: lining-nums;
  }

  .pontos {
    display: flex;
    justify-content: center;
    margin-top: 44px;
  }

  .pontos button {
    display: grid;
    place-items: center;
    width: 32px;
    height: 44px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  .pontos button::before {
    content: '';
    width: 9px;
    height: 9px;
    border-radius: 9px;
    background: var(--borda-lilas);
    transition:
      width 0.25s,
      background 0.25s;
  }

  .pontos button[aria-current='true']::before {
    width: 26px;
    background: var(--roxo-vivo);
  }
</style>
