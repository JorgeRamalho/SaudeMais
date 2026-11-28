# 00 — Padrão e conformidade da documentação

| Campo | Valor |
|-------|--------|
| **ID do documento** | DOC-SM-00 |
| **Classificação** | Interno / técnico |
| **Público** | Desenvolvimento, QA, operação, produto |
| **Revisão** | 27/11/2026 |
| **Responsável** | Equipe Saúde Mais |

---

## 1. Objetivo

Definir **como** a documentação do site Saúde Mais é organizada, mantida e avaliada, alinhada a boas práticas de engenharia (rastreabilidade, evidências de teste, separação visão/arquitetura/operação).

Este pacote segue o modelo **Diátaxis** em quatro quadrantes:

| Quadrante | Documentos | Uso |
|-----------|------------|-----|
| **Tutoriais / visão** | [01-VISAO-GERAL](./01-VISAO-GERAL.md) | Contexto de negócio e jornadas |
| **Guias** | [07-OPERACAO-DEPLOY](./07-OPERACAO-DEPLOY.md), [e2e/README.md](../e2e/README.md) | Executar ambiente e testes |
| **Referência** | [03-PAGINAS](./03-PAGINAS-E-ROTAS.md), [04-REFERENCIA-JAVASCRIPT](./04-REFERENCIA-JAVASCRIPT.md), [05-INTEGRACAO-APIS](./05-INTEGRACAO-APIS.md) | Consulta factual |
| **Explicação** | [02-ARQUITETURA](./02-ARQUITETURA.md), [06-DESIGN-UX](./06-DESIGN-UX-ACESSIBILIDADE.md) | Decisões e trade-offs |

---

## 2. Identificação canônica vs. histórico

| Status | Documentos | Regra |
|--------|------------|-------|
| **Canônico** | `00`–`11`, `data/*.json` | Reflete o código **atual**; atualizar a cada release relevante |
| **Histórico** | [AUDITORIA-COMPLETA](./AUDITORIA-COMPLETA.md) (07/08/2026), [MAPA-ESTRUTURA](./MAPA-ESTRUTURA.md) (07/08/2026) | Não contradiz o canônico; uso arquivístico |
| **Roadmap** | [PLANO-MELHORIAS](./PLANO-MELHORIAS.md) | Itens concluídos marcados; pendências reais |

Índice mestre: [README.md](./README.md).

---

## 3. Checklist de conformidade (site + documentação)

Legenda: ✅ Atende · ⚠️ Parcial · ❌ Pendente · 📄 Coberto em doc

| # | Exigência profissional | Estado | Evidência |
|---|------------------------|--------|-----------|
| 1 | Visão de produto, personas e escopo | ✅ | [01](./01-VISAO-GERAL.md) |
| 2 | Diagrama de arquitetura e fluxo de dados | ✅ | [02](./02-ARQUITETURA.md) |
| 3 | Inventário de páginas, rotas e formulários | ✅ | [03](./03-PAGINAS-E-ROTAS.md) |
| 4 | Referência de funções e módulos JS | ✅ | [04](./04-REFERENCIA-JAVASCRIPT.md) |
| 5 | Contratos de API (Platform + legada) | ✅ | [05](./05-INTEGRACAO-APIS.md) |
| 6 | Design system, UX e acessibilidade | ✅ | [06](./06-DESIGN-UX-ACESSIBILIDADE.md) |
| 7 | Procedimentos de build, deploy e E2E | ✅ | [07](./07-OPERACAO-DEPLOY.md), [CI](../.github/workflows/e2e.yml) |
| 8 | Relatório de testes automatizados | ✅ | [08](./08-RELATORIO-PLAYWRIGHT.md), `e2e/tests/` |
| 9 | SEO, LGPD e compliance (estado atual) | ✅ | [09](./09-SEO-LGPD-E-COMPLIANCE.md) |
| 10 | Matriz requisito → implementação → teste | ✅ | [10](./10-MATRIZ-RASTREABILIDADE.md) |
| 11 | Árvore de artefatos atualizada | ✅ | [11](./11-INVENTARIO-ARTEFATOS.md) |
| 12 | README do repositório apontando para `docs/` | ✅ | [README.md](../README.md) |
| 13 | Política de privacidade publicada | ✅ | `html/privacidade.html`, sitemap |
| 14 | Dados fictícios de contato (CNPJ, WhatsApp) documentados | ⚠️ | [09](./09-SEO-LGPD-E-COMPLIANCE.md) §6 |
| 15 | `api-base` de produção documentado para deploy | ⚠️ | [05](./05-INTEGRACAO-APIS.md) §4 |

**Parecer (27/11/2026):** o pacote documental **atende** aos parâmetros de documentação técnica profissional para o site. Pendências restantes são de **conteúdo de negócio** (dados reais de contato/CNPJ) e **configuração de produção** da API, não de lacunas estruturais na documentação.

---

## 4. Ciclo de manutenção

| Evento | Ação na documentação |
|--------|----------------------|
| Nova página HTML | Atualizar [03](./03-PAGINAS-E-ROTAS.md), [11](./11-INVENTARIO-ARTEFATOS.md), sitemap se indexável |
| Novo endpoint consumido | Atualizar [05](./05-INTEGRACAO-APIS.md), [10](./10-MATRIZ-RASTREABILIDADE.md) |
| Nova função pública em `script.js` | Atualizar [04](./04-REFERENCIA-JAVASCRIPT.md) |
| Mudança visual / token CSS | Atualizar [06](./06-DESIGN-UX-ACESSIBILIDADE.md) |
| Novo teste E2E | Atualizar [08](./08-RELATORIO-PLAYWRIGHT.md), matriz [10](./10-MATRIZ-RASTREABILIDADE.md) |
| Release / deploy | Registrar em [REVISION-HISTORY](./REVISION-HISTORY.md) |

---

## 5. Convenções editoriais

- Títulos numerados `00`–`11` para ordenação estável.
- Datas em formato **DD/MM/AAAA** (fuso do projeto: UTC−3).
- URLs de produção com domínio `www.saudemais.com.br`; dev com `localhost`.
- Evidências de teste: referenciar arquivo `e2e/tests/*.spec.mjs` ou JSON em `docs/data/`.
- Termos padronizados: ver glossário em [README.md](./README.md#convenções).

---

## 6. Referências externas (normas e boas práticas)

- [WCAG 2.1](https://www.w3.org/TR/WCAG21/) — base para [06](./06-DESIGN-UX-ACESSIBILIDADE.md)
- [LGPD — Lei 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) — [09](./09-SEO-LGPD-E-COMPLIANCE.md)
- [Google Search Central — SEO](https://developers.google.com/search/docs)
- [Schema.org](https://schema.org/) — JSON-LD na home
- [Diátaxis](https://diataxis.fr/) — estrutura deste pacote