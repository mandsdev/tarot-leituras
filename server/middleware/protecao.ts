const tamanhoMaximo = 10_000

function mesmoSite(endereco: string, host: string): boolean {
  return URL.canParse(endereco) && new URL(endereco).host === host
}

export default defineEventHandler((event) => {
  if (!event.path.startsWith('/api/')) return
  setHeader(event, 'Cache-Control', 'no-store')
  if (event.method === 'GET' || event.method === 'HEAD') return

  const site = getHeader(event, 'origin')
  if (
    site &&
    !mesmoSite(site, getRequestHost(event, { xForwardedHost: useRuntimeConfig(event).proxy }))
  ) {
    recusar(403, 'Esse pedido não veio do site.')
  }
  if (
    getHeader(event, 'transfer-encoding') ||
    Number(getHeader(event, 'content-length') ?? 0) > tamanhoMaximo
  ) {
    setHeader(event, 'Connection', 'close')
    recusar(413, 'Os dados enviados são grandes demais.')
  }
})
