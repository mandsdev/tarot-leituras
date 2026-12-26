<script setup lang="ts">
  import { baralhos } from '~/data/baralhos'
  import type { Baralho, Metodo } from '~/data/baralhos'
  import { escreverPreco } from '~/data/precos'

  const [primeiro] = baralhos
  const baralho = ref<Baralho>(primeiro)
  const metodo = ref<Metodo>(baralho.value.metodos[0])

  watch(baralho, ({ metodos: [novo] }) => {
    metodo.value = novo
  })

  const mensagem = computed(
    () =>
      `Oi! Quero agendar uma leitura.\nBaralho: ${baralho.value.nome}\nMétodo: ${metodo.value.nome} (${escreverPreco(metodo.value.preco)})`,
  )
</script>

<template>
  <section id="tiragens">
    <img class="nevoa" src="/arte/nevoa.webp" alt="" />
    <div class="conteudo">
      <div class="lado">
        <h2>Tiragens e métodos</h2>
        <p>Escolha o baralho, o método e pergunte o que o seu coração quer saber.</p>
        <fieldset class="baralhos">
          <legend>Escolha o baralho</legend>
          <label v-for="opcao in baralhos" :key="opcao.id">
            <input
              :id="`baralho-${opcao.id}`"
              v-model="baralho"
              type="radio"
              name="baralho"
              :value="opcao" />
            <strong>{{ opcao.nome }}</strong>
            <span>{{ opcao.resumo }}</span>
          </label>
        </fieldset>
        <LequeCartas class="leque" :cartas="baralho.leque" />
      </div>
      <div>
        <fieldset class="metodos">
          <legend>Escolha o método</legend>
          <label v-for="opcao in baralho.metodos" :key="opcao.id">
            <input
              :id="`metodo-${opcao.id}`"
              v-model="metodo"
              type="radio"
              name="metodo"
              :value="opcao" />
            <MetodoDesenho :metodo="opcao" :verso="baralho.verso" />
            <span class="info">
              <strong>{{ opcao.nome }}</strong>
              <b>{{
                opcao.quantidade ?? `${opcao.cartas} ${opcao.cartas === 1 ? 'carta' : 'cartas'}`
              }}</b>
              <span>{{ opcao.descricao }}</span>
            </span>
            <span class="preco">{{ escreverPreco(opcao.preco) }}</span>
          </label>
        </fieldset>
        <BotaoAgendar class="agendar" :mensagem="mensagem" />
      </div>
    </div>
  </section>
</template>

<style scoped>
  section {
    position: relative;
    padding: 96px 0 150px;
    background: linear-gradient(
      transparent,
      var(--lilas-claro) 150px,
      var(--lilas) 420px,
      var(--lilas) calc(100% - 420px),
      var(--lilas-claro) calc(100% - 150px),
      transparent
    );
  }

  .nevoa {
    position: absolute;
    top: -40px;
    left: 0;
    width: 100%;
    height: 420px;
    object-fit: cover;
    object-position: top;
    opacity: 0.75;
    pointer-events: none;
    mask-image: linear-gradient(transparent, #000 30%, #000 60%, transparent);
  }

  [data-tema='escuro'] .nevoa {
    opacity: 0.25;
  }

  .conteudo {
    position: relative;
    display: grid;
    gap: 40px;
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .lado > p {
    margin: 16px 0 30px;
    color: var(--texto);
    font-size: 18px;
    line-height: 1.55;
  }

  fieldset {
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: 12px;
    padding: 0;
    font-weight: 700;
  }

  label {
    position: relative;
    cursor: pointer;
  }

  input {
    position: absolute;
    opacity: 0;
  }

  .baralhos {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 26px;
  }

  .baralhos label {
    padding: 12px 14px;
    border: 1.5px solid var(--borda-lilas);
    border-radius: 12px;
    background: color-mix(in srgb, var(--creme) 67%, transparent);
  }

  .baralhos strong,
  .baralhos span {
    display: block;
  }

  .baralhos strong {
    font: 700 22px/1.05 var(--serifa);
  }

  .baralhos span {
    margin-top: 4px;
    color: var(--texto);
    font-size: 14px;
  }

  .metodos {
    margin-bottom: 24px;
  }

  .metodos label {
    display: grid;
    grid-template-columns: clamp(84px, 25vw, 118px) 1fr auto;
    gap: 16px;
    align-items: center;
    margin-bottom: 12px;
    padding: 14px 18px 14px 14px;
    border: 1.5px solid var(--borda-lilas);
    border-radius: 12px;
    transition:
      background 0.2s,
      border-color 0.2s;
  }

  label:hover {
    border-color: var(--ouro);
  }

  label:has(:checked) {
    border-color: var(--ouro);
    background: var(--creme);
    box-shadow: inset 0 0 0 1px var(--ouro);
  }

  label:has(:focus-visible) {
    outline: 3px solid var(--roxo-vivo);
    outline-offset: 2px;
  }

  .info > * {
    display: block;
  }

  .info strong {
    font: 700 26px/1.05 var(--serifa);
  }

  .info b {
    margin: 5px 0 4px;
    color: var(--detalhe);
    font-size: 14px;
  }

  .info span {
    color: var(--texto);
    font-size: 15px;
    line-height: 1.4;
  }

  .preco {
    color: var(--roxo);
    font: 700 26px/1 var(--serifa);
    font-variant-numeric: lining-nums;
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    .metodos label {
      grid-template-columns: clamp(84px, 25vw, 118px) 1fr;
      row-gap: 6px;
    }

    .metodos svg {
      grid-row: 1 / 3;
    }

    .info {
      align-self: end;
    }

    .preco {
      align-self: start;
    }
  }

  @media (min-width: 900px) {
    .conteudo {
      padding: 0 40px;
    }

    .lado {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr auto auto 1fr;
      column-gap: 72px;
    }

    .lado h2 {
      align-self: end;
    }

    .baralhos {
      align-self: start;
      margin-bottom: 0;
    }

    .leque {
      grid-area: 1 / 2 / 5 / 3;
    }

    .metodos {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px 20px;
      margin-bottom: 32px;
    }

    .metodos label {
      margin-bottom: 0;
    }

    .metodos label:last-child:nth-of-type(odd) {
      grid-column: 1 / 3;
    }

    .agendar {
      max-width: 440px;
      margin: 0 auto;
    }
  }
</style>
