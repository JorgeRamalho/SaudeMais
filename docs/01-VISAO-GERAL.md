# 01 — Visão geral e produto

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-01 |
| **Revisão** | 27/11/2026 |

## 1. Resumo executivo

O **Saúde Mais** é um site de conversão para corretora de planos de saúde: apresenta planos, coberturas, prova social, FAQ e um **formulário de cadastro** que cria conta + proposta na **Platform API**. Usuários autenticados acessam o **portal do cliente** para acompanhar status, editar dados, baixar dados (LGPD) ou excluir conta.

## 2. Objetivos de negócio

| Objetivo | Como o site atende |
|----------|-------------------|
| Gerar leads qualificados | Formulário completo + upload de documentos |
| Transmitir confiança | Hero, valores, depoimentos, FAQ, selos visuais |
| Recorrência / retenção | Login + área do cliente com status da proposta |
| Conformidade | Checkbox LGPD, página de privacidade, export/delete no portal |
| Operação interna | `admin-leads.html` para listar/atualizar leads (Platform API) |

## 3. Personas

1. **Visitante** — Pesquisa plano; navega seções; pode iniciar cadastro.
2. **Cliente cadastrado** — Entra com e-mail/senha; usa portal.
3. **Operador interno** — Autentica no painel admin de leads (papel elevado na API).

## 4. Jornadas principais

```mermaid
flowchart LR
  A[Entrada no site] --> B{Navegação}
  B --> C[#planos]
  B --> D[#cadastro]
  C --> D
  D --> E[POST /api/v1/leads]
  E --> F[Conta criada + token opcional]
  F --> G[area-cliente.html]
  B --> H[Entrar no header]
  H --> I[POST /api/v1/auth/signin]
  I --> G
```

## 5. Escopo funcional (in scope)

- Landing page única com múltiplas seções (âncoras).
- Máscaras e validação client-side (CPF, telefone, CEP, data, arquivos).
- Integração ViaCEP.
- Carrossel do hero com autoplay acessível.
- Portal do cliente (CRUD parcial da proposta + LGPD).
- Página de política de privacidade.
- Painel admin de leads (script inline).
- API legada local (`api/`) para cadastros Postgres (fluxo alternativo / legado).

## 6. Fora de escopo (neste repositório)

- App mobile nativo.
- Pagamento online.
- Emissão automática de apólice.

## 7. Ambientes

| Ambiente | URL / porta | Observação |
|----------|-------------|------------|
| Produção (estático) | Vercel — ver README raiz | `api-base` deve apontar para API de produção |
| Dev — site | `http://localhost:5500` ou `5501` | `serve` ou `python -m http.server` |
| Dev — Platform API | `http://localhost:3000` | Meta padrão em `html/index.html` |
| Dev — API legada | `http://localhost:3002` | `npm run api:dev` |