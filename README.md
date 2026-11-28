# Saúde Mais

Corretora de planos de saúde — site institucional, formulário de proposta, portal do cliente e painel admin de leads.

| | |
|--|--|
| **Produção** | https://saudemais-theta.vercel.app/ |
| **Repositório** | https://github.com/JorgeRamalho/Saudemais |
| **Documentação** | **[docs/README.md](./docs/README.md)** — pacote canônico 00–11 + conformidade [docs/00-PADRAO-E-CONFORMIDADE.md](./docs/00-PADRAO-E-CONFORMIDADE.md) |

## Stack

- Front-end: HTML, CSS, JavaScript (estático)
- Backend principal (site): Platform API — `/api/v1/*`
- Backend local opcional: `api/` (Node.js, Express, PostgreSQL)

## Execução rápida

```powershell
.\scripts\run-dev.ps1
```

Somente o site:

```powershell
npx serve . -l 5500
```

Abra `http://localhost:5500/html/index.html` (com a Platform API na URL definida em `meta[name="api-base"]`).

## Autor

**Jorge R. Barbosa** — [LinkedIn](https://www.linkedin.com/in/jorge-r-barbosa-aabb0417b/) · [GitHub](https://github.com/JorgeRamalho)