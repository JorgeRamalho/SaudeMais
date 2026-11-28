# 06 — Design, UX e acessibilidade

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-06 |
| **Revisão** | 27/11/2026 |

> SEO, política de privacidade e checklists regulatórios: [09-SEO-LGPD-E-COMPLIANCE](./09-SEO-LGPD-E-COMPLIANCE.md).

## 1. Design system (`css/style.css`)

### Tokens principais (`:root`)

| Categoria | Exemplos |
|-----------|----------|
| Cores | `--color-primary` (#00786c), `--color-accent`, `--color-gold` |
| Tipografia | `--font-body` (DM Sans), `--font-display` (Playfair Display) |
| Efeitos | `--shadow-*`, `--radius-*`, `--transition` |
| Gradientes | Hero, cards de plano (6 variantes) |

Detalhamento histórico: [MAPA-ESTRUTURA.md](./MAPA-ESTRUTURA.md) §4–5.

## 2. Breakpoints

| Largura | Comportamento |
|---------|---------------|
| ≤ 1024px | Grids 2 colunas (planos, sobre, coberturas) |
| ≤ 768px | Menu hambúrguer; hero centralizado; coluna única em planos/depoimentos |
| ≤ 480px | Formulário e galeria em coluna única |

## 3. Componentes de interface

| Classe | Uso |
|--------|-----|
| `.badge` | Destaque no hero |
| `.section-tag` | Rótulo de seção |
| `.plano-card` | Cards de planos (6) |
| `.cobertura-item` | Grid de coberturas |
| `.depoimento-card` | Prova social |
| `.form-cadastro` | Cadastro principal |
| `.whatsapp-float` | CTA flutuante |
| `.painel-*` | Portal do cliente |

## 4. Acessibilidade implementada

| Recurso | Onde |
|---------|------|
| `lang="pt-BR"` | Todas as páginas HTML |
| Skip link | `Ir para o conteúdo` → `#conteudo-principal` |
| `aria-expanded` / `aria-selected` | Menu e carrossel |
| `role="alert"` / `role="status"` | Erros de formulário e avisos do painel |
| `prefers-reduced-motion` | Autoplay do carrossel desligado |
| Labels associados | Formulários com `.form-group` + `.form-error` |
| Foco no login | Playwright confirma foco em `#loginEmail` ao abrir popover |

## 5. UX — fluxos validados (Playwright)

| Fluxo | Resultado |
|-------|-----------|
| Abrir login pelo header | Formulário visível; foco no e-mail |
| Avançar carrossel | Índice ativo muda |
| Área do cliente sem sessão | Mensagem orientando login pelo site |
| Admin sem login | Botão “Carregar leads” desabilitado |

## 6. Ativos e performance

- Imagens hero em JPG + variantes WebP em `assets/images/`.
- Fontes via Google Fonts com `preconnect`.
- Peso dominante: imagens (~96% do repositório estático).

## 7. Pontos de atenção (documentados)

- Links sociais / WhatsApp podem usar placeholders (ver auditoria legada).
- Portal e admin: `noindex` ou sem entrada no sitemap — adequado para áreas privadas.