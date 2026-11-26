-- Apaga o banco se já existir e cria de novo
DROP DATABASE IF EXISTS pixel_burguer;
CREATE DATABASE pixel_burguer;
USE pixel_burguer;

-- Tabela de Categorias
CREATE TABLE categorias (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(60) NOT NULL,
  descricao VARCHAR(120)
);

-- Insere as 6 categorias
INSERT INTO categorias (nome, descricao) VALUES
('Hambúrgueres', 'Nossos hambúrgueres artesanais'),
('Acompanhamentos', 'Fritas, anéis de cebola e mais'),
('Bebidas', 'Refrigerantes, sucos e água'),
('Sobremesas', 'Doces e sobremesas deliciosas'),
('Kids', 'Pratos especiais para as crianças'),
('Promoções', 'Combos e ofertas do dia');

-- Tabela de Itens do Cardápio
CREATE TABLE itens_cardapio (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT,
  preco DECIMAL(10,2) NOT NULL,
  categoria_id INT NOT NULL,
  imagem VARCHAR(255),
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- Insere os 46 itens de exemplo
INSERT INTO itens_cardapio (nome, descricao, preco, categoria_id, imagem) VALUES
('Pixel Burger', 'Hambúrguer com carne artesanal, queijo, alface e tomate', 25.90, 1, 'pixel-burger.jpg'),
('Duplo Pixel', 'Dois hambúrgueres, queijo cheddar, bacon e molho especial', 34.90, 1, 'duplo-pixel.jpg'),
('Bacon Pixel', 'Hambúrguer com queijo e bastante bacon crocante', 29.90, 1, 'bacon-pixel.jpg'),
('Veggie Pixel', 'Hambúrguer vegetariano com queijo e salada fresca', 27.90, 1, 'veggie-pixel.jpg'),
('Cheddar Burger', 'Hambúrguer com muito queijo cheddar derretido', 28.90, 1, 'cheddar-burger.jpg'),
('Big Pixel', '3 carnes, queijo, bacon, ovo e molho especial', 42.90, 1, 'big-pixel.jpg'),
('Fritas Simples', 'Porção de batatas fritas crocantes', 12.90, 2, 'fritas-simples.jpg'),
('Fritas com Queijo', 'Batatas fritas cobertas com queijo derretido', 16.90, 2, 'fritas-queijo.jpg'),
('Fritas com Bacon', 'Batatas fritas com queijo e bacon crocante', 19.90, 2, 'fritas-bacon.jpg'),
('Anéis de Cebola', 'Anéis de cebola empanados e crocantes', 14.90, 2, 'aneis-cebola.jpg'),
('Batata Rústica', 'Batata assada com casca e temperos especiais', 15.90, 2, 'batata-rustica.jpg'),
('Refrigerante Lata', 'Lata 350ml — escolha sua marca', 5.90, 3, 'refri-lata.jpg'),
('Refrigerante 500ml', 'Garrafa 500ml', 7.90, 3, 'refri-500ml.jpg'),
('Refrigerante 1L', 'Garrafa 1 Litro para compartilhar', 11.90, 3, 'refri-1l.jpg'),
('Suco Natural', 'Suco de fruta natural — sabores variados', 9.90, 3, 'suco-natural.jpg'),
('Água Mineral', 'Garrafa 500ml com ou sem gás', 3.90, 3, 'agua.jpg'),
('Milkshake Chocolate', 'Milkshake cremoso de chocolate', 14.90, 4, 'milk-chocolate.jpg'),
('Milkshake Morango', 'Milkshake cremoso de morango', 14.90, 4, 'milk-morango.jpg'),
('Sorvete 3 Bolas', 'Três bolas de sorvete — sabores variados', 13.90, 4, 'sorvete.jpg'),
('Brownie com Sorvete', 'Brownie quente com sorvete de creme', 16.90, 4, 'brownie.jpg'),
('Pudim', 'Pudim de leite condensado com calda', 10.90, 4, 'pudim.jpg'),
('Mini Burger Kids', 'Hambúrguer pequeno com queijo + batatinha', 15.90, 5, 'mini-kids.jpg'),
('Nuggets Kids', '6 nuggets + batatinha + suco de caixinha', 14.90, 5, 'nuggets-kids.jpg'),
('Hot Dog Kids', 'Cachorro-quente pequeno + batatinha', 13.90, 5, 'hotdog-kids.jpg'),
('Franguinho Kids', 'Filé de frango empanado + arroz e batata', 16.90, 5, 'frango-kids.jpg'),
('Espaguete Kids', 'Macarrão com molho de tomate e queijo', 12.90, 5, 'macarrao-kids.jpg'),
('Combo 1 — Duplo + Fritas + Refri', 'Duplo Pixel + Fritas Média + Refri 500ml', 39.90, 6, 'combo1.jpg'),
('Combo 2 — Bacon + Fritas + Refri', 'Bacon Pixel + Fritas Média + Refri 500ml', 35.90, 6, 'combo2.jpg'),
('Combo Família', '4 Hambúrgueres + 2 Fritas Grandes + 2 Refris 1L', 99.90, 6, 'combo-familia.jpg'),
('Combo Kids 2', '2 pratos Kids + 2 suquinhos + batata para dividir', 28.90, 6, 'combo-kids.jpg'),
('Fim de Tarde', '2 Hambúrgueres + Fritas com queijo + 2 Refris', 59.90, 6, 'combo-tarde.jpg'),
('Cheese Burger', 'Hambúrguer simples com queijo', 19.90, 1, 'cheese-simples.jpg'),
('X-Egg', 'Hambúrguer com ovo frito e queijo', 24.90, 1, 'x-egg.jpg'),
('X-Salada', 'Hambúrguer com alface, tomate e maionese', 22.90, 1, 'x-salada.jpg'),
('Fritas Grande', 'Porção grande para compartilhar', 21.90, 2, 'fritas-grande.jpg'),
('Suco de Laranja 1L', 'Suco de laranja natural 1 Litro', 18.90, 3, 'suco-laranja-1l.jpg'),
('Água com Gás', 'Garrafa 500ml com gás', 4.50, 3, 'agua-gas.jpg'),
('Milkshake Baunilha', 'Milkshake cremoso de baunilha', 14.90, 4, 'milk-baunilha.jpg'),
('Petit Gateau', 'Bolo quente com sorvete de creme', 18.90, 4, 'petit-gateau.jpg'),
('Coxinha Kids', '2 coxinhas pequenas + suco', 11.90, 5, 'coxinha-kids.jpg'),
('Combo Almoço', 'Hambúrguer + Fritas + Salada + Suco', 32.90, 6, 'combo-almoco.jpg');
