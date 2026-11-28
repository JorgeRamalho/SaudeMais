# Auditoria Completa — Saúde Mais

> **Documento histórico (07/08/2026).** Várias conclusões abaixo foram superadas pelo código e pela documentação canônica: [09-SEO-LGPD-E-COMPLIANCE](./09-SEO-LGPD-E-COMPLIANCE.md), [08-RELATORIO-PLAYWRIGHT](./08-RELATORIO-PLAYWRIGHT.md), [00-PADRAO-E-CONFORMIDADE](./00-PADRAO-E-CONFORMIDADE.md). Mantido apenas como registro da auditoria original.

> Data: 07/08/2026  
> Método: Análise estática de código + varredura Playwright em `http://127.0.0.1:5502/html/index.html`  
> Viewports testados: Desktop 1440×900, Tablet 768×1024, Mobile 375×812

---

## Resumo executivo

| Área | Nota | Status |
|------|------|--------|
| **Layout e identidade visual** | 8.5/10 | ✅ Muito bom |
| **Tipografia** | 8.0/10 | ✅ Bom |
| **Responsividade** | 7.5/10 | ⚠️ Ajustes menores |
| **Usabilidade (UX)** | 8.0/10 | ✅ Bom |
| **Acessibilidade** | 7.0/10 | ⚠️ Melhorias necessárias |
| **SEO** | 5.0/10 | ❌ Lacunas críticas |
| **Performance** | 6.5/10 | ⚠️ Imagens pesadas |
| **Código / Arquitetura** | 8.5/10 | ✅ Bem estruturado |

**Veredicto:** Site visualmente profissional, com design system sólido e interações funcionais. As maiores oportunidades estão em SEO, metadados sociais, otimização de imagens e links placeholder.

---

## 1. SEO (Search Engine Optimization)

### 1.1 O que está implementado ✅

| Item | Valor |
|------|-------|
| `<html lang="pt-BR">` | Correto |
| `<title>` | "Saúde Mais \| Planos de Saúde com Confiança e Cuidado" — descritivo, com keyword |
| `<meta name="description">` | Presente (155 caracteres) — dentro do limite ideal |
| `<meta name="viewport">` | Configurado corretamente |
| Hierarquia de headings | 1× H1, 5× H2, 22× H3 — estrutura lógica |
| `loading="lazy"` | Imagens abaixo da dobra |
| `loading="eager"` | Primeira imagem do hero |
| Favicon | SVG inline (leve e escalável) |
| `preconnect` | Google Fonts otimizado |

### 1.2 Lacunas críticas ❌

| Item | Impacto | Recomendação |
|------|---------|--------------|
| Sem `<link rel="canonical">` | Alto | Adicionar URL canônica em `html/index.html` |
| Sem Open Graph (`og:*`) | Alto | Impede preview em WhatsApp, Facebook, LinkedIn |
| Sem Twitter Card | Médio | Adicionar `twitter:card`, `twitter:title`, `twitter:image` |
| Sem JSON-LD (Schema.org) | Alto | Adicionar `Organization`, `LocalBusiness`, `FAQPage` |
| Sem `robots.txt` | Médio | Criar na raiz para controle de indexação |
| Sem `sitemap.xml` | Médio | Criar mesmo para SPA de página única |
| Imagens do hero com `alt=""` | Alto | 4 slides sem texto alternativo descritivo |
| Links `href="#"` | Médio | 4 links mortos (redes sociais + privacidade) |
| Sem `<meta name="robots">` | Baixo | Definir `index, follow` explicitamente |

### 1.3 Análise de conteúdo para SEO

**Keywords naturais presentes:** planos de saúde, corretora, cotação, cobertura, consultas, exames, internação, LGPD.

**Oportunidades de conteúdo:**
- Adicionar seção FAQ (perguntas frequentes sobre planos)
- Incluir menção a cidades/regiões atendidas
- Adicionar texto alternativo rico nas imagens do carrossel
- Criar página de Política de Privacidade real (exigência LGPD)

---

## 2. Usabilidade (UX)

### 2.1 Pontos fortes ✅

