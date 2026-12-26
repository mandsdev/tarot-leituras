export default defineEventHandler(async (event) => {
  const corpo = await lerCorpo(event)
  const telefone = limparTelefone(corpo.telefone)
  limitar(`entrar:${origem(event)}`, 60, 15)
  limitar(`entrar:${telefone}`, 8, 15)

  const cliente = buscarPorTelefone(telefone)
  const certa = await senhaConfere(lerTexto(corpo.senha).slice(0, 128), cliente?.senha)
  if (!certa || !cliente) recusar(401, 'Telefone ou senha não conferem.')

  liberar(`entrar:${telefone}`)
  abrirSessao(event, cliente.id)
  return mostrarCliente(cliente)
})
