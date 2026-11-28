# Plano de Melhorias — Saúde Mais

> Roadmap priorizado com base na auditoria de 07/08/2026  
> Organizado em 4 fases com estimativa de esforço

---

## Status de execução (reconciliação 27/11/2026)

Itens da **Fase 1** já implementados no código (documentados em [09-SEO-LGPD](./09-SEO-LGPD-E-COMPLIANCE.md)):

- [x] Canonical, Open Graph, Twitter Card, `meta robots`
- [x] `robots.txt` e `sitemap.xml`
- [x] `alt` no carrossel hero
- [x] Skip link
- [x] Página `privacidade.html` + link no footer e formulário
- [x] Seção FAQ + JSON-LD `FAQPage`
- [x] Links de redes sociais com URLs (não `href="#"`)
- [x] Suite E2E Playwright + CI (`.github/workflows/e2e.yml`)
- [x] Pacote documental 00–11

Pendências reais de **negócio/conteúdo** (não bloqueiam o pacote documental):

- [ ] CNPJ, ANS, WhatsApp e e-mails corporativos definitivos
- [ ] `api-base` e canonical alinhados ao domínio de produção final
- [ ] Otimização WebP/`srcset` e asset OG dedicado (performance)

---

## Fase 1 — Correções rápidas (1–2 dias)

Objetivo: resolver lacunas críticas sem alterar arquitetura.

### 1.1 SEO e metadados

- [ ] Adicionar `<link rel="canonical">` em `html/index.html`
- [ ] Adicionar meta tags Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`)
- [ ] Adicionar Twitter Card (`twitter:card`, `twitter:title`, `twitter:description`)
- [ ] Adicionar `<meta name="robots" content="index, follow">`
- [ ] Criar `robots.txt` na raiz
- [ ] Criar `sitemap.xml` na raiz

**Snippet sugerido para `<head>`:**

```html
<link rel="canonical" href="https://www.saudemais.com.br/html/index.html">
<meta property="og:type" content="website">
<meta property="og:title" content="Saúde Mais | Planos de Saúde com Confiança e Cuidado">
<meta property="og:description" content="Corretora de planos de saúde com atendimento humanizado e descontos exclusivos.">
<meta property="og:image" content="https://www.saudemais.com.br/assets/images/og-cover.jpg">
<meta property="og:url" content="https://www.saudemais.com.br/">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
```

### 1.2 Acessibilidade imediata

- [ ] Adicionar `alt` descritivo nas 4 imagens do carrossel hero
- [ ] Adicionar link "Ir para o conteúdo" (`skip-link`) no início do `<body>`
- [ ] Corrigir overflow horizontal do menu mobile (`width: 100vw` → `inset: 0`)

### 1.3 Links e dados reais

- [ ] Substituir `href="#"` das redes sociais por URLs reais
- [ ] Atualizar telefone WhatsApp placeholder `(11) 99999-0000`
- [ ] Atualizar CNPJ e registro ANS no footer
- [ ] Criar modal ou página de Política de Privacidade

---

## Fase 2 — Otimização e conteúdo (3–5 dias)

Objetivo: melhorar performance, SEO avançado e conteúdo.

### 2.1 Performance de imagens

- [ ] Converter `hero-familia-*.jpg` para WebP (manter JPG como fallback)
- [ ] Implementar `<picture>` com srcset responsivo
- [ ] Redimensionar imagens para max 1920px (já estão nesse tamanho — comprimir qualidade)
- [ ] Baixar fotos Unsplash localmente (eliminar dependência externa)
- [ ] Criar imagem `og-cover.jpg` (1200×630) para compartilhamento social

**Meta de peso:** reduzir de ~1.35 MB para ~400 KB total de imagens.

### 2.2 SEO avançado

- [ ] Adicionar JSON-LD `Organization` + `LocalBusiness`
- [ ] Adicionar JSON-LD `FAQPage` (se criar seção FAQ)
- [ ] Adicionar seção FAQ com 5–8 perguntas frequentes
- [ ] Incluir menção geográfica (cidades/regiões atendidas)

### 2.3 UX do formulário

- [ ] Validar tamanho de arquivo no JS (máx. 5MB)
- [ ] Adicionar indicador de progresso (etapas: Dados → Contato → Endereço → Documentos)
- [ ] Melhorar feedback de loading no CEP (spinner durante fetch)

---

## Fase 3 — Integração e backend (1–2 semanas)

Objetivo: tornar o site funcional em produção.

### 3.1 Backend do formulário

Opções avaliadas:

| Opção | Prós | Contras |
|-------|------|---------|
| **Formspree / Getform** | Zero backend, rápido | Limite gratuito, menos controle |
| **Google Apps Script** | Gratuito, planilha como DB | Menos profissional |
| **API REST própria** | Controle total, LGPD | Requer servidor |
| **WhatsApp API** | Canal direto com cliente | Sem registro formal |

**Recomendação:** API REST (Node.js/Express ou serverless Vercel/Netlify) com envio de e-mail + armazenamento seguro.

### 3.2 Segurança

- [ ] HTTPS obrigatório em produção
- [ ] Rate limiting no endpoint de cadastro
- [ ] Sanitização de inputs no servidor
- [ ] Criptografia de CPF em repouso
- [ ] Política de retenção de dados (LGPD)

### 3.3 Analytics

- [ ] Google Analytics 4 ou Plausible (privacy-friendly)
- [ ] Eventos de conversão: clique em CTA, envio de formulário, clique WhatsApp
- [ ] Google Search Console após deploy

---

## Fase 4 — Evolução arquitetural (opcional, 2–4 semanas)

Objetivo: preparar o projeto para escala e manutenção de longo prazo.

### 4.1 Refatoração de código

```
css/
├── base/
│   ├── _reset.css
│   ├── _variables.css
│   └── _typography.css
├── components/
│   ├── _buttons.css
│   ├── _cards.css
│   ├── _form.css
│   └── _header.css
├── layout/
│   ├── _hero.css
│   ├── _sections.css
│   └── _footer.css
└── style.css          ← @import dos módulos

