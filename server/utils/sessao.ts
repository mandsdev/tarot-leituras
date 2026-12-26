import { createHash, randomBytes } from 'node:crypto'

import type { H3Event } from 'h3'

const cookie = 'sessao'
const duracao = 60 * 60 * 24 * 30

function resumir(codigo: string): string {
  return createHash('sha256').update(codigo).digest('hex')
}

export function abrirSessao(event: H3Event, clienteId: number): void {
  const codigo = randomBytes(32).toString('base64url')
  const agora = Date.now()
  const banco = usarBanco()
  banco.prepare('DELETE FROM sessoes WHERE expira_em < ?').run(agora)
  banco
    .prepare('INSERT INTO sessoes (codigo, cliente_id, expira_em) VALUES (?, ?, ?)')
    .run(resumir(codigo), clienteId, agora + duracao * 1000)
  setCookie(event, cookie, codigo, {
    httpOnly: true,
    sameSite: 'lax',
    secure: !import.meta.dev && getRequestProtocol(event) === 'https',
    path: '/',
    maxAge: duracao,
  })
}

export function fecharSessao(event: H3Event): void {
  const codigo = getCookie(event, cookie)
  if (codigo) usarBanco().prepare('DELETE FROM sessoes WHERE codigo = ?').run(resumir(codigo))
  deleteCookie(event, cookie, { path: '/' })
}

export function buscarSessao(event: H3Event): ClienteGuardado | undefined {
  const codigo = getCookie(event, cookie)
  return codigo ? buscarPorSessao(resumir(codigo)) : undefined
}
