const repetido = 'Esse telefone já tem cadastro. Tenta entrar com a sua senha.'

export default defineEventHandler(async (event) => {
  limitar(`cadastro:${origem(event)}`, 20, 60)
  const { dados, erros } = conferirCadastro(await lerCorpo(event))
  if (Object.keys(erros).length > 0) {
    recusar(422, 'Faltou alguma coisa. Confere os campos marcados.', erros)
  }
  if (buscarPorTelefone(dados.telefone)) recusar(409, repetido)

  const id = guardarCliente(dados, await protegerSenha(dados.senha))
  if (id === undefined) recusar(409, repetido)

  abrirSessao(event, id)
  setResponseStatus(event, 201)
  return mostrarCliente(dados)
})
