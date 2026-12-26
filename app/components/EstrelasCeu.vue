<template>
  <div aria-hidden="true" />
</template>

<style scoped>
  div {
    display: none;
    position: absolute;
    background: url('/arte/estrelas.svg') top / cover no-repeat;
    pointer-events: none;
    mask-image: linear-gradient(#000 60%, transparent);
  }

  [data-tema='escuro'] div {
    display: block;
  }
</style>
