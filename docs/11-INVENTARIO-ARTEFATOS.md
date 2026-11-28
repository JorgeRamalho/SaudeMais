# 11 — Inventário de artefatos (árvore atual)

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-11 |
| **Revisão** | 27/11/2026 |
| **Substitui** | Árvore desatualizada em [MAPA-ESTRUTURA](./MAPA-ESTRUTURA.md) para consultas correntes |

```
Projeto-Saudemais/
├── index.html                 # Redirect → html/index.html
├── .gitignore
├── .nojekyll
├── README.md                  # Entrada do repositório → docs/
├── package.json               # Scripts infra/API/E2E
├── robots.txt
├── sitemap.xml
│
├── .github/workflows/
│   └── e2e.yml                # CI smoke + integração
│
├── html/
│   ├── index.html             # Landing (≈833 linhas)
│   ├── privacidade.html
│   ├── area-cliente.html      # Portal autenticado
│   ├── area-do-cliente.html   # Alias funcional
│   └── admin-leads.html       # Painel leads (JS inline)
│
├── css/
│   └── style.css              # Design system
│
├── js/
│   └── script.js              # Lógica site + portal (≈1.1k linhas)
│
├── assets/images/
│   ├── hero-familia-*.jpg|webp
│   └── .gitkeep
│
├── api/                       # API legada Express (:3002)
│   ├── src/
│   ├── sql/init.sql
│   └── package.json
│
├── e2e/
│   ├── playwright.config.mjs
│   ├── tests/
│   │   ├── smoke-pages.spec.mjs
│   │   └── cadastro-login-happy.spec.mjs
│   ├── lib/
│   ├── cadastro-paralelo.mjs
│   └── README.md
│
├── scripts/
│   ├── run-dev.ps1
│   └── ensure-infra.mjs
│
└── docs/                      # Pacote documental (00–11)
    ├── README.md
    ├── 00 … 11 *.md
    ├── REVISION-HISTORY.md
    ├── data/playwright-audit-2026-11-27.json
    ├── MAPA-ESTRUTURA.md      # (histórico)
    ├── AUDITORIA-COMPLETA.md  # (histórico)
    └── PLANO-MELHORIAS.md
```

## Dependências externas (fora da raiz)

| Artefato | Caminho típico | Uso |
|----------|----------------|-----|
| Platform API | `../platform-api` | `/api/v1/*` — backend principal |
| Infra Docker | `../infra` | Postgres, e-mail (`ensure-infra.mjs`) |

## Tamanhos aproximados (ordem de grandeza)

| Categoria | Observação |
|-----------|------------|
| Imagens | Maior parte do peso do repositório |
| `script.js` | ~40+ funções documentadas em [04](./04-REFERENCIA-JAVASCRIPT.md) |
| Documentação `docs/` | 13+ arquivos canônicos/históricos |