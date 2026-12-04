# Sequelize / ORM — roteiro de apresentação

**O que é ORM?** Object-Relational Mapping: mapeia tabelas relacionais para objetos JavaScript. Sequelize é o ORM utilizado no Node.js; MySQL é o banco. O mysql2 é o driver usado pelo Sequelize para conversar com MySQL. O ORM gera SQL internamente; não substitui o banco.

**Onde está?** `src/config/db.js`: cria uma instância única do Sequelize com as credenciais do `.env`. `src/models/entities/index.js`: define entidades, tipos, chaves e relações. `src/models/Produto.js` e `Categoria.js`: CRUD. `src/routes` e `src/controllers`: recebem a requisição, validam e chamam a camada de dados.

**Equivalência:** uma consulta SQL como `SELECT ... WHERE id = ?` pode ser expressa com `Produto.findByPk(id, { include })`. A associação permite que o Sequelize busque o nome da categoria com o produto. Métodos usados: `findAll` (listar), `findByPk` (buscar), `create` (criar), `update` (editar), `destroy` (excluir), `bulkCreate` (itens em lote), `upsert` (admin), `transaction` (operações atômicas).

**Exemplo prático (show no código):**

```js
Categoria.hasMany(Produto, { foreignKey: 'categoria_id', as: 'produtos' });
Produto.belongsTo(Categoria, { foreignKey: 'categoria_id', as: 'categoriaRelacionada' });
// consulta com associação
await Produto.findAll({ include: [{ model: Categoria, as: 'categoriaRelacionada' }] });
```

O código real também define regras de atualização e exclusão. O relacionamento é um-para-muitos. A FK está na tabela produtos. A consulta retorna produtos com dados de sua categoria. Não ativamos `sync({ force: true })` porque o banco já existe, e não queremos apagar registros.

**Demonstração:** após `npm install`, rodar `npm run test:db` para validar o banco e mostrar o teste transacional. Iniciar `npm start`. Entrar como admin, abrir Cadastrar produtos. Criar categoria de teste, criar produto nessa categoria e selecionar uma imagem, ver o nome relacionado, editar o preço e excluir primeiro o produto e depois a categoria. Não use um produto que já tenha pedidos, pois a FK impede exclusão (HTTP 409). Mostrar alteração de disponibilidade/status sem recarregar e o cadastro/login/logout. Apagar registros de teste ao final. Se o professor pedir alteração ao vivo, explique como `where` restringe a consulta e como `include` carrega a associação.

**Perguntas prováveis:**

- Por que usar `timestamps: false`? Porque as tabelas originais não têm `createdAt` e `updatedAt` do Sequelize. Os nomes de tabela também são explícitos.
- O que é `transaction`? Agrupa operações; se a criação de um item falhar, o pedido também deve ser revertido.
- O que é MVC? Model gerencia dados, View mostra a interface, Controller recebe solicitações e coordena as regras. Rotas direcionam o HTTP e middlewares protegem o acesso.
- Por que não deletar qualquer categoria? Uma FK protege dados vinculados. A exclusão de um produto usado em pedido não pode comprometer o histórico.
- ORM sozinho garante segurança? Não. Validações, autorização, CSRF, hashes e outros cuidados continuam necessários.

Para visualizar o SQL gerado durante a demonstração, configure `DB_LOG_SQL=1` no `.env` e reinicie o servidor. Desative após a demonstração. O teste de integração requer MySQL disponível.
