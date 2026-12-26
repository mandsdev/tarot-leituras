<script setup lang="ts">
  definePageMeta({ middleware: 'cliente' })
  useHead({ title: 'Entrar ou criar conta | Leituras' })

  const cliente = useCliente()
  const pedido = usePedido()
  const criando = ref(true)
  const enviando = ref(false)
  const aviso = ref('')
  const erros = ref<Erros>({})

  const dados = reactive({
    nome: '',
    telefone: '',
    nascimento: '',
    rede: 'instagram' as Rede,
    usuario: '',
    senha: '',
    aceite: false,
  })

  function trocar(novo: boolean): void {
    criando.value = novo
    aviso.value = ''
    erros.value = {}
  }

  async function focarErro(): Promise<void> {
    await nextTick()
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }

  async function enviar(): Promise<void> {
    aviso.value = ''
    erros.value = criando.value ? conferirCadastro(dados).erros : {}
    if (Object.keys(erros.value).length > 0) return focarErro()

    enviando.value = true
    try {
      cliente.value = criando.value
        ? await $fetch<Cliente>('/api/cadastro', { method: 'POST', body: dados })
        : await $fetch<Cliente>('/api/entrar', {
            method: 'POST',
            body: { telefone: dados.telefone, senha: dados.senha },
          })
      await navigateTo('/conta')
    } catch (error) {
      const resposta = lerErro(error)
      aviso.value = resposta.mensagem
      erros.value = resposta.erros
    } finally {
      enviando.value = false
    }
  }
</script>

<template>
  <PaginaCliente>
    <h1>{{ criando ? 'Entre no seu céu' : 'Que bom te ver de novo' }}</h1>
    <p class="texto">
      {{ pedido ? 'A sua leitura já está escolhida. ' : ''
      }}{{ criando ? 'Faça o seu cadastro para a gente começar.' : 'Entre para falar comigo.' }}
    </p>

    <form novalidate method="post" @submit.prevent="enviar">
      <CampoTexto
        v-if="criando"
        id="nome"
        v-model="dados.nome"
        class="inteiro"
        rotulo="Nome completo"
        autocomplete="name"
        maxlength="120"
        :erro="erros.nome" />
      <CampoTexto
        v-if="criando"
        id="nascimento"
        v-model="dados.nascimento"
        rotulo="Nascimento"
        type="date"
        autocomplete="bday"
        min="1900-01-01"
        :erro="erros.nascimento" />
      <CampoTexto
        id="telefone"
        v-model="dados.telefone"
        :class="{ inteiro: !criando }"
        rotulo="Telefone com DDD"
        type="tel"
        autocomplete="tel-national"
        placeholder="21 90000-0000"
        maxlength="20"
        :erro="erros.telefone" />

      <div v-if="criando" class="inteiro">
        <fieldset>
          <legend>Seu @ no</legend>
          <label v-for="(nome, rede) in nomesDasRedes" :key="rede">
            <input v-model="dados.rede" type="radio" name="rede" :value="rede" />
            <span>{{ nome }}</span>
          </label>
        </fieldset>
        <CampoTexto
          id="usuario"
          v-model="dados.usuario"
          :aria-label="`Seu @ do ${nomesDasRedes[dados.rede]}`"
          prefixo="@"
          autocapitalize="none"
          autocomplete="off"
          spellcheck="false"
          maxlength="31"
          :erro="erros.usuario" />
      </div>

      <CampoTexto
        id="senha"
        v-model="dados.senha"
        class="inteiro"
        :rotulo="criando ? 'Uma senha, com 8 caracteres ou mais' : 'Senha'"
        type="password"
        :autocomplete="criando ? 'new-password' : 'current-password'"
        maxlength="128"
        :erro="erros.senha" />

      <div v-if="criando" class="inteiro">
        <label class="aceite">
          <input
            id="aceite"
            v-model="dados.aceite"
            type="checkbox"
            :aria-invalid="erros.aceite ? true : undefined"
            aria-describedby="aceite-erro" />
          <span
            >Autorizo guardar os meus dados para a minha leitura e para entrar em contato comigo.
            Estou ciente de que posso apagar a minha conta quando eu quiser.</span
          >
        </label>
        <p id="aceite-erro" class="erro">{{ erros.aceite }}</p>
      </div>

      <p v-if="aviso" class="erro inteiro" role="alert">{{ aviso }}</p>
      <BotaoPlaca class="inteiro" type="submit" :disabled="enviando">{{
        enviando ? 'Só um instante...' : criando ? 'Criar minha conta' : 'Entrar'
      }}</BotaoPlaca>
    </form>

    <p class="outra">
      {{ criando ? 'Já tem conta?' : 'Ainda não tem conta?' }}
      <button type="button" @click="trocar(!criando)">
        {{ criando ? 'Entrar' : 'Criar agora' }}
      </button>
    </p>
  </PaginaCliente>
</template>

<style scoped>
  h1 {
    font-size: clamp(36px, 9.8vw, 43px);
    text-align: center;
  }

  .texto {
    margin-top: 8px;
    color: var(--texto);
    text-align: center;
  }

  form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px 18px;
    align-items: start;
    margin-top: 24px;
  }

  .inteiro {
    grid-column: 1 / 3;
  }

  fieldset {
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    float: left;
    flex: none;
    margin: 0 2px;
    padding: 0;
    color: var(--texto);
    font-size: 14px;
  }

  fieldset label {
    position: relative;
    cursor: pointer;
  }

  fieldset input {
    position: absolute;
    opacity: 0;
  }

  fieldset span {
    display: block;
    padding: 5px 9px;
    border-radius: 8px;
    color: var(--texto);
    font-size: 14px;
    font-weight: 700;
  }

  fieldset :checked + span {
    background: var(--lilas);
    color: var(--roxo);
  }

  fieldset :focus-visible + span {
    outline: 2px solid var(--roxo);
  }

  .aceite {
    display: flex;
    gap: 11px;
    color: var(--texto);
    font-size: 14px;
    line-height: 1.45;
    cursor: pointer;
  }

  .aceite input {
    flex: none;
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    margin: 1px 0 0;
    border: 1.5px solid var(--ouro);
    border-radius: 6px;
    background: none;
    appearance: none;
    cursor: pointer;
  }

  .aceite input:checked {
    background: var(--roxo);
  }

  .aceite input:checked::before {
    content: '';
    width: 14px;
    height: 14px;
    background: var(--sobre-roxo);
    clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
  }

  .erro {
    color: var(--erro);
    font-size: 15px;
  }

  .outra {
    margin-top: 14px;
    color: var(--texto);
    text-align: center;
  }

  .outra button {
    min-height: 44px;
    padding: 0 4px;
    border: 0;
    background: none;
    color: var(--roxo);
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }

  @media (max-width: 350px) {
    form > * {
      grid-column: 1 / 3;
    }
  }
</style>
