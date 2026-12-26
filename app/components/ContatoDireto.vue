<script setup lang="ts">
  const numero = lerNumero()
  const link = `https://wa.me/${numero}?text=${encodeURIComponent('Oi! Vim pelo site e queria falar com você.')}`
</script>

<template>
  <a v-if="numero" :href="link" target="_blank" rel="noopener">
    Entrar em contato comigo
    <span>WhatsApp {{ escreverTelefone(limparTelefone(numero)) }}</span>
  </a>
</template>

<style scoped>
  a {
    display: block;
    margin-top: 12px;
    padding: 13px 20px;
    border: 1.5px solid var(--roxo);
    border-radius: 12px;
    color: var(--roxo);
    font-weight: 700;
    line-height: 1.4;
    text-align: center;
    text-decoration: none;
    transition: background 0.2s;
  }

  a:hover {
    background: var(--creme);
  }

  span {
    display: block;
    color: var(--texto);
    font-size: 15px;
    font-weight: 400;
  }
</style>
