import type { Ref } from 'vue'

interface RespostaDeErro {
  mensagem: string
  erros: Erros
}

function eObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null
}

function eResposta(valor: unknown): valor is Partial<RespostaDeErro> {
  return eObjeto(valor) && (valor.mensagem === undefined || typeof valor.mensagem === 'string')
}

export function useCliente(): Ref<Cliente | null> {
  return useState<Cliente | null>('cliente', () => null)
}

export function usePedido(): Ref<string> {
  return useState('pedido', () => '')
}

export function lerErro(falha: unknown): RespostaDeErro {
  const corpo = eObjeto(falha) ? falha.data : undefined
  const dados = eObjeto(corpo) ? corpo.data : undefined
  const resposta = eResposta(dados) ? dados : {}
  return {
    mensagem: resposta.mensagem ?? 'Não consegui agora. Tenta de novo daqui a pouco.',
    erros: resposta.erros ?? {},
  }
}

export function lerNumero(): string {
  return useRuntimeConfig().public.whatsapp.replaceAll(/\D/gu, '')
}

export function useContato(): (mensagem: string) => string {
  const numero = lerNumero()
  const cliente = useCliente()

  return (mensagem) => {
    if (!numero || !cliente.value) return ''
    const { nome, nascimento, rede, usuario } = cliente.value
    const texto = `${mensagem}\n\nNome: ${nome}\nNascimento: ${escreverNascimento(nascimento)}\n${nomesDasRedes[rede]}: @${usuario}`
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
  }
}
