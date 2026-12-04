# Checklist de entrega — guia do professor

Fonte: `projeto-exemplo.pptx`, slides 2 (escopo e stack), 5 (checkpoints), 7 (MVC/DER), 8 (AJAX/login), 9 (auditoria), 10 (README/deploy), 11 (avaliação), 13 (IA e segredos).

| Requisito | Implementação | Evidência necessária |
|---|---|---|
| Express e MVC | Implementado, estrutura `src` equivalente ao exemplo | `npm start` com Sequelize instalado |
| Sequelize ORM | Implementado no código, dependência declarada | `npm install`, `npm run test:db` |
| 3 entidades / 1 relação 1:N | 9 entidades e 6 relações mapeadas | Teste DB e DER no README |
| CRUD de 2 entidades | Produtos + categorias, API e tela admin | Demonstração real de criar, listar, editar e excluir |
| EJS com layout | Páginas e partials EJS, gestão administrativa | 15 páginas renderizadas em teste; validar aparência no navegador |
| 2 AJAX com fetch | Estoque e status do pedido | Dois prints atualizados de Network e erro sem servidor |
| Cadastro/login/logout/área restrita | Autenticação e sessão com ORM | Testar conta/admin em aba anônima e isolamento de histórico |
| Segurança | Testes unitários/HTTP passaram; checklist proposto | Obter 12 itens oficiais, testar MySQL e browser, npm audit, registrar correções |
| README, Git e deploy | README, DER e guia; Git e deploy a verificar | URL pública, usuário teste, commits reais de cada membro, evidência AVA |


A equipe deve registrar os commits próprios, confirmar o checklist oficial completo de segurança, reunir evidências AJAX e informar o endereço publicado e usuário de teste. A documentação técnica não comprova prazos ou entregas no AVA.