| Aspecto | Detalhe |
|---------|---------|
| **Navegação** | Menu fixo com 5 âncoras + CTA "Cadastre-se" |
| **Scroll suave** | `scroll-behavior: smooth` + JS customizado |
| **Header adaptativo** | Transparente no hero → branco ao rolar |
| **CTAs claros** | "Solicitar cotação grátis" e "Ver planos" no hero |
| **Seleção de plano** | Clicar em "Quero este plano" pré-seleciona no formulário ✅ testado |
| **Validação de formulário** | 12 campos obrigatórios validados em tempo real ✅ testado |
| **Máscaras de input** | CPF, telefone e CEP formatados automaticamente |
| **Autopreenchimento CEP** | ViaCEP integrado no blur |
| **Feedback de sucesso** | Mensagem após envio com auto-hide (8s) |
| **WhatsApp flutuante** | Acesso rápido em todas as telas |
| **Barra de confiança** | "+15 anos", "98% satisfação", "100% transparente" |

### 2.2 Pontos de atenção ⚠️

| Aspecto | Problema | Sugestão |
|---------|----------|----------|
| **Formulário longo** | 13 campos + upload de documentos pode intimidar | Dividir em etapas (wizard) ou marcar campos opcionais com mais clareza |
| **Submit simulado** | Formulário não envia dados a backend | Integrar com API, Formspree, ou WhatsApp |
| **Links sociais** | Emojis como ícones (📷📘💼) | Substituir por SVGs acessíveis com labels |
| **Política de privacidade** | Link `href="#"` — não funciona | Criar página/modal com texto LGPD real |
| **Dados fictícios** | CNPJ 00.000.000/0001-00, ANS 000000 | Substituir por dados reais antes do deploy |
| **Touch targets** | 18 elementos < 44×44px no mobile | Aumentar área clicável dos dots e links sociais |
| **Menu mobile** | Fecha ao rolar (comportamento correto) mas sem animação de ícone hambúrguer → X | Adicionar transição visual do toggle |

### 2.3 Testes Playwright — Resultados

| Teste | Resultado |
|-------|-----------|
| Menu mobile abre/fecha | ✅ Passou |
| Header muda ao scroll | ✅ Passou |
| Carrossel avança (próximo slide) | ✅ "Famílias protegidas" → "Vida em família" |
| Seleção de plano no card | ✅ Plano "Ouro" selecionado no `<select>` |
| Validação formulário vazio | ✅ 12 erros exibidos |
| Validação CPF inválido | ✅ "CPF inválido." exibido |
| Console errors | ✅ 0 erros, 0 warnings |
| Tempo DOMContentLoaded | 483ms |
| Tempo load completo | 644ms |
| Recursos carregados | 14 arquivos (~1.416 KB) |

---

## 3. Responsividade

### 3.1 Desktop (1440×900) ✅

- Layout em 3 colunas para planos
- Header com navegação horizontal completa
- Hero com overlay gradiente e conteúdo à esquerda
- Footer em grid 3 colunas + box de cotação

### 3.2 Tablet (768×1024) ✅

- Planos em 2 colunas
- Coberturas em 2 colunas
- Footer reorganizado (brand full-width)
- Formulário mantém 2 colunas

### 3.3 Mobile (375×812) ⚠️

- Menu hambúrguer funcional
- Hero centralizado com texto legível
- Planos em coluna única
- Galeria de satisfação em 2 colunas (480px: 1 coluna)
- **Observação:** overflow horizontal detectado com menu aberto (causado por `width: 100vw` no `.nav-links`) — corrigível com `width: 100%` ou `inset: 0`

### 3.4 Grid responsivo — resumo

```
Desktop (>1024)    Tablet (768-1024)    Mobile (<768)
─────────────      ─────────────────    ─────────────
Planos: 3 col      Planos: 2 col        Planos: 1 col
Sobre: 4 col       Sobre: 2 col         Sobre: 1 col*
Coberturas: 4 col  Coberturas: 2 col    Coberturas: 1 col*
Depoimentos: 3 col Depoimentos: 3 col   Depoimentos: 1 col
Galeria: 4 col     Galeria: 4 col       Galeria: 2 col

* A partir de 480px
```

---

## 4. Layout e identidade visual

### 4.1 Conceito

O site comunica **confiança, cuidado e profissionalismo** no setor de saúde suplementar. A proposta visual equilibra:

- **Humanização** — fotos de famílias no hero, emojis estratégicos, linguagem acolhedora
- **Autoridade** — barra de confiança, depoimentos, registro ANS
- **Conversão** — CTAs em verde, formulário destacado, WhatsApp flutuante

