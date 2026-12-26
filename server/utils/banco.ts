import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

let banco: DatabaseSync | undefined

export function usarBanco(): DatabaseSync {
  if (banco) return banco
  const caminho = path.resolve(useRuntimeConfig().banco)
  mkdirSync(path.dirname(caminho), { recursive: true })
  const novo = new DatabaseSync(caminho)
  novo.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY,
      nome TEXT NOT NULL,
      telefone TEXT NOT NULL UNIQUE,
      nascimento TEXT NOT NULL,
      rede TEXT NOT NULL,
      usuario TEXT NOT NULL,
      senha TEXT NOT NULL,
      aceite_em TEXT NOT NULL,
      criado_em TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessoes (
      codigo TEXT PRIMARY KEY,
      cliente_id INTEGER NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
      expira_em INTEGER NOT NULL
    ) STRICT;
  `)
  banco = novo
  return novo
}
