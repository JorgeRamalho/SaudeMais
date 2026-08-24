-- Referência DDL do schema saudemais.
-- Init do banco unificado: infra/postgres/init.sql
-- Tabelas são criadas automaticamente por api/src/ensureSchema.js na subida da API.

SET search_path TO saudemais;

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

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
);

CREATE INDEX IF NOT EXISTS idx_cadastros_cpf ON cadastros (cpf);
CREATE INDEX IF NOT EXISTS idx_cadastros_email ON cadastros (email);
CREATE INDEX IF NOT EXISTS idx_cadastros_protocolo ON cadastros (protocolo);
CREATE INDEX IF NOT EXISTS idx_cadastros_created_at ON cadastros (created_at DESC);

CREATE TABLE IF NOT EXISTS documentos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cadastro_id UUID NOT NULL REFERENCES cadastros(id) ON DELETE CASCADE,
  tipo VARCHAR(40) NOT NULL,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(80) NOT NULL,
  size_bytes INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_documentos_cadastro_id ON documentos (cadastro_id);
