# 10 — Matriz de rastreabilidade

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-10 |
| **Revisão** | 27/11/2026 |

Liga **capacidades do site** → **implementação** → **testes / evidências**.

---

## 1. Funcionalidades de negócio

| ID | Requisito | Implementação | Teste / evidência | Status |
|----|-----------|-----------------|-------------------|--------|
| RF-01 | Apresentar planos e coberturas | `html/index.html` `#planos`, `#coberturas` | Smoke: seções visíveis · `smoke-pages.spec.mjs` | ✅ |
| RF-02 | Carrossel hero | `initHeroCarousel()` | Playwright MCP · smoke carrossel | ✅ |
| RF-03 | Cadastro de proposta | `#formCadastro` → `POST /api/v1/leads` | `cadastro-login-happy.spec.mjs` | ✅ |
| RF-04 | Criação de conta com senha no cadastro | `senha` no FormData + token na resposta | Integração E2E (redirect portal) | ✅ |
| RF-05 | Login no header | `#formEntrar` → `POST /api/v1/auth/signin` | Integração E2E (relogin) | ✅ |
| RF-06 | Portal do cliente | `area-cliente.html` + `initClientArea` | Integração + smoke sem token | ✅ |
| RF-07 | Editar dados da proposta | `PATCH /api/v1/saudemais/me` | Manual / a expandir em E2E | ⚠️ |
| RF-08 | Exportar dados LGPD | `exportClientData()` | Manual | ⚠️ |
| RF-09 | Excluir conta LGPD | `deleteClientAccount()` | Manual | ⚠️ |
| RF-10 | Admin listar/atualizar leads | `admin-leads.html` | Smoke implícito (UI) | ⚠️ |
| RF-11 | Política de privacidade | `privacidade.html` | Smoke HTTP 200 | ✅ |
| RF-12 | Autopreenchimento CEP | ViaCEP em `initCepLookup` | Manual / rede externa | ⚠️ |

---

## 2. Requisitos não funcionais

| ID | Requisito | Implementação | Evidência | Status |
|----|-----------|-----------------|-----------|--------|
| RNF-01 | Responsividade | `css/style.css` breakpoints | [06](./06-DESIGN-UX-ACESSIBILIDADE.md) | ✅ |
| RNF-02 | Indexação SEO páginas públicas | meta, sitemap, robots | [09](./09-SEO-LGPD-E-COMPLIANCE.md) | ✅ |
| RNF-03 | Portal não indexado | `noindex` | Playwright inventário páginas | ✅ |
| RNF-04 | Validação CPF no cliente | `isValidCPF` | Playwright MCP | ✅ |
| RNF-05 | Limite upload 5 MB | `MAX_FILE_SIZE` | [04](./04-REFERENCIA-JAVASCRIPT.md) | ✅ |
| RNF-06 | CI automatizado | `.github/workflows/e2e.yml` | [07](./07-OPERACAO-DEPLOY.md) | ✅ |
| RNF-07 | API configurável | `meta api-base`, `SAUDEMAIS_API_BASE` | [02](./02-ARQUITETURA.md) | ✅ |

---

## 3. API legada (escopo alternativo)

| ID | Requisito | Implementação | Teste | Status |
|----|-----------|-----------------|-------|--------|
| LEG-01 | Cadastro direto Postgres | `api/` `POST /api/cadastros` | `cadastro-paralelo.mjs` | ✅ |
| LEG-02 | Health API legada | `GET /api/health` | Manual | ✅ |

---

## 4. Legenda e próximas coberturas de teste

- **✅** — coberto por documentação + teste automatizado ou auditoria reproduzível.
- **⚠️** — implementado; falta caso E2E dedicado (backlog QA).

Backlog sugerido (QA):

1. E2E `PATCH` portal após cadastro.
2. E2E export/delete LGPD com seed.
3. E2E admin login + `PATCH` status lead.