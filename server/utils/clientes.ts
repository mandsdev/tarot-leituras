export interface ClienteGuardado extends Cliente {
  id: number
  senha: string
}

type Linha = Record<string, unknown> | undefined

function lerCliente(linha: Linha): ClienteGuardado | undefined {
  if (!linha) return undefined
  return {
    id: Number(linha.id),
    nome: lerTexto(linha.nome),
    telefone: lerTexto(linha.telefone),
    nascimento: lerTexto(linha.nascimento),
    rede: linha.rede === 'tiktok' ? 'tiktok' : 'instagram',
    usuario: lerTexto(linha.usuario),
    senha: lerTexto(linha.senha),
  }
}

export function buscarPorTelefone(telefone: string): ClienteGuardado | undefined {
  return lerCliente(usarBanco().prepare('SELECT * FROM clientes WHERE telefone = ?').get(telefone))
}

export function buscarPorSessao(codigo: string): ClienteGuardado | undefined {
  return lerCliente(
    usarBanco()
      .prepare(
        'SELECT c.* FROM sessoes s JOIN clientes c ON c.id = s.cliente_id WHERE s.codigo = ? AND s.expira_em > ?',
      )
      .get(codigo, Date.now()),
  )
}

export function guardarCliente(dados: Cadastro, senha: string): number | undefined {
  const agora = new Date().toISOString()
  const { changes, lastInsertRowid } = usarBanco()
    .prepare(
      'INSERT INTO clientes (nome, telefone, nascimento, rede, usuario, senha, aceite_em, criado_em) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (telefone) DO NOTHING',
    )
    .run(
      dados.nome,
      dados.telefone,
      dados.nascimento,
      dados.rede,
      dados.usuario,
      senha,
      agora,
      agora,
    )
  return changes ? Number(lastInsertRowid) : undefined
}

export function apagarCliente(id: number): void {
  usarBanco().prepare('DELETE FROM clientes WHERE id = ?').run(id)
}

export function mostrarCliente({ nome, telefone, nascimento, rede, usuario }: Cliente): Cliente {
  return { nome, telefone, nascimento, rede, usuario }
}
