<script setup lang="ts">
  definePageMeta({ middleware: 'cliente' })
  useHead({ title: 'Minha conta | Leituras' })

  const cliente = useCliente()
  const pedido = usePedido()
  const criarLink = useContato()
  const apagando = ref(false)
  const senha = ref('')
  const aviso = ref('')

  const primeiroNome = computed(() => cliente.value?.nome.split(' ')[0])
  const mensagem = computed(() => pedido.value || 'Oi! Quero saber mais sobre as leituras.')
  const link = computed(() => criarLink(mensagem.value))

  const lista = computed(() => {
    const c = cliente.value
    if (!c) return []
    return [
      ['Nome', c.nome],
      ['Telefone', escreverTelefone(c.telefone)],
      ['Nascimento', escreverNascimento(c.nascimento)],
      [nomesDasRedes[c.rede], `@${c.usuario}`],
    ]
  })

  async function terminar(): Promise<void> {
    pedido.value = ''
    await navigateTo('/')
    cliente.value = null
  }

  async function sair(): Promise<void> {
    try {
      await $fetch('/api/sair', { method: 'POST' })
      await terminar()
    } catch (error) {
      aviso.value = lerErro(error).mensagem
    }
  }

  async function apagar(): Promise<void> {
    aviso.value = ''
    try {
      await $fetch('/api/conta', { method: 'DELETE', body: { senha: senha.value } })
      await terminar()
    } catch (error) {
      aviso.value = lerErro(error).mensagem
    }
  }
</script>

<template>
  <PaginaCliente>
    <h1>Oi, {{ primeiroNome }}!</h1>
    <template v-if="pedido">
      <p class="texto">Esta é a leitura que você escolheu:</p>
      <p class="pedido">{{ pedido }}</p>
    </template>
    <p v-else class="texto">
      Se quiser tirar uma dúvida antes de escolher a sua leitura, pode me chamar.
    </p>

    <BotaoPlaca v-if="link" :href="link">Falar comigo no WhatsApp</BotaoPlaca>
    <p v-else class="breve" role="status">
      O agendamento abre em breve. O seu cadastro já está guardado.
    </p>
    <NuxtLink class="escolher" to="/#tiragens">{{
      pedido ? 'Escolher outra leitura' : 'Ver as leituras'
    }}</NuxtLink>

    <h2>Seus dados</h2>
    <dl>
      <div v-for="[nome, valor] in lista" :key="nome">
        <dt>{{ nome }}</dt>
        <dd>{{ valor }}</dd>
      </div>
    </dl>

    <p v-if="aviso" class="erro" role="alert">{{ aviso }}</p>
    <form v-if="apagando" @submit.prevent="apagar">
      <p>
        Os seus dados vão ser apagados e não dá para desfazer. Coloque a sua senha para confirmar.
      </p>
      <CampoTexto
        id="senha-apagar"
        v-model="senha"
        rotulo="Senha"
        type="password"
        autocomplete="current-password"
        maxlength="128" />
      <div class="acoes">
        <button type="submit" class="perigo">Apagar de vez</button>
        <button type="button" @click="apagando = false">Deixa como está</button>
      </div>
    </form>
    <div v-else class="acoes">
      <button type="button" @click="sair">Sair</button>
      <button type="button" @click="apagando = true">Apagar minha conta</button>
    </div>
  </PaginaCliente>
</template>

<style scoped>
  h1 {
    text-align: center;
    font-size: 38px;
    overflow-wrap: anywhere;
  }

  h2 {
    margin: 22px 0 8px;
    font-size: 26px;
  }

  .texto {
    margin: 10px 0 20px;
    color: var(--texto);
    text-align: center;
  }

  .pedido,
  .breve {
    margin-bottom: 20px;
    padding: 16px 18px;
    border-radius: 12px;
    background: var(--lilas-claro);
    white-space: pre-line;
  }

  .escolher {
    display: block;
    margin-top: 8px;
    padding: 12px;
    color: var(--roxo);
    font-weight: 700;
    text-align: center;
  }

  dl {
    margin: 0;
  }

  dl div {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 0;
    border-top: 1px solid var(--borda);
  }

  dt {
    color: var(--texto);
  }

  dd {
    margin: 0;
    font-weight: 700;
    text-align: right;
    overflow-wrap: anywhere;
  }

  form {
    display: grid;
    gap: 14px;
    margin-top: 20px;
  }

  .acoes {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 16px;
  }

  .acoes button {
    min-height: 46px;
    padding: 10px 18px;
    border: 1px solid var(--borda-lilas);
    border-radius: 12px;
    background: none;
    cursor: pointer;
  }

  .acoes .perigo {
    border-color: var(--erro);
    color: var(--erro);
    font-weight: 700;
  }

  .erro {
    margin-top: 16px;
    color: var(--erro);
  }
</style>
