export default defineEventHandler((event) => {
  const cliente = buscarSessao(event)
  return { cliente: cliente ? mostrarCliente(cliente) : null }
})
