<script setup lang="ts">
  import type { Matriz } from '~/utils/matriz'

  const props = defineProps<{ matriz?: Matriz }>()

  const pontos = computed(() => {
    const m = props.matriz
    return [
      { id: 'cInterno', x: 236, y: 0, r: 42, numero: m?.cInterno },
      { id: 'dInterno', x: 0, y: 220, r: 42, numero: m?.dInterno },
      { id: 'dMeio', x: 0, y: 322, r: 38, numero: m?.dMeio },
      { id: 'dinheiro', x: 226, y: 92, r: 36, numero: m?.dinheiro, lilas: true },
      { id: 'canal', x: 172, y: 172, r: 36, numero: m?.canal, lilas: true },
      { id: 'amor', x: 92, y: 226, r: 36, numero: m?.amor, lilas: true },
      { id: 'f', x: -308, y: -308, r: 53, numero: m?.f },
      { id: 'g', x: 308, y: -308, r: 53, numero: m?.g },
      { id: 'h', x: 308, y: 308, r: 53, numero: m?.h },
      { id: 'i', x: -308, y: 308, r: 53, numero: m?.i },
      { id: 'a', x: -436, y: 0, r: 66, numero: m?.a },
      { id: 'b', x: 0, y: -436, r: 66, numero: m?.b },
      { id: 'c', x: 436, y: 0, r: 66, numero: m?.c },
      { id: 'd', x: 0, y: 436, r: 66, numero: m?.d },
    ]
  })

  const descricao = computed(() => {
    const m = props.matriz
    if (!m) return 'Matriz do casal vazia, à espera das duas datas.'
    return `Matriz do casal. Imagem ${m.a}, talentos ${m.b}, rotina ${m.c}, lição ${m.d}, centro ${m.e}, amor ${m.amor}, dinheiro ${m.dinheiro}.`
  })
</script>

<template>
  <div class="casal">
    <svg viewBox="-572 -572 1144 1144" fill="none" role="img" :aria-label="descricao">
      <circle
        r="436"
        stroke="var(--ouro)"
        stroke-width="1.600"
        stroke-dasharray="1 13"
        stroke-linecap="round" />
      <path
        d="M-308 -308L308 308M308 -308L-308 308M-436 0H436M0 -436V436"
        stroke="var(--linha)"
        stroke-width="2" />
      <rect x="-308" y="-308" width="616" height="616" stroke="var(--linha)" stroke-width="2.600" />
      <path d="M-436 0L0-436L436 0L0 436Z" stroke="var(--ouro)" stroke-width="3.600" />
      <path d="M236 0L226 92L172 172L92 226L0 220" stroke="var(--canal)" stroke-width="3" />
      <g v-for="(ponto, indice) in pontos" :key="ponto.id">
        <circle
          :cx="ponto.x"
          :cy="ponto.y"
          :r="ponto.r"
          fill="var(--ponto)"
          :stroke="ponto.lilas ? 'var(--canal)' : 'var(--ouro)'"
          :stroke-width="ponto.r > 45 ? 3.6 : 2.4" />
        <text
          v-if="ponto.numero"
          :key="ponto.numero"
          class="numero"
          :style="{ animationDelay: `${indice * 55}ms` }"
          :x="ponto.x"
          :y="ponto.y + ponto.r * 0.33"
          :font-size="ponto.r">
          {{ ponto.numero }}
        </text>
      </g>
      <g v-if="!matriz" class="simbolo">
        <text x="226" y="105" font-size="40" text-anchor="middle">$</text>
        <path
          transform="translate(92 228) scale(1.3)"
          d="M0 10C-15 0-11-10-5.500-10C-2-10 0-7 0-5C0-7 2-10 5.500-10C11-10 15 0 0 10Z" />
      </g>
      <g
        :fill="matriz ? 'var(--nucleo)' : 'var(--nucleo-vazio)'"
        :stroke="matriz ? 'var(--borda-casal)' : 'var(--ouro)'"
        stroke-width="4">
        <circle class="nucleo" cx="-42" r="78" />
        <circle class="nucleo" cx="42" r="78" />
      </g>
      <circle
        class="nucleo"
        r="62"
        :fill="matriz ? 'var(--nucleo-fundo)' : 'var(--ponto)'"
        stroke="var(--ouro)"
        stroke-width="3" />
      <text v-if="matriz" :key="matriz.e" class="numero centro" y="23" font-size="70">
        {{ matriz.e }}
      </text>
    </svg>
  </div>
</template>

<style scoped>
  .casal {
    padding: 3.5% 3.5% 21%;
  }

  svg {
    display: block;
    width: 100%;
  }

  .numero {
    fill: var(--tinta);
    font-family: var(--serifa);
    font-weight: 700;
    text-anchor: middle;
    animation: surgir 0.6s ease-out backwards;
  }

  .simbolo,
  .simbolo text {
    fill: var(--roxo-vivo);
    font-family: var(--serifa);
    font-weight: 700;
  }

  .centro {
    fill: var(--sobre-nucleo);
  }

  .nucleo {
    transition: fill 0.8s;
  }

  @keyframes surgir {
    from {
      opacity: 0;
    }
  }
</style>
