<script setup lang="ts">
  const modo = useModoMatriz()

  const opcoes = [
    { id: 'pessoal', nome: 'Matriz pessoal' },
    { id: 'casal', nome: 'Compatibilidade' },
  ] as const
</script>

<template>
  <section id="matriz">
    <img class="nevoa" src="/arte/nevoa.webp" alt="" />
    <EstrelasCeu class="estrelas" />
    <div class="titulo">
      <h1>Tarot</h1>
      <svg viewBox="0 0 250 22" fill="none" aria-hidden="true">
        <path d="M0 11H108M142 11H250" stroke="var(--ouro)" stroke-width="1.300" />
        <path
          d="M125 0Q126 10 133 11Q126 12 125 22Q124 12 117 11Q124 10 125 0Z"
          fill="var(--ouro)" />
      </svg>
      <p>leituras</p>
    </div>
    <div class="troca" role="group" aria-label="Tipo de matriz">
      <button
        v-for="opcao in opcoes"
        :key="opcao.id"
        type="button"
        :aria-pressed="modo === opcao.id"
        @click="modo = opcao.id">
        {{ opcao.nome }}
      </button>
    </div>
    <MatrizPessoal v-show="modo === 'pessoal'" />
    <SecaoCompatibilidade v-show="modo === 'casal'" />
  </section>
</template>

<style scoped>
  section {
    position: relative;
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 20px 48px;
  }

  .nevoa {
    position: absolute;
    top: -90px;
    left: 50%;
    width: 100vw;
    max-width: none;
    height: calc(100% + 90px);
    transform: translateX(-50%);
    object-fit: cover;
    opacity: 0.85;
    pointer-events: none;
    mask-image: linear-gradient(#000 65%, transparent 96%);
  }

  [data-tema='escuro'] .nevoa {
    opacity: 0.3;
  }

  .estrelas {
    top: -90px;
    left: 50%;
    width: 100vw;
    height: 560px;
    transform: translateX(-50%);
  }

  .titulo {
    position: relative;
    text-align: center;
  }

  h1 {
    font: 600 clamp(78px, 19vw, 112px)/0.95 var(--serifa);
    letter-spacing: 0.01em;
  }

  .titulo svg {
    display: block;
    width: min(62%, 290px);
    margin: 6px auto 0;
  }

  .titulo p {
    color: var(--roxo-vivo);
    font: italic 500 clamp(40px, 9.6vw, 52px)/1 var(--serifa);
  }

  .troca {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
    width: 100%;
    max-width: 400px;
    margin: 26px auto 24px;
    padding: 4px;
    border: 1px solid var(--borda);
    border-radius: 14px;
    background: var(--creme);
  }

  .troca button {
    min-height: 46px;
    padding: 8px 6px;
    border: 0;
    border-radius: 10px;
    outline: 0;
    background: none;
    color: var(--texto);
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition:
      background 0.2s,
      color 0.2s;
  }

  .troca button:hover,
  .troca button:focus-visible {
    background: var(--lilas-claro);
  }

  .troca button[aria-pressed='true'] {
    background: var(--roxo);
    color: var(--sobre-roxo);
  }

  @media (min-width: 900px) {
    section {
      padding: 0 40px 60px;
    }

    .troca {
      margin: 32px auto 36px;
    }
  }
</style>
