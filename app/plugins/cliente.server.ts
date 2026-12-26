export default defineNuxtPlugin(async () => {
  if (!useCookie('sessao').value) return
  const { cliente } = await useRequestFetch()<{ cliente: Cliente | null }>('/api/eu').catch(() => ({
    cliente: null,
  }))
  useCliente().value = cliente
})
