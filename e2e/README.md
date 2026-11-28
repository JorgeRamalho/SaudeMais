# E2E — Saúde Mais

Testes com [@playwright/test](https://playwright.dev/).

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm test` | Smoke + integração |
| `npm run test:smoke` | Páginas estáticas (sem API) |
| `npm run test:integration` | Cadastro + login (`/api/v1/*`) |
| `npm run test:cadastro-paralelo` | Carga legada (`/api/cadastros` + Docker) |

## Pré-requisitos

### Smoke

Apenas Node.js 20+. O `playwright.config.mjs` sobe `serve` na porta **4173** (ou reutiliza se já houver site).

### Integração

1. **Platform API** em `http://localhost:3000` (`GET /api/v1/health` → 200).
2. Site servido na URL do teste (padrão `http://127.0.0.1:4173`).

Exemplo local (dois terminais):

```powershell
# Terminal 1 — API
cd ..\platform-api
npm run dev

# Terminal 2 — E2E
cd e2e
npm ci
npx playwright install chromium
npm run test:integration
```

Usar servidor já aberto (ex.: porta 5501):

```powershell
$env:SAUDEMAIS_SITE_URL = "http://127.0.0.1:5501"
$env:SKIP_E2E_WEB_SERVER = "1"
npm run test:integration
```

## CI

Workflow [`.github/workflows/e2e.yml`](../.github/workflows/e2e.yml):

- **smoke** — em todo PR/push
- **integration** — Postgres + checkout `platform-api` + migrações + teste feliz

Variáveis opcionais no repositório (GitHub **Variables**):

- `PLATFORM_API_REPO` — default `JorgeRamalho/platform-api`
- `PLATFORM_API_REF` — branch/ref da API