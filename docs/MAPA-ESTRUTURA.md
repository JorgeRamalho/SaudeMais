# Mapa de Estrutura — Projeto Saúde Mais

> **Snapshot histórico (07/08/2026).** Para a árvore atual, módulos E2E, CI e Platform API, use [11-INVENTARIO-ARTEFATOS](./11-INVENTARIO-ARTEFATOS.md).

> Última atualização: 07/08/2026  
> Escopo: mapeamento da pasta raiz, componentes internos e relação com o ecossistema externo.

---

## 1. Árvore completa do projeto

```
J:/area de trabalho/Fron_End/Projetos/Projeto-Saudemais/
│
├── index.html                    [525 B]   Redirecionamento → html/index.html
├── .gitignore                    [56 B]    Ignora .env, logs, arquivos de SO
├── .nojekyll                     [0 B]     Flag para GitHub Pages
├── README.md                               Documentação principal do repositório
│
├── html/
│   └── index.html                [31.9 KB] Página única (SPA estática)
│
├── css/
│   └── style.css                 [27.5 KB] Design system + todos os estilos
│
├── js/
│   └── script.js                 [10.0 KB] Lógica interativa (5 módulos)
│
├── assets/
│   └── images/
│       ├── .gitkeep                        Placeholder para manter pasta no Git
│       ├── hero-familia-1.jpg    [416 KB]  Carrossel slide 1 + galeria
│       ├── hero-familia-2.jpg    [437 KB]  Carrossel slide 2 + galeria
│       ├── hero-familia-4.jpg    [256 KB]  Carrossel slide 3 + galeria
│       └── hero-familia-5.jpg    [246 KB]  Carrossel slide 4 + galeria
│
└── docs/
    ├── AUDITORIA-COMPLETA.md               Relatório de auditoria (Playwright + análise)
    ├── MAPA-ESTRUTURA.md                   Este documento
    └── PLANO-MELHORIAS.md                  Roadmap priorizado
```

**Tamanho total estimado:** ~1,4 MB (imagens representam ~96% do peso)

---

## 2. Dependências e referências externas

### 2.1 Recursos carregados via CDN

| Recurso | Origem | Uso |
|---------|--------|-----|
| DM Sans (400–700) | fonts.googleapis.com | Tipografia de corpo e UI |
| Playfair Display (600–700) | fonts.googleapis.com | Títulos e destaques |
| 3 fotos de depoimentos | images.unsplash.com | Avatares dos depoimentos |
| API ViaCEP | viacep.com.br/ws/{cep}/json | Autopreenchimento de endereço |

### 2.2 Links externos no site

| Destino | Quantidade | Status |
|---------|------------|--------|
| Âncoras internas (`#secao`) | 21 | ✅ Funcionais |
| WhatsApp (`wa.me/5511999990000`) | 3 | ⚠️ Número placeholder |
| E-mail (`contato@saudemais.com.br`) | 1 | ⚠️ Domínio fictício |
| Links vazios (`href="#"`) | 4 | ❌ Instagram, Facebook, LinkedIn, Política de Privacidade |

---

## 3. Módulos JavaScript (`js/script.js`)

| Módulo | Função | Linhas aprox. |
|--------|--------|---------------|
| `initHeroCarousel()` | Carrossel automático (8s), dots, teclado | 1–76 |
| `initNavigation()` | Menu mobile, scroll suave, header sticky | 78–148 |
| `initMasks()` | Máscaras CPF, telefone, CEP | 150–197 |
| `initCepLookup()` | Integração ViaCEP no blur do CEP | 199–222 |
| `initPlanSelection()` | Pré-seleciona plano ao clicar no card | 224–235 |
| `initFormValidation()` | Validação, submit simulado, feedback | 237–345 |

---

## 4. Design tokens (CSS custom properties)

Definidos em `:root` no `css/style.css`:

