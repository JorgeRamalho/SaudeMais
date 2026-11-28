# 02 — Arquitetura técnica

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-02 |
| **Revisão** | 27/11/2026 |

## 1. Diagrama de camadas

```mermaid
flowchart TB
  subgraph client [Cliente — navegador]
    HTML[html/*.html]
    CSS[css/style.css]
    JS[js/script.js]
    ADMIN[admin-leads inline JS]
  end

  subgraph cdn [CDN / terceiros]
    FONTS[Google Fonts]
    UNSPLASH[Unsplash — avatares]
    VIACEP[ViaCEP]
  end

  subgraph platform [Platform API — :3000]
    AUTH[/api/v1/auth/*]
    LEADS[/api/v1/leads]
    ME[/api/v1/saudemais/me]
    LGPD[/api/v1/lgpd/*]
    ADM[/api/v1/saudemais/leads]
  end

  subgraph legacy [API legada — :3002]
    LEG[/api/cadastros]
    HEALTH[/api/health]
  end

  subgraph data [Dados]
    PG[(PostgreSQL saudemais)]
    UP[Uploads multipart]
  end

  HTML --> JS
  JS --> platform
  JS --> VIACEP
  HTML --> FONTS
  HTML --> UNSPLASH
  ADMIN --> platform
  legacy --> PG
  legacy --> UP
```

## 2. Estrutura de diretórios (resumo)

| Caminho | Responsabilidade |
|---------|------------------|
| `index.html` | Redirect para `html/index.html` |
| `html/` | Páginas públicas e portal |
| `css/style.css` | Design system completo |
| `js/script.js` | Toda a lógica compartilhada do site/portal |
| `assets/images/` | Hero (JPG/WebP) |
| `api/` | Serviço Express alternativo (cadastros + upload) |
| `e2e/` | Testes Playwright de carga paralela de cadastros |
| `scripts/run-dev.ps1` | Orquestra infra Docker + API + site |
| `docs/` | Esta documentação |

## 3. Configuração da API no front-end

Ordem de resolução em `getApiBase()`:

1. `window.SAUDEMAIS_API_BASE` (injeção manual / testes)
2. `<meta name="api-base" content="...">`
3. Fallback: `http://localhost:3000`

## 4. Estado no cliente

| Chave | Uso |
|-------|-----|
| `localStorage.saudemais_token` | JWT da sessão do cliente |
| `localStorage.saudemais_client_name` | Primeiro nome no botão "Entrar" |
| `localStorage.saudemais_admin_token` | Token do painel admin |
| `sessionStorage.saudemais_login_notice` | Mensagem ao redirecionar após sessão expirada |

## 5. Dependências externas do monorepo

- **Infra Docker** (`../infra`): Postgres, email-service — referenciado em `run-dev.ps1` e `ensure-infra.mjs`.
- **@filhao/api-contract**: validação e e-mail na API legada.

## 6. Decisões arquiteturais

| Decisão | Motivo |
|---------|--------|
| HTML estático sem framework | Simplicidade, deploy em Vercel/GitHub Pages |
| Um único `script.js` | Baixo acoplamento; carregado clássico (funções no escopo global) |
| Platform API como backend principal | Auth, leads, LGPD e admin unificados |
| API `api/` mantida | Compatibilidade com fluxo Postgres local / e-mail template |