js/
├── modules/
│   ├── carousel.js
│   ├── navigation.js
│   ├── masks.js
│   ├── cep.js
│   └── form.js
└── main.js            ← entry point (type="module")
```

### 4.2 Tooling (se necessário)

- [ ] Adicionar `package.json` com scripts de build
- [ ] Prettier + ESLint para padronização
- [ ] Script de otimização de imagens (`npm run optimize`)
- [ ] Playwright tests automatizados (`npm run test:e2e`)
- [ ] GitHub Actions para CI (lint + test + deploy)

### 4.3 Expansão de páginas

| Página | Prioridade | Descrição |
|--------|------------|-----------|
| Política de Privacidade | Alta | Exigência LGPD |
| Termos de Uso | Alta | Proteção jurídica |
| Blog/Artigos | Média | SEO de conteúdo |
| Página por plano | Baixa | Landing pages dedicadas |
| Área do cliente | Baixa | Pós-venda |

---

## Organização de pastas — estado alvo

```
Projeto-Saudemais/
├── index.html
├── robots.txt                    ← NOVO
├── sitemap.xml                   ← NOVO
├── README.md                     ← CRIADO
├── .gitignore
├── .nojekyll
│
├── html/
│   └── index.html
│
├── css/
│   └── style.css                 (futuro: modularizado)
│
├── js/
│   └── script.js                 (futuro: ES modules)
│
├── assets/
│   ├── images/
│   │   ├── hero/                 ← FUTURO: subpastas por contexto
│   │   ├── testimonials/
│   │   └── og-cover.jpg
│   └── icons/                    ← FUTURO: SVGs sociais
│
└── docs/
    ├── AUDITORIA-COMPLETA.md     ← CRIADO
    ├── MAPA-ESTRUTURA.md         ← CRIADO
    └── PLANO-MELHORIAS.md        ← ESTE DOCUMENTO
```

---

## Cronograma sugerido

```
Semana 1    ██████████ Fase 1 (SEO, a11y, links)
Semana 2    ██████████ Fase 2 (imagens, FAQ, UX form)
Semana 3-4  ██████████ Fase 3 (backend, analytics)
Semana 5+   ████████░░ Fase 4 (refatoração — conforme necessidade)
```

---

## Métricas de sucesso

| Métrica | Atual (estimado) | Meta |
|---------|-------------------|------|
| Lighthouse Performance | ~75 | ≥ 90 |
| Lighthouse SEO | ~65 | ≥ 95 |
| Lighthouse Accessibility | ~80 | ≥ 90 |
| Lighthouse Best Practices | ~85 | ≥ 95 |
| Peso total da página | ~1.4 MB | ≤ 500 KB |
| Taxa de conversão (formulário) | N/A | ≥ 3% |
| Tempo de carregamento (3G) | ~3s | ≤ 2s |

---

## Checklist pré-deploy

- [ ] Todos os links funcionais (zero `href="#"`)
- [ ] Dados reais (CNPJ, ANS, telefone, e-mail)
- [ ] Política de Privacidade publicada
- [ ] Open Graph testado (https://developers.facebook.com/tools/debug/)
- [ ] Formulário enviando dados com sucesso
- [ ] HTTPS configurado
- [ ] Google Search Console verificado
- [ ] Teste em Chrome, Firefox, Safari, Edge
- [ ] Teste em iOS Safari e Android Chrome
- [ ] Backup do banco de dados de leads
