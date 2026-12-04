# Modelo de dados

O arquivo `src/models/entities/index.js` mapeia as nove tabelas existentes. `tableName` explícito e `timestamps: false` evitam que o Sequelize espere nomes pluralizados automaticamente ou campos `createdAt`/`updatedAt` inexistentes. `DECIMAL`, `DATE`, `DATEONLY`, `ENUM`, tamanhos de string, valores padrão e chaves seguem o dump fornecido; o ORM não recria o schema. A validação com o servidor real está pendente.

| Entidade | Tabela | PK | Chaves estrangeiras |
|---|---|---|---|
| Categoria | categorias | id | — |
| Produto | produtos | id | categoria_id → categorias.id |
| ItemCardapio | itens_cardapio | id | categoria_id → categorias.id |
| Usuario | usuarios | id | — |
| Pedido | pedidos | id | usuario_id → usuarios.id (opcional); produto_id → produtos.id (legado/opcional) |
| PedidoItem | pedido_itens | id | pedido_id → pedidos.id; produto_id → produtos.id |
| Despesa | despesas_financeiras | id | — |
| AdminCredencial | admin_credenciais | usuario_admin | — |
| Recuperacao | recuperacao_senha_admin | id | — (protocolo único) |

```mermaid
erDiagram
    CATEGORIAS ||--o{ PRODUTOS : classifica
    CATEGORIAS ||--o{ ITENS_CARDAPIO : classifica
    USUARIOS o|--o{ PEDIDOS : realiza
    PRODUTOS o|--o{ PEDIDOS : legado
    PEDIDOS ||--o{ PEDIDO_ITENS : contem
    PRODUTOS ||--o{ PEDIDO_ITENS : compoe
```

As três entidades `Categoria`, `Produto` e `PedidoItem` (e outras) ultrapassam o mínimo do professor. A associação principal é `Categoria.hasMany(Produto, { foreignKey: 'categoria_id', as: 'produtos' })` e a inversa `Produto.belongsTo(Categoria, { foreignKey: 'categoria_id', as: 'categoriaRelacionada' })`. O `include` da consulta lista o nome da categoria juntamente com o produto. As seis relações do dump foram mapeadas, inclusive campos legados. A exclusão em cascata é apenas pedido → itens, como no SQL original. Produtos referenciados e categorias em uso não são excluídos automaticamente.

Os CRUDs apresentados são produtos e categorias; as rotas públicas de leitura e mutações administrativas protegidas estão em `src/routes`. Pedidos são gravados em transação; atualização de status e recuperação de senha administrativa usam lock de linha e transação. O cadastro de usuários persiste o telefone; o catálogo persiste o caminho da foto na coluna `produtos.imagem` (VARCHAR 255). A tabela `itens_cardapio` foi mantida por compatibilidade, mas o catálogo ativo usa `produtos`. Veja `database.sql` para os campos completos.
