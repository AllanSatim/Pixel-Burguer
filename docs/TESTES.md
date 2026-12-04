# Testes e validação

## Execução

- `npm ci`: instala as dependências do lockfile.
- `npm test`: executa testes unitários, HTTP isolado, renderização EJS, validações, autenticação, scripts de interface e upload.
- `npm run test:db`: conecta ao MySQL e verifica entidades, associações, consultas e CRUD em uma transação revertida.
- `npm start`: inicia o sistema.

## Resultados verificados

| Verificação | Resultado |
|---|---|
| Suíte Node.js (`npm test`) | 67 aprovados, 0 falhas |
| Sintaxe dos arquivos JavaScript | Válida |
| Análise das seis folhas CSS | Válida |
| Carregamento de Express e Sequelize | Válido, dialeto mysql |
| Upload HTTP de PNG, JPG e WEBP | Gravação e leitura dos bytes testadas em diretório temporário |
| Upload sem admin / sem CSRF / formato inválido / acima de 5 MB | Rejeitado nos testes HTTP |
| Integração com servidor MySQL | Requer servidor em execução; teste local retornou ECONNREFUSED |
| Navegação real em navegador | Não verificada; ambiente de teste bloqueou a navegação local |

Os testes HTTP de upload utilizam sessão administrativa simulada e arquivos reais. Testes unitários não substituem a validação integrada com MySQL e navegador.

## Roteiro de validação funcional

1. Execute `npm run test:db`; confira a conexão e o rollback dos registros temporários.
2. Entre como administrador e acesse **Cadastrar produtos**.
3. Crie um produto temporário, selecione uma categoria e anexe uma foto válida. Confirme a prévia e salve.
4. Abra o cardápio ou Kids, conforme a categoria, e confira nome, preço e imagem. Atualize a página se ela já estiver aberta.
5. Edite preço e disponibilidade sem selecionar outra foto; confira que o caminho permanece. Substitua a foto e confirme a alteração.
6. Exclua somente o produto de teste sem vínculos. Produtos com pedidos não devem ser excluídos.
7. Confirme que um visitante não consegue enviar imagens ou alterar produtos; verifique a aba Network e os códigos HTTP.

O banco não precisa sofrer migração para armazenar imagens. Faça backup do banco e da pasta de uploads em conjunto.
