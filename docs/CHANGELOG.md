# Histórico de alterações

## Revisão 2.2.0 — Comentários na mesma linha

- Comentários curtos reposicionados para o final das instruções em JS, CSS, EJS, SQL e SVG. Configuração `.env.example` também usa comentários à direita; `.gitignore` mantém comentários separados porque comentários inline modificariam os padrões.
- Preservadas as regras de negócio, as dependências, a organização e os recursos. As árvores sintáticas JavaScript e CSS foram comparadas; tags executáveis EJS e conteúdo estrutural conferidos.
- 17 testes de segurança e cardápio passaram novamente; integração completa com dependências e MySQL permanece pendente.

## 2.2.0 — Comentários, organização e documentação

- Comentários curtos em português nos JS, CSS, EJS, SQL, SVG e configurações que aceitam comentários. Não inserir comentários dentro de literais JS/SQL, strings CSS ou JSON.
- Comparação de árvores sintáticas JS e CSS sem comentários; conteúdo das views comparado excluindo anotações. As mudanças deliberadas de organização foram aplicadas depois dessa comparação.
- Teste de cardápio movido da raiz para `tests/cardapioController.test.js`, com import corrigido.
- Controller alternativo movido para `legacy/controllers/`; versões CSS e JS antigas movidas para `legacy/assets/` sem substituir os recursos ativos.
- Cópias idênticas de imagens removidas de `assets/images/`. Alias `/assets/images/` aponta para `public/images/`; demais aliases `/assets/` preservados.
- Removidos três stubs vazios sem referência: `routes/admin.js`, `routes/produtos.js`, `controllers/produtoController.js`. A API de produtos segue registrada via `routes/cardapio.js`.
- Models, consultas, schema e dados receberam somente comentários. Nenhuma implementação do Sequelize, alteração de contrato do banco ou alteração intencional das regras de segurança.
- Preservados os dados JSON e o lockfile, exceto versão do pacote raiz. A folha CSS extensa foi mantida para não alterar a cascata sem teste visual.

## 2.1.0 — Segurança

bcrypt, CSRF, limites de login, cabeçalhos, sessões, recuperação, autenticação de conta, documentação e testes. Ver auditoria e guia da equipe de dados.