### 4.2 Paleta de cores

| Cor | Hex | Uso semântico |
|-----|-----|---------------|
| Verde primário | `#00786c` | Confiança, saúde, ação principal |
| Verde claro | `#00a896` | Gradientes, hover states |
| Verde accent | `#02c39a` | Destaques, badges |
| Verde escuro | `#005f56` | Footer, textos de ênfase |
| Dourado | `#d4a853` | Plano Ouro |
| Texto principal | `#1a2e2b` | Alta legibilidade |
| Fundo | `#f8fbfb` | Limpo, clínico |

**Avaliação:** Paleta coerente e bem aplicada. O verde-azulado transmite saúde sem clichê de "cruz vermelha". Gradientes nos planos diferenciam tiers visualmente.

### 4.3 Componentes visuais

| Componente | Qualidade | Observação |
|------------|-----------|------------|
| Logo SVG | ✅ Excelente | Gradiente, cruz médica, monograma "SM" |
| Cards de planos | ✅ Muito bom | Badges coloridos, preço destacado, desconto visível |
| Hero overlay | ✅ Muito bom | Gradiente escuro garante legibilidade do texto branco |
| Formulário | ✅ Bom | Card elevado com sombra, seções organizadas |
| Footer | ✅ Muito bom | Box de cotação integrado, hierarquia clara |
| Carrossel | ✅ Bom | Autoplay 8s, dots, setas, caption dinâmica |

### 4.4 Consistência

- Border-radius uniforme (8–28px via tokens)
- Sombras com tom verde (não preto puro) — reforça identidade
- Espaçamento de seções: 96px vertical — respiração adequada
- Em `<em>` com gradient text — recurso visual recorrente e elegante

---

## 5. Tipografia e texto

### 5.1 Fontes

| Função | Família | Pesos | Avaliação |
|--------|---------|-------|-----------|
| Corpo / UI | DM Sans | 400, 500, 600, 700 | ✅ Moderna, legível, profissional |
| Títulos | Playfair Display | 600, 700 | ✅ Elegante, contraste com sans-serif |
| Fallback | system-ui, Georgia | — | ✅ Adequado |

### 5.2 Escala tipográfica

| Elemento | Tamanho | Método |
|----------|---------|--------|
| H1 | 2rem → 3.25rem | `clamp()` — fluido ✅ |
| H2 | 1.75rem → 2.5rem | `clamp()` — fluido ✅ |
| H3 | 1.25rem | Fixo |
| Corpo | 16px / 1.6 line-height | Padrão acessível ✅ |
| Badge | 0.85rem | Adequado |
| Footer legal | 0.8rem | Pode ser pequeno demais para alguns usuários |

### 5.3 Tom de voz e copywriting

| Aspecto | Avaliação |
|---------|-----------|
| Clareza | ✅ Linguagem direta, sem jargão excessivo |
| Persuasão | ✅ Urgência suave ("descontos exclusivos", "cotação grátis") |
| Confiança | ✅ "transparência", "sem letras miúdas", "LGPD" |
| Emojis | ⚠️ Usados com moderação — profissional mas informal |
| Slogan | ✅ "Mais saúde, mais cuidado, mais tranquilidade" — memorável |

---

## 6. Estratégias de desenvolvimento

### 6.1 Arquitetura atual

```
Abordagem: Static Site (sem build step)
├── Separação de concerns: HTML / CSS / JS em pastas distintas
├── Design tokens via CSS custom properties
├── JavaScript modular por função (não classes)
├── Sem dependências npm — zero node_modules
└── Deploy-ready para GitHub Pages (.nojekyll)
```

### 6.2 Pontos fortes da arquitetura

- **Simplicidade** — qualquer hospedagem estática serve
- **Manutenibilidade** — código legível, funções nomeadas, comentários por seção
- **Performance de dev** — sem compilação, edição direta
- **Acessibilidade parcial** — aria-labels, roles, estados de formulário

### 6.3 Limitações e evolução sugerida

| Limitação | Evolução sugerida |
|-----------|-------------------|
| CSS monolítico (1.383 linhas) | Dividir em `_variables.css`, `_components.css`, `_layout.css` |
| JS sem módulos ES | Migrar para `type="module"` com imports |
| Sem testes automatizados | Adicionar Playwright tests no CI |
| Imagens não otimizadas | Pipeline de build com sharp/squoosh |
| Formulário sem backend | Integrar API REST ou serverless function |
| Sem versionamento de assets | Adicionar hash nos nomes para cache busting |

