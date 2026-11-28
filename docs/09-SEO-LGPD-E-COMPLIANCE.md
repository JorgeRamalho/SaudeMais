# 09 — SEO, LGPD e compliance (estado atual)

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-09 |
| **Revisão** | 27/11/2026 |
| **Fonte da verdade** | Código em `html/`, `robots.txt`, `sitemap.xml` |

> Substitui as conclusões desatualizadas da [AUDITORIA-COMPLETA](./AUDITORIA-COMPLETA.md) (agosto/2026) para itens SEO/LGPD.

---

## 1. SEO — inventário verificado

| Item | Status | Local |
|------|--------|--------|
| `lang="pt-BR"` | ✅ | `html/index.html` |
| `<title>` descritivo | ✅ | Home e `privacidade.html` |
| `meta description` | ✅ | ~155 caracteres na home |
| `meta robots` index,follow | ✅ | Home |
| `link rel="canonical"` | ✅ | Home + privacidade |
| Open Graph (`og:*`) | ✅ | Home |
| Twitter Card | ✅ | Home |
| `theme-color` | ✅ | `#00786c` |
| JSON-LD `Organization` | ✅ | Bloco `@graph` no `<head>` |
| JSON-LD `InsuranceAgency` | ✅ | Idem |
| JSON-LD `FAQPage` | ✅ | Antes de `</body>` (perguntas da seção `#faq`) |
| `robots.txt` | ✅ | Raiz + URL do sitemap |
| `sitemap.xml` | ✅ | `/`, `html/index.html`, `privacidade.html` |
| Imagens hero com `alt` descritivo | ✅ | 4 slides + galeria |
| `loading` lazy / eager | ✅ | Hero primeira imagem `eager` |
| Portal / admin fora do sitemap | ✅ | `noindex` no portal |
| Seção FAQ visível | ✅ | `#faq` (conteúdo + schema) |

### Lacunas SEO residuais

| Item | Severidade | Nota |
|------|------------|------|
| Domínio Vercel vs. `www.saudemais.com.br` em canonical | Média | Alinhar canonical/sitemap ao host de produção efetivo |
| Imagens OG em JPG grande | Baixa | Considerar asset OG dedicado + WebP (performance) |
| Admin sem `robots` | Baixa | Recomendado `noindex` ou remoção do deploy público |

---

## 2. LGPD — controles no site

| Controle | Implementação |
|----------|----------------|
| Transparência | [html/privacidade.html](../html/privacidade.html) |
| Consentimento explícito | Checkbox obrigatório `#lgpd` no cadastro |
| Finalidade / minimização | Campos alinhados à cotação de plano (documentado em [03](./03-PAGINAS-E-ROTAS.md)) |
| Direito de acesso (portabilidade) | Portal → exportação JSON (`GET /api/v1/lgpd/data-export`) |
| Direito de exclusão | Portal → `POST /api/v1/lgpd/data-deletion` |
| Área autenticada | JWT em `localStorage` — ver implicações em [02](./02-ARQUITETURA.md) |

Processamento de dados pessoais na **Platform API** (retenção, criptografia de CPF, etc.) deve estar documentada no repositório `platform-api`.

---

## 3. Acessibilidade (resumo)

| Critério | Status | Referência |
|----------|--------|------------|
| Skip link | ✅ | `#conteudo-principal` |
| Labels em formulários | ✅ | `label for=` em todos os campos obrigatórios |
| `aria-expanded` / carrossel | ✅ | [04](./04-REFERENCIA-JAVASCRIPT.md) |
| `role="alert"` em erros | ✅ | Formulários |
| `prefers-reduced-motion` | ✅ | Carrossel |
| Contraste / foco | ⚠️ | Revisão visual periódica recomendada |

Detalhes: [06](./06-DESIGN-UX-ACESSIBILIDADE.md).

---

## 4. Segurança (front-end)

| Tópico | Situação |
|--------|----------|
| HTTPS em produção | Esperado (Vercel) |
| Tokens em `localStorage` | Documentado; mitigar com HTTPS + CSP em produção |
| Upload de arquivos | Tipos e 5 MB limitados (cliente + API) |
| Painel `admin-leads.html` | Acesso por token; **não** expor sem proteção perimetral |
| Sanitização no admin | `escapeHtml` em tabela inline |

---

## 5. Dados de contato e placeholders

Ainda presentes para **marca institucional de demonstração** (validar antes de go-live comercial):

| Campo | Valor no site | Ação recomendada |
|-------|---------------|-------------------|
| WhatsApp | `wa.me/5511999990000` | Substituir número real |
| E-mail | `contato@saudemais.com.br` | Configurar caixa postal |
| CNPJ / ANS no footer | `00.000.000/0001-00` | Dados reais da corretora |
| URLs redes sociais | `instagram.com/saudemais` etc. | Confirmar perfis ativos |

---

## 6. Conformidade documental cruzada

| Auditoria antiga dizia | Situação 27/11/2026 |
|------------------------|---------------------|
| Sem canonical / OG / Twitter | **Resolvido** |
| Sem robots/sitemap | **Resolvido** |
| Sem FAQ / FAQPage | **Resolvido** |
| Sem política de privacidade | **Resolvido** (`privacidade.html`) |
| Links `href="#"` em redes | **Resolvido** (URLs reais no footer) |
| Hero sem `alt` | **Resolvido** |

Atualizar o [PLANO-MELHORIAS](./PLANO-MELHORIAS.md) conforme a seção **Status de execução** adicionada naquele arquivo.