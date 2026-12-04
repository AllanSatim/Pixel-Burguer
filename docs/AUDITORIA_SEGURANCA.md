# Segurança

O slide 9 do professor informa 12 itens; somente cinco são nomeados no exemplo (1 bcrypt, 3 escape, 7 dono, 9 limite de login, 10 segredos). Os demais abaixo são sugestões de verificação, não uma reprodução da lista oficial.

| Item | Implementação / evidência | Pendente |
|---|---|---|
| 1 bcrypt (oficial) | bcryptjs, leitura de Scrypt legado; testes passaram | Conferir hash de cadastro no MySQL |
| 2 autenticação (proposto) | Teste de conta simulado | Login real conta/admin |
| 3 escape (oficial) | EJS escapado e texto DOM, CSP; testes EJS | Teste de XSS em browser |
| 4 entrada (proposto) | Preço, tamanho, IDs, telefone/e-mail, testes | Casos no banco real |
| 5 injeção (proposto) | Métodos ORM e argumentos estruturados | Testes reais de entradas especiais |
| 6 área restrita (proposto) | Middleware e HTTP isolado testados | Acesso em aba anônima no site completo |
| 7 dono do recurso (oficial) | Identificador de sessão definido pelo servidor; testes simulados | Duas contas e dois pedidos reais |
| 8 CSRF (proposto) | Cookie assinado/token e teste HTTP | Conferir AJAX em navegador |
| 9 limite de login (oficial) | Middleware testado; 10 tentativas por janela/IP | Validar política real e deploy |
| 10 segredos (oficial) | .env excluído do repositório, seed sem contas privadas | Rotacionar chaves expostas e inspecionar histórico do Git original |
| 11 sessão/logout (proposto) | Testes de sessão e logout passaram | HTTPS, reinício, cookies no deploy |
| 12 recuperação (proposto) | Transação ORM, bloqueio de linha e autorização vinculada ao navegador | Fluxo de redefinição real completo |

A auditoria de dependências, o pen test e a validação end-to-end dependem de execução no ambiente de implantação. O uso de ORM não garante segurança sozinho. Contato, sessão e rate limit em memória são limitações da versão acadêmica.

**Upload:** autenticação administrativa, CSRF, limite de 5 MB, formatos permitidos, checagem de assinatura, nome UUID e rejeição de conteúdo inválido. A checagem não equivale a decodificação completa, antivírus ou análise de malware.
