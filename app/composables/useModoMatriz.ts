import type { Ref } from 'vue'

export type ModoMatriz = 'pessoal' | 'casal'

export function useModoMatriz(): Ref<ModoMatriz> {
  return useState<ModoMatriz>('modo-matriz', () => 'pessoal')
}
