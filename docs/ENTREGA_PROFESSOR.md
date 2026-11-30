# Entrega acadêmica — checklist do professor

Referência: `projeto-exemplo.pptx`, slides 2, 5, 7–11 e 13. Este guia organiza evidências; não comprova entregas no AVA ou commits do grupo.

| Checkpoint | Material no projeto | Evidência ainda necessária |
|---|---|---|
| C1 — Visão | `docs/VISAO.md` (proposta para o grupo validar) | Confirmar autoria, prazo e envio. |
| C2 — MVC | `app.js`, `routes`, `controllers`, `models`, `views`; arquitetura | Rodar npm start; conferir commits individuais no GitHub. |
| C3 — Dados | DER conceitual e contratos em `docs/MODELO_DADOS.md` | Sequelize, schema compatível, relação 1:N e CRUD completo de duas entidades demonstrado. |
| C4 — AJAX | README identifica as duas funções | Capturar Network de cada operação, mostrar sem recarregar e testar erro. |
| C5 — Autenticação | Cadastro, login, logout, área restrita e testes | Validar em aba anônima, com MySQL e senhas hash. |
| C6 — Segurança | Auditoria preliminar, correções e testes | Obter os 12 itens oficiais, completar testes reais e commits. |
| C7 — Publicação | README, instruções e documentação | Deploy HTTPS, URL pública, usuário de teste, evidências e testes completos. |

## Evidências no README

- Integrantes, papéis e contribuições reais.
- URL pública funcionando em aba anônima; credenciais de teste enviadas ao professor por canal privado.
- DER final de acordo com as entidades Sequelize.
- Dois prints da aba Network (Fetch/XHR), com requisições e resultado; ocultar cookies e dados pessoais.
- Resultados de testes automatizados e auditoria; distinguir pendente de aprovado.
- Fontes de terceiros e auxílio de IA, sem inventar autoria ou licenças.

