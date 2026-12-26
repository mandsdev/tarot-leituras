export default defineEventHandler((event) => {
  fecharSessao(event)
  return { certo: true }
})
