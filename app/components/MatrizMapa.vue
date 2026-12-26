<script setup lang="ts">
  import type { Matriz } from '~/utils/matriz'

  const props = defineProps<{ matriz?: Matriz }>()

  const quadrado = 308
  const losango = 436

  const linhas = [
    [-quadrado, -quadrado, quadrado, quadrado],
    [quadrado, -quadrado, -quadrado, quadrado],
    [-losango, 0, losango, 0],
    [0, -losango, 0, losango],
  ]

  const anel = ['a', 'f', 'b', 'g', 'c', 'h', 'd', 'i'] as const

  const idades = anel.map((casa, indice) => {
    const angulo = Math.PI + (indice * Math.PI) / 4
    const distancia = indice % 2 ? 528 : 536
    return {
      idade: indice * 10,
      x: Math.cos(angulo) * distancia,
      y: Math.sin(angulo) * distancia,
    }
  })

  const passagens = computed(() =>
    anel.map((casa, indice) => {
      const angulo = Math.PI + ((indice + 0.5) * Math.PI) / 4
      const x = Math.cos(angulo)
      const y = Math.sin(angulo)
      const m = props.matriz
      const proxima = anel[(indice + 1) % anel.length] ?? 'a'
      return {
        idade: indice * 10 + 5,
        x: x * 403,
        y: y * 403,
        idadeX: x * 464,
        idadeY: y * 464,
        texto: m && reduzir(m[casa] + m[proxima]),
      }
    }),
  )

  const pontos = computed(() => {
    const m = props.matriz
    return [
      { id: 'aInterno', x: -228, y: 0, r: 39, texto: m?.aInterno, fonte: 38 },
      { id: 'bInterno', x: 0, y: -228, r: 39, texto: m?.bInterno, fonte: 38 },
      { id: 'cInterno', x: 228, y: 0, r: 39, texto: m?.cInterno, fonte: 38 },
      { id: 'dInterno', x: 0, y: 228, r: 39, texto: m?.dInterno, fonte: 38 },
      { id: 'aMeio', x: -332, y: 0, r: 39, texto: m?.aMeio, fonte: 38 },
      { id: 'bMeio', x: 0, y: -332, r: 39, texto: m?.bMeio, fonte: 38 },
      { id: 'cMeio', x: 332, y: 0, r: 39, texto: m?.cMeio, fonte: 38 },
      { id: 'dMeio', x: 0, y: 332, r: 39, texto: m?.dMeio, fonte: 38 },
      { id: 'dinheiro', x: 226, y: 81, r: 31, texto: m?.dinheiro, fonte: 32, lilas: true },
      { id: 'amor', x: 81, y: 226, r: 31, texto: m?.amor, fonte: 32, lilas: true },
      { id: 'canal', x: 171, y: 172, r: 31, texto: m?.canal, fonte: 32, lilas: true },
      { id: 'f', x: -quadrado, y: -quadrado, r: 53, texto: m?.f, fonte: 52 },
      { id: 'g', x: quadrado, y: -quadrado, r: 53, texto: m?.g, fonte: 52 },
      { id: 'h', x: quadrado, y: quadrado, r: 53, texto: m?.h, fonte: 52 },
      { id: 'i', x: -quadrado, y: quadrado, r: 53, texto: m?.i, fonte: 52 },
      { id: 'a', x: -losango, y: 0, r: 63, texto: m?.a, fonte: 62 },
      { id: 'b', x: 0, y: -losango, r: 63, texto: m?.b, fonte: 62 },
      { id: 'c', x: losango, y: 0, r: 63, texto: m?.c, fonte: 62 },
      { id: 'd', x: 0, y: losango, r: 63, texto: m?.d, fonte: 62 },
    ]
  })

  const descricao = computed(() => {
    const m = props.matriz
    if (!m) return 'Matriz do destino vazia, à espera da data de nascimento.'
    return `Matriz do destino. Dia ${m.a}, mês ${m.b}, ano ${m.c}, cauda cármica ${m.d}, centro ${m.e}, canal do amor ${m.amor}, canal do dinheiro ${m.dinheiro}.`
  })
