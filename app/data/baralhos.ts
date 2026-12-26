export interface Posicao {
  x: number
  y: number
  giro?: number
}

export interface Metodo {
  id: string
  nome: string
  cartas: number
  quantidade?: string
  preco: number
  descricao: string
  posicoes: Posicao[]
  imagens?: string[]
}

type Metodos = [Metodo, ...Metodo[]]

export interface Baralho {
  id: 'tarot' | 'cigano'
  nome: string
  resumo: string
  verso: string
  leque: { imagem: string; nome: string }[]
  metodos: Metodos
}

function grade(colunas: number, linhas: number): Posicao[] {
  return Array.from({ length: colunas * linhas }, (_, indice) => ({
    x: ((indice % colunas) - (colunas - 1) / 2) * 24,
    y: (Math.floor(indice / colunas) - (linhas - 1) / 2) * 39,
  }))
}

const ferradura: Posicao[] = [-12, 22, 56, 90, 124, 158, 192].map((angulo) => {
  const radianos = (angulo * Math.PI) / 180
  return {
    x: Math.round(5800 * Math.cos(radianos)) / 100,
    y: Math.round(3400 - 6200 * Math.sin(radianos)) / 100,
    giro: 90 - angulo,
  }
})

const cruzCelta: Posicao[] = [
  { x: -24, y: 0 },
  { x: -24, y: 0, giro: 90 },
  { x: -24, y: -37 },
  { x: -24, y: 37 },
  { x: -52, y: 0 },
  { x: 4, y: 0 },
  { x: 36, y: -57 },
  { x: 36, y: -19 },
  { x: 36, y: 19 },
  { x: 36, y: 57 },
]

const temploDeAfrodite: Posicao[] = [
  { x: -34, y: -39 },
  { x: -34, y: 0 },
  { x: -34, y: 39 },
  { x: 34, y: -39 },
  { x: 34, y: 0 },
  { x: 34, y: 39 },
  { x: 0, y: 0 },
]

const mesaReal: Posicao[] = [
  ...grade(8, 4).map(({ x, y }) => ({ x, y: y - 20 })),
  ...grade(4, 1).map(({ x }) => ({ x, y: 78 })),
]

export const baralhos: [Baralho, ...Baralho[]] = [
  {
    id: 'tarot',
    nome: 'Tarot Rider‑Waite',
    resumo: '78 cartas',
    verso: '/cartas/verso',
    leque: [
      { imagem: '/cartas/verso.webp', nome: '' },
      { imagem: '/cartas/verso.webp', nome: '' },
      { imagem: '/cartas/lua.webp', nome: 'A Lua, carta 18' },
      { imagem: '/cartas/sol.webp', nome: 'O Sol, carta 19' },
      { imagem: '/cartas/estrela.webp', nome: 'A Estrela, carta 17' },
    ],
    metodos: [
      {
        id: 'carta-do-dia',
        nome: 'Carta do dia',
        cartas: 1,
        preco: 3,
        descricao: 'Um recado para hoje.',
        posicoes: [{ x: 0, y: 0 }],
        imagens: ['/cartas/estrela-mini.webp'],
      },
      {
        id: 'sim-ou-nao',
        nome: 'Sim ou não',
        cartas: 1,
        preco: 3,
        descricao: 'Para aquela dúvida que não sai da sua cabeça.',
        posicoes: [{ x: 0, y: 0 }],
      },
      {
        id: 'tres-cartas',
        nome: 'Passado, presente e futuro',
        cartas: 3,
        preco: 5,
        descricao: 'De onde você vem, onde está e o que vem por aí.',
        posicoes: grade(3, 1),
        imagens: ['/cartas/lua-mini.webp', '/cartas/estrela-mini.webp', '/cartas/sol-mini.webp'],
      },
      {
        id: 'tres-perguntas',
        nome: 'Três perguntas',
        cartas: 3,
        quantidade: '3 perguntas',
        preco: 10,
        descricao: 'Pergunte tudo o que está na sua cabeça de uma vez.',
        posicoes: grade(3, 1),
      },
      {
        id: 'ferradura',
        nome: 'Ferradura',
        cartas: 7,
        preco: 10,
        descricao: 'Para quando você precisa decidir.',
        posicoes: ferradura,
      },
      {
        id: 'templo-de-afrodite',
        nome: 'Templo de Afrodite',
        cartas: 7,
        preco: 10,
        descricao: 'Para o amor. O que cada um pensa, sente e deseja.',
        posicoes: temploDeAfrodite,
      },
      {
        id: 'cruz-celta',
        nome: 'Cruz celta',
        cartas: 10,
        preco: 15,
        descricao: 'A mais completa. Mostra o assunto por todos os lados.',
        posicoes: cruzCelta,
      },
    ],
  },
  {
    id: 'cigano',
    nome: 'Baralho cigano',
    resumo: '36 cartas',
    verso: '/cartas/verso-cigano',
    leque: Array.from({ length: 5 }, () => ({ imagem: '/cartas/verso-cigano.webp', nome: '' })),
    metodos: [
      {
        id: 'sim-ou-nao-cigano',
        nome: 'Sim ou não',
        cartas: 1,
        preco: 3,
        descricao: 'Você pergunta, a carta responde.',
        posicoes: [{ x: 0, y: 0 }],
      },
      {
        id: 'linha-de-tres',
        nome: 'Linha de três',
        cartas: 3,
        preco: 5,
        descricao: 'Pergunta direta, resposta direta.',
        posicoes: grade(3, 1),
      },
      {
        id: 'linha-de-cinco',
        nome: 'Linha de cinco',
        cartas: 5,
        preco: 5,
        descricao: 'Para entender como isso vai andar.',
        posicoes: grade(5, 1),
      },
      {
        id: 'nove-cartas',
        nome: 'Quadro de nove',
        cartas: 9,
        preco: 10,
        descricao: 'O que está em volta do que você perguntou.',
        posicoes: grade(3, 3),
      },
      {
        id: 'mesa-real',
        nome: 'Mesa real',
        cartas: 36,
        preco: 15,
        descricao: 'O baralho todo na mesa: amor, trabalho, família, tudo.',
        posicoes: mesaReal,
      },
    ],
  },
]
