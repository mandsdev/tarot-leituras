export type Rede = 'instagram' | 'tiktok'

export interface Cliente {
  nome: string
  telefone: string
  nascimento: string
  rede: Rede
  usuario: string
}

export interface Cadastro extends Cliente {
  senha: string
  aceite: boolean
}

export const nomesDasRedes: Record<Rede, string> = { instagram: 'Instagram', tiktok: 'TikTok' }

export function lerTexto(valor: unknown): string {
  return typeof valor === 'string' ? valor : ''
}

export function limparTelefone(valor: unknown): string {
  const numeros = lerTexto(valor).replaceAll(/\D/gu, '')
  return /^55\d{10,11}$/u.test(numeros) ? numeros.slice(2) : numeros
}

export function telefoneValido(telefone: string): boolean {
  return /^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/u.test(telefone)
}

export function escreverTelefone(telefone: string): string {
  return telefone.replace(
    /^(?<ddd>\d{2})(?<inicio>\d{4,5})(?<fim>\d{4})$/u,
    '($<ddd>) $<inicio>-$<fim>',
  )
}

export function limparUsuario(valor: unknown): string {
  return lerTexto(valor).trim().replace(/^@+/u, '').toLowerCase()
}

export function escreverNascimento(nascimento: string): string {
  return nascimento.split('-').toReversed().join('/')
}

function nomeValido(nome: string): boolean {
  const partes = nome.split(' ')
  return (
    nome.length <= 120 &&
    partes.length > 1 &&
    /^\p{L}/u.test(nome) &&
    partes.every((parte) => /^[\p{L}'’.-]+$/u.test(parte))
  )
}

function nascimentoValido(valor: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(valor) || valor < '1900-01-01') return false
  const data = new Date(`${valor}T00:00:00Z`)
  return (
    !Number.isNaN(data.getTime()) &&
    data.toISOString().startsWith(valor) &&
    data.getTime() <= Date.now()
  )
}

export type Erros = Partial<Record<keyof Cadastro, string>>

export function conferirCadastro(entrada: Partial<Record<keyof Cadastro, unknown>>): {
  dados: Cadastro
  erros: Erros
} {
  const dados: Cadastro = {
    nome: lerTexto(entrada.nome).trim().replaceAll(/\s+/gu, ' '),
    telefone: limparTelefone(entrada.telefone),
    nascimento: lerTexto(entrada.nascimento),
    rede: entrada.rede === 'tiktok' ? 'tiktok' : 'instagram',
    usuario: limparUsuario(entrada.usuario),
    senha: lerTexto(entrada.senha),
    aceite: entrada.aceite === true,
  }
  const erros: Erros = {}
  if (!nomeValido(dados.nome)) erros.nome = 'Coloque o seu nome e sobrenome.'
  if (!telefoneValido(dados.telefone)) erros.telefone = 'Confere o número. Precisa ter o DDD.'
  if (!nascimentoValido(dados.nascimento)) {
    erros.nascimento = 'Essa data não deu certo. Confere e tenta de novo.'
  }
  if (!/^[a-z0-9._]{2,30}$/u.test(dados.usuario)) {
    erros.usuario = 'Coloque só o seu @, sem espaço.'
  }
  if (dados.senha.length < 8 || dados.senha.length > 128) {
    erros.senha = 'A senha precisa ter pelo menos 8 caracteres.'
  }
  if (!dados.aceite) erros.aceite = 'Preciso da sua permissão para guardar os seus dados.'
  return { dados, erros }
}
