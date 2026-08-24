import { query } from "./db.js";

/** Garante schema, extensões e tabelas da Saúde Mais no banco unificado. */
export async function ensureSchema() {
  await query(`CREATE SCHEMA IF NOT EXISTS saudemais`);
  await query(`SET search_path TO saudemais`);
  await query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);

  await query(`
    CREATE TABLE IF NOT EXISTS cadastros (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      protocolo VARCHAR(20) NOT NULL UNIQUE,
      nome VARCHAR(200) NOT NULL,
      cpf VARCHAR(11) NOT NULL,
      rg VARCHAR(30),
      nascimento DATE NOT NULL,
      plano VARCHAR(40) NOT NULL,
      email VARCHAR(160) NOT NULL,
      telefone VARCHAR(20) NOT NULL,
      cep VARCHAR(8) NOT NULL,
      rua VARCHAR(180) NOT NULL,
      numero VARCHAR(20) NOT NULL,
      complemento VARCHAR(120),
      bairro VARCHAR(120) NOT NULL,
      cidade VARCHAR(120) NOT NULL,
      estado CHAR(2) NOT NULL,
      observacoes TEXT,
      lgpd_aceito BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await query(`
    CREATE INDEX IF NOT EXISTS idx_cadastros_cpf ON cadastros (cpf)
  `);
  await query(`
    CREATE INDEX IF NOT EXISTS idx_cadastros_email ON cadastros (email)
  `);
  await query(`
    CREATE INDEX IF NOT EXISTS idx_cadastros_protocolo ON cadastros (protocolo)
  `);
  await query(`
    CREATE INDEX IF NOT EXISTS idx_cadastros_created_at ON cadastros (created_at DESC)
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS documentos (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      cadastro_id UUID NOT NULL REFERENCES cadastros(id) ON DELETE CASCADE,
      tipo VARCHAR(40) NOT NULL,
      filename VARCHAR(255) NOT NULL,
      original_name VARCHAR(255) NOT NULL,
      mime_type VARCHAR(80) NOT NULL,
      size_bytes INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await query(`
    CREATE INDEX IF NOT EXISTS idx_documentos_cadastro_id ON documentos (cadastro_id)
  `);
}
