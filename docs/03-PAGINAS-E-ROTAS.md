# 03 — Inventário de páginas e rotas

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-03 |
| **Revisão** | 27/11/2026 |

> Evidência Playwright: HTTP 200 em todas as rotas listadas (27/11/2026, `localhost:5501`).

## 1. Mapa de URLs

| Rota (dev) | Arquivo | Indexável | Script | Propósito |
|------------|---------|-----------|--------|-----------|
| `/` | `index.html` → `html/index.html` | Sim | `script.js` | Landing + cadastro + login |
| `/html/index.html` | idem | Sim | idem | Canonical de produção |
| `/html/privacidade.html` | privacidade | Sim | — | Política LGPD |
| `/html/area-cliente.html` | portal | **noindex** | `script.js` | Dashboard autenticado |
| `/html/area-do-cliente.html` | duplicata funcional | **noindex** | `script.js` | Alias do portal |
| `/html/admin-leads.html` | admin | Não declarado | inline | Gestão de leads |

**Sitemap publicado:** `sitemap.xml` — inclui `/`, `html/index.html`, `privacidade.html` (não lista portal nem admin).

## 2. Landing (`html/index.html`)

### 2.1 Seções (IDs)

| ID | Título (H2/H1) | Navegação |
|----|----------------|-----------|
| `#topo` | Hero | Logo / menu |
| `#sobre` | Confiança construída com transparência | Menu |
| `#planos` | Escolha o plano ideal… | Menu + 6 CTAs |
| `#coberturas` | Cobertura completa… | Menu |
| `#depoimentos` | Pacientes satisfeitos… | Menu |
| `#faq` | Perguntas frequentes | Menu |
| `#cadastro` | Preencha seu cadastro | Menu + CTAs de planos |

### 2.2 Formulários

**`formEntrar`** (popover no header)

| Campo | ID | Tipo | Regras |
|-------|-----|------|--------|
| E-mail | `loginEmail` | email | obrigatório |
| Senha | `loginSenha` | password | min 8 |

**`formCadastro`** — 21 controles (incl. botões/checkbox)

| Grupo | Campos principais |
|-------|-------------------|
| Identificação | `nome`, `cpf`, `rg`, `nascimento` |
| Plano | `plano` (select) |
| Conta | `email`, `telefone`, `senha`, `confirmarSenha` |
| Endereço | `cep`, `rua`, `numero`, `complemento`, `bairro`, `cidade`, `estado` |
| Documentos | `docIdentidade`, `docComprovante` (PDF/JPG/PNG, máx. 5 MB) |
| Outros | `observacoes`, `lgpd` (checkbox obrigatório) |

### 2.3 Links (amostra Playwright)

- **36** links totais na home
- **25** âncoras internas (`#`)
- **6** externos
- **5** internos entre páginas

## 3. Portal (`area-cliente.html`)

| Elemento | ID | Comportamento sem token |
|----------|-----|-------------------------|
| Painel | `painelCliente` | Exibe aviso: *Entre pelo site para abrir esta área.* |
| Conteúdo | `painelConteudo` | Oculto |
| Form edição | `formPainelDados` | 11 campos (telefone, plano, endereço, observações) |

Ações: exportar JSON (`painelExportar`), excluir conta (`painelExcluir`), sair (`painelSair`).

## 4. Admin (`admin-leads.html`)

| Função (inline) | Descrição |
|-----------------|-----------|
| `escapeHtml` | Sanitização para tabela |
| `formatDocuments` | Links para anexos |
| `apiBase()` | Lê input `#apiBase` |
| `showError` | Feedback na UI |
| `loadLeads` | GET `/api/v1/saudemais/leads` |

Fluxo: login → token em `saudemais_admin_token` → carregar leads → PATCH status.

## 5. Privacidade

Página estática jurídica; **7** links; sem JavaScript; meta description dedicada.

## 6. SEO / metadados (home)

| Meta | Valor |
|------|-------|
| `description` | Corretora, atendimento humanizado |
| `canonical` | `https://www.saudemais.com.br/html/index.html` |
| Open Graph + Twitter Card | Configurados |
| JSON-LD | `Organization` + `InsuranceAgency` |