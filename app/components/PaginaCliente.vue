<script setup lang="ts">
  function escreverPonto(x: number, y: number, raio: number): string {
    return `${(100 + x * raio).toFixed(1)} ${(100 + y * raio).toFixed(1)}`
  }

  const raios = Array.from({ length: 32 }, (_, indice) => {
    const angulo = (indice * Math.PI) / 16
    const raio = indice % 2 ? { inicio: 62, fim: 74 } : { inicio: 56, fim: 92 }
    const x = Math.cos(angulo)
    const y = Math.sin(angulo)
    return `M${escreverPonto(x, y, raio.inicio)}L${escreverPonto(x, y, raio.fim)}`
  }).join('')
</script>

<template>
  <div class="pagina">
    <div class="estrelas" aria-hidden="true" />
    <CabecalhoSite />
    <main>
      <svg class="astro" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <path :d="raios" stroke="var(--ouro)" stroke-width="1.400" />
        <circle
          cx="100"
          cy="100"
          r="46"
          fill="var(--disco)"
          stroke="var(--ouro)"
          stroke-width="2" />
        <path
          transform="rotate(-24 100 100)"
          d="M100 58A42 42 0 1 0 100 142A34 42 0 0 1 100 58Z"
          fill="#e9c37a" />
      </svg>
      <slot />
      <NuxtLink class="inicio" to="/">Voltar para a página inicial</NuxtLink>
    </main>
    <footer>
      As cartas orientam, mas não substituem médico, psicólogo, advogado ou ajuda financeira.
    </footer>
  </div>
</template>

<style scoped>
  .pagina {
    position: relative;
    min-height: 100svh;
    overflow-x: clip;
    background: radial-gradient(900px 620px at 50% 180px, #e0d3f1, var(--papel));
  }

  [data-tema='escuro'] .pagina {
    background: radial-gradient(900px 620px at 50% 180px, #5b4790, var(--papel));
  }

  .estrelas {
    position: absolute;
    inset: 0;
    max-height: 900px;
    background: url('/arte/estrelas.svg') top / cover no-repeat;
    pointer-events: none;
    mask-image:
      linear-gradient(#000 190px, transparent 230px),
      linear-gradient(
        90deg,
        #000 calc(50% - 270px),
        transparent calc(50% - 215px),
        transparent calc(50% + 215px),
        #000 calc(50% + 270px)
      );
  }

  [data-tema='claro'] .estrelas {
    filter: brightness(0.74) saturate(1.3);
  }

  main {
    position: relative;
    width: min(390px, 100% - 44px);
    margin: 0 auto;
    padding-bottom: 40px;
  }

  .astro {
    display: block;
    width: 168px;
    margin: -6px auto 10px;
  }

  .inicio {
    display: block;
    margin-top: 10px;
    padding: 12px;
    color: var(--texto);
    text-align: center;
    text-underline-offset: 3px;
  }

  footer {
    position: relative;
    max-width: 420px;
    margin: 0 auto;
    padding: 0 20px 28px;
    color: var(--texto);
    font-size: 13px;
    text-align: center;
  }

  @media (min-width: 900px) {
    .astro {
      width: 196px;
      margin-top: -34px;
    }
  }
</style>