---

## 7. Acessibilidade (a11y)

### 7.1 Implementado ✅

- `aria-label` em 17 elementos (logo, carrossel, WhatsApp, redes sociais)
- `aria-expanded` no menu toggle
- `aria-selected` nos dots do carrossel
- `role="tablist"` no carrossel
- Labels associados a todos os inputs (`for`/`id`)
- `autocomplete` em campos relevantes
- Contraste texto branco sobre overlay escuro no hero — adequado
- Navegação por teclado no carrossel (setas ← →)

### 7.2 Melhorias necessárias ⚠️

| Item | WCAG | Ação |
|------|------|------|
| Imagens hero com `alt=""` | 1.1.1 | Adicionar descrições significativas |
| Emojis como únicos ícones sociais | 1.1.1 | Adicionar texto ou SVG com `aria-hidden` |
| Sem `skip to content` link | 2.4.1 | Adicionar link "Ir para conteúdo" |
| Foco visível em alguns elementos | 2.4.7 | Revisar `:focus-visible` em todos os interativos |
| Carrossel sem `aria-live` | 4.1.3 | Adicionar `aria-live="polite"` na caption |
| Sem `prefers-reduced-motion` | 2.3.3 | Respeitar preferência do SO para animações |

---

## 8. Performance

| Métrica | Valor | Avaliação |
|---------|-------|-----------|
| DOMContentLoaded | 483ms | ✅ Bom |
| Load completo | 644ms | ✅ Bom |
| Recursos totais | 14 | ✅ Leve |
| Transferência total | ~1.416 KB | ⚠️ Imagens dominam |
| Imagens hero (4×) | ~1.35 MB | ❌ Precisa otimização |
| CSS | 27.5 KB | ✅ Aceitável |
| JS | 10 KB | ✅ Excelente |
| Google Fonts | 2 famílias, 6 pesos | ⚠️ Considerar self-hosting |

### Recomendações de performance

1. Converter JPGs para **WebP** (economia estimada: 60–70%)
2. Implementar `<picture>` com srcset para responsive images
3. Self-host fontes com `font-display: swap`
4. Adicionar `fetchpriority="high"` na primeira imagem do hero
5. Lazy-load depoimentos do Unsplash com placeholder

---

## 9. Segurança e conformidade

| Item | Status |
|------|--------|
| LGPD — checkbox de consentimento | ✅ Presente |
| LGPD — política de privacidade | ❌ Link morto |
| `rel="noopener"` em links externos | ✅ WhatsApp |
| Upload de arquivos — validação client-side | ⚠️ Apenas `accept` attribute — sem validação de tamanho no JS |
| Dados sensíveis (CPF) | ⚠️ Sem criptografia — depende de backend futuro |
| HTTPS | N/A (ambiente local) — obrigatório em produção |

---

## 10. Matriz de prioridades

| Prioridade | Item | Esforço |
|------------|------|---------|
| 🔴 P0 | Adicionar Open Graph + canonical | Baixo |
| 🔴 P0 | Texto alt nas imagens do hero | Baixo |
| 🔴 P0 | Criar Política de Privacidade real | Médio |
| 🔴 P0 | Integrar backend do formulário | Alto |
| 🟡 P1 | Otimizar imagens (WebP) | Médio |
| 🟡 P1 | Adicionar JSON-LD Schema.org | Baixo |
| 🟡 P1 | Substituir dados placeholder (CNPJ, telefone) | Baixo |
| 🟡 P1 | Corrigir overflow mobile no menu | Baixo |
| 🟢 P2 | Dividir CSS em módulos | Médio |
| 🟢 P2 | Adicionar seção FAQ | Médio |
| 🟢 P2 | Self-host fontes | Baixo |
| 🟢 P2 | Testes Playwright automatizados | Médio |

---

## Apêndice: Screenshots da auditoria

Capturas realizadas durante a varredura Playwright:

- Desktop hero (1440×900)
- Desktop full page
- Mobile hero (375×812)
- Mobile full page
- Tablet planos (768×1024)

*Screenshots salvos na sessão Playwright — não versionados no repositório.*
