import type { Ref } from 'vue'

export type Tema = 'claro' | 'escuro'

interface ControleDoTema {
  tema: Ref<Tema>
  escolher: (novo: Tema) => void
  trocar: () => void
}

export function useTema(): ControleDoTema {
  const guardado = useCookie('tema', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  const tema = useState<Tema>('tema', () => (guardado.value === 'escuro' ? 'escuro' : 'claro'))

  function escolher(novo: Tema): void {
    tema.value = novo
    guardado.value = novo
  }

  function trocar(): void {
    escolher(tema.value === 'claro' ? 'escuro' : 'claro')
  }

  return { tema, escolher, trocar }
}
