# 04 — Referência JavaScript (`js/script.js`)

| Campo | Valor |
|-------|--------|
| **ID** | DOC-SM-04 |
| **Revisão** | 27/11/2026 |

**Arquivo único:** ~1.100 linhas. Carregado como script clássico — declarações `function` ficam disponíveis em `window` (útil para testes e Playwright).

## 1. Bootstrap

```javascript
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHeroCarousel();
  initMasks();
  initCepLookup();
  initPlanSelection();
  initFormValidation();
  initLoginForm();
  initClientArea();
});
```

Páginas sem os elementos esperados saem cedo (`if (!element) return`).

## 2. Módulos de inicialização

| Função | Responsabilidade | Seletores-chave |
|--------|------------------|-----------------|
| `initHeroCarousel` | Autoplay 8s, dots, setas, pausa hover, teclado | `#heroCarousel`, `.hero-slide` |
| `initNavigation` | Menu mobile, scroll suave, header sticky, popover login | `.nav-toggle`, `#formEntrar` |
| `initMasks` | Máscara CPF, telefone, CEP, data | `#cpf`, `#telefone`, `#cep`, `#nascimento` |
| `initCepLookup` | ViaCEP no blur | `#cep` |
| `initPlanSelection` | Plano do card → `#plano` | `[data-plano]` |
| `initFormValidation` | Submit cadastro → Platform API | `#formCadastro` |
| `initLoginForm` | Sign-in | `#formEntrar` |
| `initClientArea` | Portal ou link “Entrar” autenticado | `#painelCliente`, `.btn-nav-entrar` |

## 3. Utilitários de máscara e data

| Função | Entrada / saída |
|--------|-----------------|
| `maskCPF` | Dígitos → `000.000.000-00` |
| `maskPhone` | Dígitos → `(00) 00000-0000` ou fixo |
| `maskCEP` | Dígitos → `00000-000` |
| `maskBirthDate` | ISO ou dígitos → `dd/mm/aaaa` |
| `birthDateToIso` | `dd/mm/aaaa` → `yyyy-mm-dd` |
| `isValidBirthDate` | Valida calendário e futuro |

**Teste Playwright:** CPF `52998224725` → máscara `529.982.247-25`.

## 4. Validação

| Função | Uso |
|--------|-----|
| `validateForm` | Todos `[required]` + arquivos opcionais |
| `validateField` | Regras por `id` / tipo |
| `validateFileSize` | Limite `MAX_FILE_SIZE` (5 MB) |
| `validateFileField` | Feedback em `.form-error` |
| `isValidEmail` | Regex simples |
| `isValidCPF` | Dígitos verificadores |

**Teste Playwright:** `isValidCPF('529.982.247-25') === true`; sequência inválida `111.111.111-11 === false`.

## 5. API e mensagens

| Função | Descrição |
|--------|-----------|
| `getApiBase()` | Meta tag / override global |
| `leadErrorMessage` | Mapa `error.code` → texto PT |
| `leadSuccessMessage` | Mensagem + protocolo/id |
| `showFormError` | Exibe `#formError` |

### Cadastro — `initFormValidation`

- `POST ${apiBase}/api/v1/leads` com `FormData` (multipart).
- Em sucesso: limpa erros, mostra `#formSuccess`, opcionalmente atualiza nome na nav via `fetchClientProfile`.

## 6. Autenticação e portal

| Função | Endpoint / ação |
|--------|-----------------|
| `initLoginForm` | `POST /api/v1/auth/signin` (`app_id: saudemais`) |
| `fetchClientProfile` | `GET /api/v1/saudemais/me` |
| `markClientNav` | Ajusta rótulo do botão Entrar |
| `enterClientArea` | Redireciona `area-cliente.html` |
| `openClientDashboard` | Carrega painel |
| `renderClientDashboard` | Preenche DOM do portal |
| `saveClientData` | `PATCH /api/v1/saudemais/me` |
| `exportClientData` | `GET /api/v1/lgpd/data-export` → download JSON |
| `deleteClientAccount` | `POST /api/v1/lgpd/data-deletion` |
| `signOutClient` | `POST /api/v1/auth/signout` + limpa storage |
| `showLoginForm` | Sessão expirada → redirect `index.html#entrar` |
| `showPanelNotice` | `#painelAviso` |

### Constantes de domínio

```javascript
const PROPOSAL_STATUS = { pending, contacted, qualified, converted, rejected };
const DOCUMENT_LABELS = { identity, address_proof };
const CLIENT_NAME_KEY = 'saudemais_client_name';
```

## 7. Testes Playwright recomendados (funções)

| Cenário | Comando / asserção |
|---------|-------------------|
| Carrossel | 4 slides; após `.hero-carousel-next`, `activeIndex === 1` |
| Login UI | Clique `.btn-nav-entrar` → `#formEntrar` visível; foco em `#loginEmail` |
| Planos | 6 botões `[data-plano]` |
| Portal sem token | Texto do aviso na área do cliente |
| Admin | `#loadBtn` desabilitado até login |

Ver pacote `e2e/cadastro-paralelo.mjs` para teste de carga do fluxo de cadastro.