</script>

<template>
  <svg viewBox="-572 -572 1144 1144" fill="none" role="img" :aria-label="descricao">
    <path
      d="M-436 0L-308 -308L0 -436L308 -308L436 0L308 308L0 436L-308 308Z"
      stroke="var(--anel)"
      stroke-width="2" />
    <path
      v-for="(linha, indice) in linhas"
      :key="`linha-${indice}`"
      :d="`M${linha[0]} ${linha[1]}L${linha[2]} ${linha[3]}`"
      stroke="var(--linha)"
      stroke-width="2" />
    <rect x="-308" y="-308" width="616" height="616" stroke="var(--linha)" stroke-width="2.600" />
    <path d="M-436 0L0-436L436 0L0 436Z" stroke="var(--ouro)" stroke-width="3.600" />
    <path d="M228 0L226 81L171 172L81 226L0 228" stroke="var(--canal)" stroke-width="2.400" />

    <g v-for="(ponto, indice) in pontos" :key="ponto.id">
      <circle
        :cx="ponto.x"
        :cy="ponto.y"
        :r="ponto.r"
        fill="var(--ponto)"
        :stroke="ponto.lilas ? 'var(--canal)' : 'var(--ouro)'"
        :stroke-width="ponto.r > 45 ? 3.6 : 2.4" />
      <text
        v-if="ponto.texto"
        :key="`${ponto.id}-${ponto.texto}`"
        :class="{ numero: matriz }"
        :style="{ animationDelay: `${indice * 45}ms` }"
        :x="ponto.x"
        :y="ponto.y + ponto.fonte * 0.33"
        :font-size="ponto.fonte">
        {{ ponto.texto }}
      </text>
    </g>

    <text
      v-for="marca in idades"
      :key="`idade-${marca.idade}`"
      class="idade"
      :x="marca.x"
      :y="marca.y + 12"
      font-size="36">
      {{ marca.idade }}
    </text>

    <g v-for="passagem in passagens" :key="`passagem-${passagem.idade}`">
      <circle
        :cx="passagem.x"
        :cy="passagem.y"
        r="29"
        fill="var(--passagem)"
        stroke="var(--ouro)"
        stroke-width="2" />
      <text
        v-if="passagem.texto"
        :key="`${passagem.idade}-${passagem.texto}`"
        class="numero"
        :x="passagem.x"
        :y="passagem.y + 10.5"
        font-size="32">
        {{ passagem.texto }}
      </text>
      <text class="idade" :x="passagem.idadeX" :y="passagem.idadeY + 11" font-size="32">
        {{ passagem.idade }}
      </text>
    </g>

    <g v-if="!matriz" class="simbolo">
      <text x="226" y="92" font-size="32">$</text>
      <path
        transform="translate(81 228) scale(1.1)"
        d="M0 10C-15 0-11-10-5.500-10C-2-10 0-7 0-5C0-7 2-10 5.500-10C11-10 15 0 0 10Z" />
    </g>

    <circle
      class="nucleo"
      r="74"
      :fill="matriz ? 'var(--nucleo)' : 'var(--nucleo-vazio)'"
      stroke="var(--ouro)"
      stroke-width="4" />
    <text v-if="matriz" :key="matriz.e" class="centro numero" y="26" font-size="78">
      {{ matriz.e }}
    </text>
  </svg>
</template>

<style scoped>
  svg {
    display: block;
    width: 100%;
  }

  text {
    fill: var(--tinta);
    font-family: var(--serifa);
    font-weight: 700;
    text-anchor: middle;
  }

  .simbolo,
  .simbolo text {
    fill: var(--roxo-vivo);
  }

  .idade {
    fill: var(--roxo-vivo);
    font-style: italic;
    font-weight: 500;
  }

  @media (max-width: 700px) {
    .idade {
      font-size: 46px;
    }
  }

  .centro {
    fill: var(--sobre-nucleo);
  }

  .nucleo {
    transition: fill 0.8s;
  }

  .numero {
    animation: surgir 0.6s ease-out backwards;
  }

  @keyframes surgir {
    from {
      opacity: 0;
    }
  }
</style>
