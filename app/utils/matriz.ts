export interface Matriz {
  a: number
  b: number
  c: number
  d: number
  e: number
  f: number
  g: number
  h: number
  i: number
  aInterno: number
  bInterno: number
  cInterno: number
  dInterno: number
  aMeio: number
  bMeio: number
  cMeio: number
  dMeio: number
  canal: number
  amor: number
  dinheiro: number
}

export function reduzir(valor: number): number {
  if (valor <= 22) return valor
  const soma = String(valor)
    .split('')
    .reduce((total, digito) => total + Number(digito), 0)
  return reduzir(soma)
}

export function dataValida(dia: number, mes: number, ano: number): boolean {
  if (![dia, mes, ano].every((valor) => Number.isInteger(valor))) return false
  if (ano < 1900) return false
  const data = new Date(ano, mes - 1, dia)
  const existe = data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia
  return existe && data.getTime() <= Date.now()
}

export function calcularMatriz(dia: number, mes: number, ano: number): Matriz {
  const a = reduzir(dia)
  const b = reduzir(mes)
  const c = reduzir(
    String(ano)
      .split('')
      .reduce((total, digito) => total + Number(digito), 0),
  )
  const d = reduzir(a + b + c)
  const e = reduzir(a + b + c + d)
  const aInterno = reduzir(a + e)
  const bInterno = reduzir(b + e)
  const cInterno = reduzir(c + e)
  const dInterno = reduzir(d + e)
  const canal = reduzir(cInterno + dInterno)

  return {
    a,
    b,
    c,
    d,
    e,
    f: reduzir(a + b),
    g: reduzir(b + c),
    h: reduzir(c + d),
    i: reduzir(d + a),
    aInterno,
    bInterno,
    cInterno,
    dInterno,
    aMeio: reduzir(a + aInterno),
    bMeio: reduzir(b + bInterno),
    cMeio: reduzir(c + cInterno),
    dMeio: reduzir(d + dInterno),
    canal,
    amor: reduzir(dInterno + canal),
    dinheiro: reduzir(cInterno + canal),
  }
}

export interface DataNascimento {
  dia: string
  mes: string
  ano: string
}

export function abrirMatriz(data: DataNascimento): Matriz | undefined {
  const valores = [Number(data.dia), Number(data.mes), Number(data.ano)] as const
  return dataValida(...valores) ? calcularMatriz(...valores) : undefined
}

export function escreverData(data: DataNascimento): string {
  return `${data.dia.padStart(2, '0')}/${data.mes.padStart(2, '0')}/${data.ano}`
}

const casas = [
  'a',
  'b',
  'c',
  'd',
  'e',
  'f',
  'g',
  'h',
  'i',
  'aInterno',
  'bInterno',
  'cInterno',
  'dInterno',
  'aMeio',
  'bMeio',
  'cMeio',
  'dMeio',
  'canal',
  'amor',
  'dinheiro',
] as const satisfies readonly (keyof Matriz)[]

export function combinarMatrizes(uma: Matriz, outra: Matriz): Matriz {
  const nossa = { ...uma }
  for (const casa of casas) nossa[casa] = reduzir(uma[casa] + outra[casa])
  return nossa
}

export interface Propositos {
  pessoal: number
  social: number
  espiritual: number
}

export function calcularPropositos(m: Matriz): Propositos {
  const pessoal = reduzir(reduzir(m.b + m.d) + reduzir(m.a + m.c))
  const social = reduzir(reduzir(m.f + m.h) + reduzir(m.g + m.i))
  return { pessoal, social, espiritual: reduzir(pessoal + social) }
}
