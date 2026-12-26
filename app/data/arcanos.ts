export interface Arcano {
  numero: number
  nome: string
  previa: string
  amor: string
  casal: string
  imagem?: string
}

const cartas: [string, string][] = [
  [
    'O Mago',
    'Você começa as coisas com facilidade e sempre dá um jeito. Só que nem tudo o que começa, termina.',
  ],
  [
    'A Sacerdotisa',
    'Você sente as coisas antes de acontecerem. E guarda muita coisa que devia falar.',
  ],
  [
    'A Imperatriz',
    'Você cuida de todo mundo e faz tudo crescer. Falta deixar que cuidem de você também.',
  ],
  ['O Imperador', 'Todo mundo se apoia em você. Só que ser forte o tempo inteiro cansa.'],
  [
    'O Papa',
    'As pessoas vêm te pedir conselho, e você quase sempre acerta. Mas às vezes se prende demais ao que é certo.',
  ],
  ['Os Enamorados', 'Você vive tudo com o coração. Por isso, escolher sempre dói um pouco.'],
  ['O Carro', 'Você não sabe ficar no mesmo lugar. Vai atrás, e às vezes esquece de descansar.'],
  ['A Força', 'Você aguenta muita coisa em silêncio. A sua força é essa, e o seu peso também.'],
  ['O Eremita', 'Você precisa do seu canto para pensar. Só não some de quem gosta de você.'],
  [
    'A Roda da Fortuna',
    'Sua vida muda de repente, para o bem e para o susto. E você sempre se ajeita.',
  ],
  ['A Justiça', 'Você não suporta injustiça. E costuma se cobrar mais do que cobra dos outros.'],
  ['O Enforcado', 'Você enxerga o que ninguém vê. Mas já se sacrificou por gente que não merecia.'],
  [
    'A Morte',
    'Você já recomeçou do zero mais de uma vez. Soltar o que acabou ainda é a parte difícil.',
  ],
  ['A Temperança', 'Perto de você as pessoas se acalmam. Mas e quando é você que precisa de colo?'],
  ['O Diabo', 'Você tem uma presença que atrai. O perigo é querer demais o que não te faz bem.'],
  [
    'A Torre',
    'Já caiu muita coisa na sua vida, e você levantou mais forte. A próxima mudança não precisa ser na marra.',
  ],
  ['A Estrela', 'Você tem uma luz que as pessoas notam. Quem mais duvida dela é você.'],
  ['A Lua', 'Sua intuição quase não erra. O que atrapalha é o medo.'],
  ['O Sol', 'Você alegra qualquer lugar. Pouca gente percebe quando você não está bem.'],
  ['O Julgamento', 'Sua família pesa muito na sua história. Tem coisa aí que nem é sua.'],
  [
    'O Mundo',
    'Você quer o mundo, e pode ter. Só precisa terminar uma coisa antes de ir para outra.',
  ],
  ['O Louco', 'Você nasceu para ser livre. Quando tentam te prender, você vai embora.'],
]

const amores: Record<number, string> = {
  1: 'Você se apaixona por quem tem atitude e boa conversa. Com gente parada, não dura.',
  2: 'Você demora a confiar, e percebe na hora quando estão escondendo alguma coisa.',
  3: 'Você ama cuidando. Gosta de carinho, casa gostosa e gente presente.',
  4: 'Você quer alguém que cumpra o que fala. Promessa vazia te afasta.',
  5: 'Você quer coisa séria. Família, respeito e plano para o futuro.',
  6: 'O amor mexe com a sua vida inteira, e quase sempre te coloca para escolher.',
  7: 'Você gosta de quem corre atrás das próprias coisas. Relação parada te cansa.',
  8: 'Você ama forte e briga forte. Quando o orgulho sai, fica bonito.',
  9: 'Você não se entrega fácil. Quem chegou no seu coração teve paciência.',
  10: 'Suas histórias começam do nada, parece até destino. E mudam tudo.',
  11: 'Você quer troca. Se só você faz, uma hora cansa.',
  12: 'Você se doa demais, até para quem não devolve.',
  13: 'Seus amores te mudam. Você nunca sai igual de uma história.',
  14: 'Você não gosta de nada raso. Quer conhecer a pessoa de verdade.',
  15: 'Você tem um magnetismo forte. A química vem primeiro, a razão depois.',
  16: 'Você já se decepcionou, e isso te ensinou. O amor certo vem depois da queda.',
  17: 'Você chama atenção, mas quer alguém que veja além disso.',
  18: 'Você sente a pessoa antes dela falar. E sente saudade até do que não viveu.',
  19: 'Você quer alguém para rir junto, ter casa cheia e fazer plano.',
  20: 'Tem história de família se repetindo nos seus amores.',
  21: 'Seu par pode vir de longe, ou de um mundo bem diferente do seu.',
  22: 'Você ama do seu jeito. Quem tenta prender, perde.',
}

const casais: Record<number, string> = {
  1: 'Vocês dois juntos têm muita ideia e muita vontade. Um puxa o outro.',
  2: 'Vocês se entendem no olhar. Mas tem assunto que precisa ser falado.',
  3: 'Juntos vocês constroem: casa, família, conforto.',
  4: 'Tem base para durar. A briga costuma ser sobre quem manda.',
  5: 'Vocês pensam parecido no que importa, e a família entra nessa história.',
  6: 'Tem amor aqui. E tem escolha para fazer.',
  7: 'Quando vocês querem a mesma coisa, ninguém segura.',
  8: 'A atração é forte. A paciência é que decide.',
  9: 'É uma ligação funda, e cada um precisa do seu espaço.',
  10: 'Esse encontro não parece por acaso. Vai ter fase boa e fase difícil.',
  11: 'Só funciona se os dois derem na mesma medida.',
  12: 'Um muda o jeito do outro ver a vida. Só não vale se anular.',
  13: 'Ninguém sai igual dessa relação.',
  14: 'Vocês trazem paz um para o outro. Cuidado para não virar só costume.',
  15: 'A química é enorme. O ciúme também pode ser.',
  16: 'Essa relação mexe com tudo e não aguenta mentira.',
  17: 'Vocês fazem bem um para o outro, e dá para ver de fora.',
  18: 'Vocês sentem muito. O problema é o que fica sem dizer.',
  19: 'É alegria, casa cheia e plano junto.',
  20: 'Tem alguma coisa do passado ou de família ligando vocês.',
  21: 'Juntos vocês vão longe. Pode ter mudança ou viagem no caminho.',
  22: 'Vocês combinam porque ninguém prende ninguém.',
}

const imagens: Record<number, string> = {
  17: '/cartas/estrela.webp',
  18: '/cartas/lua.webp',
  19: '/cartas/sol.webp',
}

export const arcanos: Arcano[] = cartas.map(([nome, previa], indice) => ({
  numero: indice + 1,
  nome,
  previa,
  amor: amores[indice + 1] ?? '',
  casal: casais[indice + 1] ?? '',
  imagem: imagens[indice + 1],
}))

export function buscarArcano(numero: number): Arcano {
  const arcano = arcanos[numero - 1]
  if (!arcano) throw new RangeError(`Arcano ${numero} não existe.`)
  return arcano
}
