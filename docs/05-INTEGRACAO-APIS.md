# 05 — Integração de APIs

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-05 |
| **Revisão** | 27/11/2026 |

## 1. Platform API (principal — front-end)

Base: valor de `getApiBase()` (padrão `http://localhost:3000`).

| Método | Rota | Consumidor | Corpo / notas |
|--------|------|------------|----------------|
| POST | `/api/v1/auth/signin` | Login cliente, admin | `{ email, password, app_id: "saudemais" }` |
| POST | `/api/v1/auth/signout` | Portal — sair | Header `Authorization: Bearer` |
| POST | `/api/v1/leads` | `formCadastro` | `multipart/form-data` (campos + arquivos) |
| GET | `/api/v1/saudemais/me` | Portal | Bearer token |
| PATCH | `/api/v1/saudemais/me` | Portal — editar proposta | JSON endereço/contato/plano |
| GET | `/api/v1/lgpd/data-export` | Portal | Download JSON |
| POST | `/api/v1/lgpd/data-deletion` | Portal | `{ confirm: true }` |
| GET | `/api/v1/saudemais/leads` | `admin-leads.html` | Bearer + `X-App-Id: saudemais` |
| PATCH | `/api/v1/saudemais/leads/:id` | Admin — status | `{ status }` |

### Cabeçalhos usuais

```http
Authorization: Bearer <token>
Content-Type: application/json
X-App-Id: saudemais
```

### Códigos de erro mapeados no front (`leadErrorMessage`)

Inclui tratamento para validação, duplicidade, arquivo grande e indisponibilidade de rede (*Failed to fetch*).

## 2. ViaCEP (público)

```http
GET https://viacep.com.br/ws/{cep}/json/
```

Preenchimento automático de logradouro, bairro, cidade e UF em `#rua`, `#bairro`, `#cidade`, `#estado` (e equivalentes do painel via `bindPainelCepLookup`).

## 3. API legada (`api/` — porta 3002)

Serviço Express local para cadastros diretos no schema `saudemais`.

| Método | Rota | Auth |
|--------|------|------|
| GET | `/api/health` | — |
| POST | `/api/cadastros` | Multipart + validação Zod |
| GET | `/api/admin/cadastros` | Header/query `x-admin-token` |

### Schema Postgres (referência)

Tabelas `cadastros` e `documentos` — ver `api/sql/init.sql` e `ensureSchema.js`.

### Variáveis relevantes (`.env`)

- `PORT` (default 3002)
- `UPLOAD_DIR`, `MAX_FILE_SIZE_MB`
- `ADMIN_TOKEN`
- Integração `EMAIL_SERVICE_*` para notificações

## 4. Matriz de qual API usar

| Cenário | API |
|---------|-----|
| Site em produção Vercel | Platform API (configurar `api-base` no HTML ou injetar no deploy) |
| Dev completo com `run-dev.ps1` | Platform API :3000 + infra Docker |
| Teste isolado cadastro Postgres | `api:dev` :3002 |

## 5. Produção

Alterar em **todas** as páginas com `meta[name="api-base"]`:

- `html/index.html`
- `html/area-cliente.html`
- `html/area-do-cliente.html`
- `html/admin-leads.html` (input padrão)

Ou definir `window.SAUDEMAIS_API_BASE` antes de carregar `script.js`.