<script setup lang="ts">
  const aberto = ref(false)
  const modo = useModoMatriz()
  const cliente = useCliente()
  const { tema, escolher, trocar } = useTema()
  const rota = useRoute()

  const modos = [
    { id: 'claro', nome: 'Modo normal' },
    { id: 'escuro', nome: 'Modo escuro' },
  ] as const

  function irAoInicio(): void {
    aberto.value = false
    if (rota.path === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function abrir(novo: 'pessoal' | 'casal'): void {
    modo.value = novo
    aberto.value = false
  }
</script>

<template>
  <header @keydown.esc="aberto = false">
    <button
      type="button"
      :aria-expanded="aberto"
      aria-controls="menu"
      :aria-label="aberto ? 'Fechar menu' : 'Abrir menu'"
      @click="aberto = !aberto">
      <svg viewBox="0 0 30 22" fill="none" aria-hidden="true">
        <path :d="aberto ? 'M5 1L25 21M25 1L5 21' : 'M2 4H28M2 11H20M2 18H28'" />
      </svg>
    </button>
    <button
      type="button"
      :title="tema === 'claro' ? 'Modo escuro' : 'Modo claro'"
      :aria-label="tema === 'claro' ? 'Mudar para o modo escuro' : 'Mudar para o modo claro'"
      @click="trocar">
      <img v-if="tema === 'claro'" src="/arte/lua.svg" alt="" width="42" height="42" />
      <svg v-else class="sol" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <circle cx="21" cy="21" r="8" />
        <path
          d="M21 3V9M21 33V39M3 21H9M33 21H39M8.300 8.300L12.500 12.500M29.500 29.500L33.700 33.700M33.700 8.300L29.500 12.500M12.500 29.500L8.300 33.700" />
      </svg>
    </button>
    <nav v-show="aberto" id="menu" aria-label="Principal">
      <NuxtLink to="/" @click="irAoInicio">Início</NuxtLink>
      <a href="/#matriz" @click="abrir('pessoal')">Matriz pessoal</a>
      <a href="/#matriz" @click="abrir('casal')">Matriz de compatibilidade</a>
      <a href="/#tiragens" @click="aberto = false">Tiragens e métodos</a>
      <NuxtLink :to="cliente ? '/conta' : '/entrar'" @click="aberto = false">{{
        cliente ? 'Minha conta' : 'Entrar ou criar conta'
      }}</NuxtLink>
      <div class="modos" role="group" aria-label="Aparência do site">
        <button
          v-for="opcao in modos"
          :key="opcao.id"
          type="button"
          :aria-pressed="tema === opcao.id"
          @click="escolher(opcao.id)">
          {{ opcao.nome }}
        </button>
      </div>
    </nav>
  </header>
</template>

<style scoped>
  header {
    position: relative;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1180px;
    margin: 0 auto;
    padding: 14px 12px 0;
  }

  button {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  button svg {
    width: 30px;
    stroke: var(--tinta);
    stroke-width: 2;
    stroke-linecap: round;
  }

  button .sol {
    width: 38px;
    stroke: var(--ouro);
  }

  nav {
    position: absolute;
    top: 64px;
    left: 20px;
    width: min(290px, calc(100vw - 40px));
    padding: 10px;
    border: 1px solid var(--borda);
    border-radius: 16px;
    background: var(--creme);
    box-shadow: 0 14px 34px #5f4c8c33;
  }

  nav a {
    display: block;
    padding: 10px 12px;
    border-radius: 8px;
    line-height: 24px;
    color: var(--tinta);
    font-weight: 700;
    text-decoration: none;
  }

  .modos {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
    margin-top: 10px;
    padding: 4px;
    border: 1px solid var(--borda);
    border-radius: 12px;
  }

  .modos button {
    width: auto;
    height: 40px;
    border-radius: 8px;
    font-size: 15px;
    white-space: nowrap;
  }

  .modos button:hover {
    background: var(--lilas-claro);
  }

  .modos button[aria-pressed='true'] {
    background: var(--roxo);
    color: var(--sobre-roxo);
    font-weight: 700;
  }

  nav a:hover {
    background: var(--lilas-claro);
  }

  @media (min-width: 900px) {
    header {
      padding: 22px 32px 0;
    }

    nav {
      left: 40px;
    }
  }
</style>
