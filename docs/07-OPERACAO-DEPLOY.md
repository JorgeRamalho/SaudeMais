# 07 — Operação, deploy e testes

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-07 |
| **Revisão** | 27/11/2026 |

## 1. Pré-requisitos

- Node.js + npm
- Docker Desktop (para `run-dev.ps1` com Postgres/e-mail)
- Python 3 **ou** `npx serve` (servir estáticos)

## 2. Desenvolvimento local

### Opção A — Script completo (recomendado)

```powershell
.\scripts\run-dev.ps1
```

Sobe API em janela separada, site em `http://localhost:5500`, infra via `../infra`.

### Opção B — Somente front-end

```powershell
python -m http.server 5501 --directory "."
# ou
npx serve . -l 5501
```

Acesse: `http://localhost:5501/html/index.html`

**Platform API** deve estar em execução na URL configurada em `api-base`.

### Opção C — API legada

```powershell
npm run api:install
npm run api:dev
```

Health: `http://localhost:3002/api/health`

## 3. Scripts npm (raiz)

| Script | Ação |
|--------|------|
| `infra:ensure` | Clona/prepara repo infra |
| `infra:up` / `infra:down` | Docker compose |
| `db:up` / `db:down` | Apenas Postgres |
| `api:install` / `api:dev` | API legada |

## 4. Testes E2E (`e2e/`)

Suite baseada em **@playwright/test** (ver [e2e/README.md](../e2e/README.md)).

```bash
cd e2e
npm ci
npx playwright install chromium

# Só páginas estáticas (sobe serve na porta 4173)
npm run test:smoke

# Cadastro + login (requer Platform API em :3000)
npm run test:integration
```

| Script legado | Uso |
|---------------|-----|
| `npm run test:cadastro-paralelo` | Carga via API legada `/api/cadastros` + Docker |

### CI (GitHub Actions)

Workflow `.github/workflows/e2e.yml`:

1. **smoke** — todas as branches/PRs
2. **integration** — Postgres service + checkout `platform-api` + migrações + fluxo feliz

Variáveis do repositório (opcional): `PLATFORM_API_REPO`, `PLATFORM_API_REF`.

## 5. Auditoria com Playwright MCP

Procedimento usado na documentação de 27/11/2026:

1. Servir o projeto em `localhost:5501`.
2. Executar roteiro que visita todas as páginas, extrai metadados, formulários e seções.
3. Simular interações (máscara CPF, carrossel, login, portal, admin).

Resultados: [08-RELATORIO-PLAYWRIGHT.md](./08-RELATORIO-PLAYWRIGHT.md) e JSON em `docs/data/`.

## 6. Deploy estático

- **Vercel:** raiz do projeto; `index.html` redireciona para `html/index.html`.
- **GitHub Pages:** arquivo `.nojekyll` presente.
- Ajustar `api-base` para URL de produção da Platform API.
- Revisar `canonical`, `sitemap.xml` e `robots.txt` com domínio final.

## 7. Segurança operacional

- Não versionar `.env` (API legada, e-mail).
- Rotacionar `ADMIN_TOKEN` da API legada.
- Tokens de admin/cliente apenas em `localStorage` — considerar CSP e HTTPS em produção.
- Painel `admin-leads.html` não deve ser exposto publicamente sem controle de acesso na borda (Vercel auth / VPN).