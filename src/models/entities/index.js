'use strict'; // Ativa modo estrito.
const { DataTypes: D } = require('sequelize'); // Importa módulo sequelize.
const sequelize = require('../../config/db'); // Importa módulo ../../config/db.
const id = () => ({ type: D.INTEGER, primaryKey: true, autoIncrement: true }); // Inicializa variável id.
const str = (n, allowNull = true) => ({ type: D.STRING(n), allowNull }); // Inicializa variável str.
const integer = (allowNull = true) => ({ type: D.INTEGER, allowNull }); // Inicializa variável integer.
const decimal = (p = 10) => ({ type: D.DECIMAL(p, 2), allowNull: false }); // Inicializa variável decimal.
const date = () => ({ type: D.DATE, allowNull: true }); // Inicializa variável date.
const now = (allowNull = false) => ({ type: D.DATE, allowNull, defaultValue: D.NOW }); // Inicializa variável now.
const define = (name, tableName, attrs) => sequelize.define(name, attrs, { tableName, timestamps: false, freezeTableName: true }); // Inicializa variável define.
const Categoria = define('Categoria', 'categorias', { id: id(), nome: str(60, false), descricao: str(120) }); // Mapeia entidade do banco.
const Produto = define('Produto', 'produtos', { id: id(), nome: str(100, false), descricao: D.TEXT, preco: decimal(), imagem: str(255), categoria_id: integer(false), disponivel: { type: D.BOOLEAN, allowNull: false, defaultValue: true } }); // Mapeia entidade do banco.
const ItemCardapio = define('ItemCardapio', 'itens_cardapio', { id: id(), nome: str(100, false), descricao: D.TEXT, preco: decimal(), categoria_id: integer(false), imagem: str(255) }); // Mapeia entidade do banco.
const Usuario = define('Usuario', 'usuarios', { id: id(), nome: str(100, false), email: { ...str(150, false), unique: true }, telefone: str(20), senha_hash: str(255, false) }); // Mapeia entidade do banco.
const Pedido = define('Pedido', 'pedidos', { id: id(), usuario_id: integer(), cliente: str(100), mesa: str(30), cliente_sessao: str(128), observacoes: str(500), total: { ...decimal(12), defaultValue: 0 }, status: { ...str(30), defaultValue: 'aberto' }, pagamento: str(20), finalizado_em: date(), data_criacao: now(true), data: now(), produto_id: integer(), quantidade: { ...integer(false), defaultValue: 1 }, observacao: D.TEXT }); // Mapeia entidade do banco.
const PedidoItem = define('PedidoItem', 'pedido_itens', { id: id(), pedido_id: integer(false), produto_id: integer(false), quantidade: integer(false), preco_unitario: decimal() }); // Mapeia entidade do banco.
const Despesa = define('Despesa', 'despesas_financeiras', { id: id(), descricao: str(150, false), categoria: str(80, false), data: { type: D.DATEONLY, allowNull: false }, valor_centavos: integer(false) }); // Mapeia entidade do banco.
const AdminCredencial = define('AdminCredencial', 'admin_credenciais', { usuario_admin: { ...str(80, false), primaryKey: true }, senha_hash: str(255, false), atualizado_em: now() }); // Mapeia entidade do banco.
const Recuperacao = define('Recuperacao', 'recuperacao_senha_admin', { id: id(), protocolo: { type: D.CHAR(36), allowNull: false, unique: true }, usuario_admin: str(80, false), status: { type: D.ENUM('pendente','aprovada','recusada','concluida'), allowNull: false, defaultValue: 'pendente' }, tentativas: { type: D.TINYINT.UNSIGNED, allowNull: false, defaultValue: 0 }, criado_em: now(), expira_em: { type: D.DATE, allowNull: false }, concluido_em: date() }); // Mapeia entidade do banco.
// Os aliases são usados nos includes. As FKs já existem no dump original.
function umParaMuitos(pai, filho, foreignKey, plural, singular, onDelete = 'RESTRICT') { // Define função umParaMuitos.
  pai.hasMany(filho, { foreignKey, as: plural, onDelete, onUpdate: "RESTRICT" }); // Define relacionamento um para muitos.
  filho.belongsTo(pai, { foreignKey, as: singular, onDelete, onUpdate: "RESTRICT" }); // Define associação com entidade pai.
} // Encerra estrutura de código.
umParaMuitos(Categoria, Produto, 'categoria_id', 'produtos', 'categoriaRelacionada'); // Registra associação entre models.
umParaMuitos(Categoria, ItemCardapio, 'categoria_id', 'itensCardapio', 'categoriaRelacionada'); // Registra associação entre models.
umParaMuitos(Usuario, Pedido, 'usuario_id', 'pedidos', 'usuario'); // Registra associação entre models.
umParaMuitos(Pedido, PedidoItem, 'pedido_id', 'itens', 'pedido', 'CASCADE'); // Registra associação entre models.
umParaMuitos(Produto, PedidoItem, 'produto_id', 'itensVendidos', 'produtoRelacionado'); // Registra associação entre models.
umParaMuitos(Produto, Pedido, 'produto_id', 'pedidosLegados', 'produtoLegado'); // Registra associação entre models.
module.exports = { sequelize, Categoria, Produto, ItemCardapio, Usuario, Pedido, PedidoItem, Despesa, AdminCredencial, Recuperacao }; // Exporta funcionalidades do módulo.
