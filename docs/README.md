# Documentação técnica — Saúde Mais

| Metadado | Valor |
|----------|--------|
| **Produto** | Site institucional + portal do cliente (corretora de planos de saúde) |
| **Versão doc.** | 2.2 |
| **Última revisão** | 27/11/2026 |
| **Produção** | [saudemais-theta.vercel.app](https://saudemais-theta.vercel.app/) |
| **Conformidade** | [00-PADRAO-E-CONFORMIDADE.md](./00-PADRAO-E-CONFORMIDADE.md) |

---

## Início rápido

| Perfil | Comece aqui |
|--------|-------------|
| Negócio / produto | [01 — Visão geral](./01-VISAO-GERAL.md) |
| Desenvolvedor | [02 — Arquitetura](./02-ARQUITETURA.md) → [04 — JavaScript](./04-REFERENCIA-JAVASCRIPT.md) → [05 — APIs](./05-INTEGRACAO-APIS.md) |
| QA | [10 — Rastreabilidade](./10-MATRIZ-RASTREABILIDADE.md) → [e2e/README.md](../e2e/README.md) |
| DevOps | [07 — Operação e deploy](./07-OPERACAO-DEPLOY.md) |
| Compliance / SEO | [09 — SEO, LGPD e compliance](./09-SEO-LGPD-E-COMPLIANCE.md) |

---

## Índice canônico

| # | Documento | Conteúdo |
|---|-----------|----------|
| **00** | [Padrão e conformidade](./00-PADRAO-E-CONFORMIDADE.md) | Critérios profissionais, checklist, manutenção |
| 01 | [Visão geral e produto](./01-VISAO-GERAL.md) | Propósito, personas, jornadas, escopo |
| 02 | [Arquitetura técnica](./02-ARQUITETURA.md) | Camadas, dependências, fluxo de dados |
| 03 | [Inventário de páginas](./03-PAGINAS-E-ROTAS.md) | URLs, seções, formulários |
| 04 | [Referência JavaScript](./04-REFERENCIA-JAVASCRIPT.md) | Funções, eventos, storage |
| 05 | [Integração de APIs](./05-INTEGRACAO-APIS.md) | Platform API + API legada |
| 06 | [Design, UX e acessibilidade](./06-DESIGN-UX-ACESSIBILIDADE.md) | Tokens, breakpoints, A11y |
| 07 | [Operação e deploy](./07-OPERACAO-DEPLOY.md) | Dev, infra, E2E, CI |
| 08 | [Relatório Playwright](./08-RELATORIO-PLAYWRIGHT.md) | Evidências de auditoria |
| 09 | [SEO, LGPD e compliance](./09-SEO-LGPD-E-COMPLIANCE.md) | Estado atual verificado no código |
| 10 | [Matriz de rastreabilidade](./10-MATRIZ-RASTREABILIDADE.md) | Requisito → código → teste |
| 11 | [Inventário de artefatos](./11-INVENTARIO-ARTEFATOS.md) | Árvore de arquivos atual |
| — | [Histórico de revisões](./REVISION-HISTORY.md) | Changelog da documentação |

### Dados brutos

- [playwright-audit-2026-11-27.json](./data/playwright-audit-2026-11-27.json)

### Documentos históricos / roadmap

| Documento | Uso |
|-----------|-----|
| [MAPA-ESTRUTURA](./MAPA-ESTRUTURA.md) | Snapshot 07/08/2026 — ver [11](./11-INVENTARIO-ARTEFATOS.md) |
| [AUDITORIA-COMPLETA](./AUDITORIA-COMPLETA.md) | Snapshot 07/08/2026 — ver [09](./09-SEO-LGPD-E-COMPLIANCE.md) |
| [PLANO-MELHORIAS](./PLANO-MELHORIAS.md) | Roadmap com status de execução |

---

## Convenções

- **Front-end:** HTML + CSS + JavaScript (sem bundler na raiz).
- **API principal:** `meta[name="api-base"]` ou `window.SAUDEMAIS_API_BASE` → Platform API (`/api/v1/*`).
- **API legada:** pasta `api/` — Express, porta **3002**.
- **Idioma:** português do Brasil (`lang="pt-BR"`).

## Glossário

| Termo | Significado |
|-------|-------------|
| **Lead / proposta** | Cadastro persistido na Platform API |
| **Portal** | `area-cliente.html` — área autenticada |
| **LGPD** | Consentimento, privacidade, exportação e exclusão no portal |