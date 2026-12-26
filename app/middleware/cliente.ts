export default defineNuxtRouteMiddleware((destino) => {
  const logado = Boolean(useCliente().value)
  const certo = logado ? '/conta' : '/entrar'
  return destino.path === certo ? undefined : navigateTo(certo)
})
