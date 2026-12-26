export default defineEventHandler(async (event) => {
  const cliente = buscarSessao(event)
  if (!cliente) recusar(401, 'Entre na sua conta de novo.')
  limitar(`apagar:${cliente.id}`, 8, 15)

  const corpo = await lerCorpo(event)
  const certa = await senhaConfere(lerTexto(corpo.senha).slice(0, 128), cliente.senha)
  if (!certa) recusar(401, 'A senha não confere.')

  apagarCliente(cliente.id)
  fecharSessao(event)
  return { certo: true }
})
