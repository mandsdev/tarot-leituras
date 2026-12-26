import type { H3Event } from 'h3'

const tentativas = new Map<string, { total: number; ate: number }>()

export function recusar(statusCode: number, mensagem: string, erros?: Erros): never {
  throw createError({ statusCode, data: { mensagem, erros } })
}

export function limitar(chave: string, maximo: number, minutos: number): void {
  const agora = Date.now()
  if (tentativas.size > 5000) {
    for (const [antiga, registro] of tentativas) {
      if (registro.ate < agora) tentativas.delete(antiga)
    }
  }
  const atual = tentativas.get(chave)
  const valida = atual !== undefined && atual.ate > agora
  const total = valida ? atual.total + 1 : 1
  tentativas.set(chave, { total, ate: valida ? atual.ate : agora + minutos * 60_000 })
  if (total > maximo) {
    recusar(429, 'Foram muitas tentativas. Espera uns minutinhos e tenta de novo.')
  }
}

export function liberar(chave: string): void {
  tentativas.delete(chave)
}

export function origem(event: H3Event): string {
  const repassado = useRuntimeConfig(event).proxy
    ? getHeader(event, 'x-forwarded-for')?.split(',').at(-1)?.trim()
    : undefined
  return repassado ?? getRequestIP(event) ?? 'desconhecida'
}
