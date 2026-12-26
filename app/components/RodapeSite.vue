<template>
  <footer>
    <img class="colar" src="/arte/colar.svg" alt="" width="620" height="240" />
    <div class="ramos">
      <img src="/arte/ramo-esquerdo.webp" alt="" />
      <img src="/arte/ramo-direito.webp" alt="" />
    </div>
    <p>As cartas orientam, mas não substituem médico, psicólogo, advogado ou ajuda financeira.</p>
  </footer>
</template>

<style scoped>
  footer {
    position: relative;
    overflow-x: clip;
  }

  .colar {
    position: relative;
    width: 100%;
    max-width: 620px;
    height: auto;
    margin: -110px auto 0;
  }

  .ramos {
    display: flex;
    justify-content: space-between;
    margin: max(-14%, -90px) -22px 0;
  }

  .ramos img {
    width: min(50%, 340px);
  }

  p {
    max-width: 560px;
    margin: 0 auto;
    padding: 20px 20px 28px;
    color: var(--texto);
    font-size: 14px;
    line-height: 1.5;
    text-align: center;
  }

  @media (min-width: 1000px) {
    .ramos {
      margin-top: -190px;
    }
  }
</style>