| Categoria | Tokens principais |
|-----------|-------------------|
| **Cores** | `--color-primary` (#00786c), `--color-accent` (#02c39a), `--color-gold` (#d4a853) |
| **Tipografia** | `--font-body` (DM Sans), `--font-display` (Playfair Display) |
| **Gradientes** | `--gradient-primary`, `--gradient-hero`, 6 gradientes de planos |
| **Sombras** | `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-card` |
| **Raios** | `--radius-sm` (8px) → `--radius-xl` (28px) |
| **Transição** | `--transition` (0.3s cubic-bezier) |

---

## 5. Breakpoints responsivos

| Breakpoint | Alterações principais |
|------------|----------------------|
| **≤ 1024px** | Planos 2 colunas; sobre 2 colunas; coberturas 2 colunas; footer reorganizado |
| **≤ 768px** | Menu hambúrguer; hero centralizado; planos 1 coluna; depoimentos 1 coluna |
| **≤ 480px** | Sobre/coberturas/galeria 1 coluna; formulário em coluna única |

---

## 6. Mapeamento de pastas externas (fora da raiz)

### 6.1 Hierarquia do workspace

```
J:/area de trabalho/
└── Fron_End/                              ← Pasta-mãe de todos os projetos front-end
    ├── Arquivos/                          ← Recursos compartilhados (não vinculado ao Saúde Mais)
    ├── Imagens/                           ← Banco de imagens geral
    ├── TXT/                               ← Notas e rascunhos
    ├── Aguardando/                        ← Projetos em fila
    ├── MyHype/                            ← Projeto independente
    └── Projetos/                          ← Repositório de todos os projetos
        ├── Projeto-Saudemais/             ← ★ ESTE PROJETO
        ├── Projeto-ClinicaLeFle/
        ├── Projeto-MasterSeguros/
        ├── Projeto-Pharmadroga/
        └── ... (60+ projetos no total)
```

### 6.2 Relação com projetos similares

Projetos no mesmo ecossistema com temática de saúde/seguros:

| Projeto | Pasta | Relação potencial |
|---------|-------|-------------------|
| Clinica Le Fle | `Projeto-ClinicaLeFle` | Mesmo nicho saúde — possível reuso de componentes |
| Master Seguros | `Projeto-MasterSeguros` | Nicho seguros — padrões de formulário similares |
| Pharmadroga | `Projeto-Pharmadroga` | Nicho farmácia/saúde — paleta e identidade comparável |

### 6.3 Convenção de nomenclatura do ecossistema

Todos os projetos seguem o padrão `Projeto-{Nome}` dentro de `Fron_End/Projetos/`. O Saúde Mais usa grafia `Saudemais` (sem espaço, sem acento) — alinhado à convenção de pastas do Windows.

---

## 7. Fluxo de navegação do usuário

```
index.html (raiz)
    │
    └── redirect ──→ html/index.html
                          │
                          ├── #topo      Hero + Carrossel
                          ├── #sobre     Valores (4 cards)
                          ├── #planos    6 planos → CTA #cadastro
                          ├── #coberturas 8 serviços
                          ├── #depoimentos 3 depoimentos + galeria
                          ├── #cadastro  Formulário completo
                          └── Footer     Links + WhatsApp float
```

---

## 8. Inventário de assets

| Arquivo | Dimensões declaradas | Uso | Otimização sugerida |
|---------|---------------------|-----|---------------------|
| hero-familia-1.jpg | 1920×1080 | Hero slide 1, galeria | WebP + srcset |
| hero-familia-2.jpg | 1920×1080 | Hero slide 2, galeria | WebP + srcset |
| hero-familia-4.jpg | 1920×1080 | Hero slide 3, galeria | WebP + srcset |
| hero-familia-5.jpg | 1920×1080 | Hero slide 4, galeria | WebP + srcset |
| Favicon SVG | inline data URI | Aba do navegador | ✅ Já otimizado |
| Logo SVG | inline no HTML | Header + footer | ✅ Já otimizado |

---

## 9. Glossário de componentes visuais

| Componente | Classe CSS | Onde aparece |
|------------|-----------|--------------|
| Badge | `.badge` | Hero (corretora autorizada) |
| Section tag | `.section-tag` | Cabeçalho de cada seção |
| Trust bar | `.trust-bar` | Hero (experiência, satisfação) |
| Plano card | `.plano-card` | Seção planos (6 variantes) |
| Cobertura item | `.cobertura-item` | Grid de 8 coberturas |
| Depoimento card | `.depoimento-card` | 3 depoimentos |
| Form cadastro | `.form-cadastro` | Formulário principal |
| WhatsApp float | `.whatsapp-float` | Botão fixo inferior direito |
