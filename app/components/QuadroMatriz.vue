<template>
  <div class="quadro">
    <img class="canto" src="/arte/canto.svg" alt="" />
    <img class="canto direito" src="/arte/canto.svg" alt="" />
    <slot />
    <img class="ramo esquerdo" src="/arte/ramo-esquerdo.webp" alt="" />
    <img class="ramo direita" src="/arte/ramo-direito.webp" alt="" />
  </div>
</template>

<style scoped>
  .quadro {
    position: relative;
    border: 2px solid var(--ouro);
    border-radius: 21px;
    background: var(--creme);
    box-shadow: 0 14px 34px #5f4c8c22;
  }

  .canto {
    position: absolute;
    top: 1%;
    left: 1.5%;
    width: 23%;
    pointer-events: none;
  }

  [data-tema='escuro'] .canto {
    filter: brightness(1.4);
  }

  [data-tema='escuro'] .quadro {
    background: radial-gradient(circle at 50% 42%, #4d3d88, #3a2c6b 75%);
  }

  .canto.direito {
    right: 1.5%;
    left: auto;
    transform: scaleX(-1);
  }

  .ramo {
    position: absolute;
    bottom: -9%;
    z-index: 1;
    pointer-events: none;
  }

  .esquerdo {
    left: -6%;
    width: 46%;
  }

  .direita {
    right: -6%;
    width: 40%;
  }
</style>
