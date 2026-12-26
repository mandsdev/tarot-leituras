import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import type { ScryptOptions } from 'node:crypto'
import { promisify } from 'node:util'

const opcoes = { N: 32_768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }
const embaralhar = promisify<string, Buffer, number, ScryptOptions, Buffer>(scrypt)
const saidaVazia = '0'

function derivar(senha: string, sal: Buffer): Promise<Buffer> {
  return embaralhar(senha.normalize('NFKC'), sal, 32, opcoes)
}

export async function protegerSenha(senha: string): Promise<string> {
  const sal = randomBytes(16)
  const chave = await derivar(senha, sal)
  return `${sal.toString('hex')}:${chave.toString('hex')}`
}

export async function senhaConfere(senha: string, guardada?: string): Promise<boolean> {
  const [sal = '', chave = ''] = (guardada ?? '').split(':')
  const calculada = await derivar(senha, Buffer.from(sal.padEnd(32, saidaVazia), 'hex'))
  const esperada = Buffer.from(chave.padEnd(64, saidaVazia), 'hex')
  return timingSafeEqual(calculada, esperada) && guardada !== undefined
}
