# 08 — Relatório de auditoria Playwright

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-08 |
| **Data** | 27/11/2026 (UTC-3) |
| **Ferramenta** | Playwright MCP (`browser_run_code_unsafe`) |
| **Base URL** | `http://localhost:5501` |
| **Servidor** | `python -m http.server` |
| **JSON bruto** | [data/playwright-audit-2026-11-27.json](./data/playwright-audit-2026-11-27.json) |

---

## 1. Resumo executivo

| Métrica | Resultado |
|---------|-----------|
| Páginas testadas | 6 |
| HTTP 200 | 6/6 |
| Erros de página (pageerror) | 0 |
| Console `error` | 1 (recurso 404 em `area-cliente.html` — ver §5) |
| Interações críticas na home | OK (carrossel, máscara CPF, login, planos) |
| Portal sem autenticação | Comportamento esperado (aviso + conteúdo oculto) |
| Admin sem login | `loadBtn` desabilitado |

**Conclusão:** O site estático e os fluxos de UI inspecionados estão coerentes com a especificação. Integrações com API não foram exercitadas nesta rodada (requer Platform API ativa + credenciais).

---

## 2. Inventário por página

### 2.1 Raiz `/` → `html/index.html`

- **Título:** Saúde Mais | Planos de Saúde com Confiança e Cuidado
- **Seções:** `sobre`, `planos`, `coberturas`, `depoimentos`, `faq`, `cadastro`
- **Formulários:** `formEntrar` (3 campos), `formCadastro` (21 campos)
- **IDs críticos presentes:** `heroCarousel`, `formCadastro`, `formEntrar`
- **Links:** 36 (25 hash, 6 externos, 5 internos)

### 2.2 `privacidade.html`

- Status 200; sem `script.js`; robots `index, follow`.

### 2.3 `area-cliente.html` / `area-do-cliente.html`

- `robots: noindex`; `api-base: http://localhost:3000`
- `painelCliente` + `formPainelDados` presentes.

### 2.4 `admin-leads.html`

- Script inline; toolbar login + tabela; sem links na página.

---

## 3. Testes de interação (home)

| Teste | Evidência |
|-------|-----------|
| Máscara CPF | `52998224725` → `529.982.247-25` |
| Carrossel | 4 slides; slide ativo após “próximo” = índice 1 |
| Botão planos | 6 elementos `[data-plano]` |
| Menu Entrar | `#formEntrar` visível; foco em `#loginEmail` |
| `isValidCPF` | Válido true / sequência 111… false |

---

## 4. Testes complementares

### Portal (sem token)

| Elemento | Estado |
|----------|--------|
| `#painelConteudo` | `hidden` |
| `#painelAviso` | Visível: *Entre pelo site para abrir esta área.* |

### Admin (sem token)

| Elemento | Estado |
|----------|--------|
| `#loadBtn` | `disabled: true` |
| `#loginBtn` | presente |

---

## 5. Achados e recomendações

| ID | Severidade | Achado | Recomendação |
|----|------------|--------|--------------|
| PW-001 | Baixa | Console 404 em `area-cliente.html` | Identificar recurso (fonte, favicon ou URL da API) no Network |
| PW-002 | Info | Duas URLs de portal (`area-cliente` / `area-do-cliente`) | Manter uma URL canônica; redirecionar a outra |
| PW-003 | Info | `area-cliente` fora do sitemap | Correto para `noindex` |
| PW-004 | Média | Cadastro/login dependem de `:3000` | Documentar variável de deploy; testar E2E com API ativa |

---

## 6. Suite automatizada no repositório

Implementado em `e2e/` com `@playwright/test`:

| Projeto | Arquivo | CI |
|---------|---------|-----|
| `smoke` | `tests/smoke-pages.spec.mjs` | `.github/workflows/e2e.yml` (job smoke) |
| `integration` | `tests/cadastro-login-happy.spec.mjs` | job `integration` (Postgres + platform-api) |

**Validação local (27/11/2026):** smoke 4/4 OK; integração cadastro → portal → logout → login 1/1 OK. Rastreabilidade: [10-MATRIZ-RASTREABILIDADE](./10-MATRIZ-RASTREABILIDADE.md).

Ver [e2e/README.md](../e2e/README.md).

## 7. Próximos passos sugeridos (automação)

1. Cenário E2E: PATCH no portal após cadastro.
2. Screenshot de regressão visual nas seções `#planos` e `#cadastro`.
3. Teste de acessibilidade (`axe-core`) nas páginas públicas.

---

## 8. Como reproduzir (auditoria MCP manual)

```powershell
cd "j:\AREA DE TRABALHO\Fron_End\Projetos\Projeto-Saudemais"
python -m http.server 5501
```

Em seguida, executar o mesmo roteiro via Playwright MCP ou adaptar `e2e/cadastro-paralelo.mjs` para smoke tests leves.