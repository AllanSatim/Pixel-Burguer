DROP DATABASE IF EXISTS pixel_burguer;  -- Atenção: apaga banco.
CREATE DATABASE pixel_burguer;  -- Cria banco.
USE pixel_burguer;  -- Seleciona banco.

CREATE TABLE categorias (  -- Cria tabela.
  id INT PRIMARY KEY AUTO_INCREMENT,  -- Define coluna.
  nome VARCHAR(60) NOT NULL,  -- Define coluna.
  descricao VARCHAR(120)  -- Define coluna.
);  -- Fecha estrutura.

INSERT INTO categorias (nome, descricao) VALUES  -- Insere registros.
('Hambúrgueres', 'Nossos hambúrgueres artesanais'),  -- Define registro.
('Acompanhamentos', 'Fritas, anéis de cebola e mais'),  -- Define registro.
('Bebidas', 'Refrigerantes, sucos e água'),  -- Define registro.
('Sobremesas', 'Doces e sobremesas deliciosas'),  -- Define registro.
('Kids', 'Pratos especiais para as crianças'),  -- Define registro.
('Promoções', 'Combos e ofertas do dia');  -- Define registro.

CREATE TABLE itens_cardapio (  -- Cria tabela.
  id INT PRIMARY KEY AUTO_INCREMENT,  -- Define coluna.
  nome VARCHAR(100) NOT NULL,  -- Define coluna.
  descricao TEXT,  -- Define coluna.
  preco DECIMAL(10,2) NOT NULL,  -- Define coluna.
  categoria_id INT NOT NULL,  -- Define coluna.
  imagem VARCHAR(255),  -- Define coluna.
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)  -- Define chave estrangeira.
);  -- Fecha estrutura.

INSERT INTO itens_cardapio (nome, descricao, preco, categoria_id, imagem) VALUES  -- Insere registros.
('Pixel Burger', 'Hambúrguer com carne artesanal, queijo, alface e tomate', 25.90, 1, 'pixel-burger.jpg'),  -- Define registro.
('Duplo Pixel', 'Dois hambúrgueres, queijo cheddar, bacon e molho especial', 34.90, 1, 'duplo-pixel.jpg'),  -- Define registro.
('Bacon Pixel', 'Hambúrguer com queijo e bastante bacon crocante', 29.90, 1, 'bacon-pixel.jpg'),  -- Define registro.
('Veggie Pixel', 'Hambúrguer vegetariano com queijo e salada fresca', 27.90, 1, 'veggie-pixel.jpg'),  -- Define registro.
('Cheddar Burger', 'Hambúrguer com muito queijo cheddar derretido', 28.90, 1, 'cheddar-burger.jpg'),  -- Define registro.
('Big Pixel', '3 carnes, queijo, bacon, ovo e molho especial', 42.90, 1, 'big-pixel.jpg'),  -- Define registro.
('Fritas Simples', 'Porção de batatas fritas crocantes', 12.90, 2, 'fritas-simples.jpg'),  -- Define registro.
('Fritas com Queijo', 'Batatas fritas cobertas com queijo derretido', 16.90, 2, 'fritas-queijo.jpg'),  -- Define registro.
('Fritas com Bacon', 'Batatas fritas com queijo e bacon crocante', 19.90, 2, 'fritas-bacon.jpg'),  -- Define registro.
('Anéis de Cebola', 'Anéis de cebola empanados e crocantes', 14.90, 2, 'aneis-cebola.jpg'),  -- Define registro.
('Batata Rústica', 'Batata assada com casca e temperos especiais', 15.90, 2, 'batata-rustica.jpg'),  -- Define registro.
('Refrigerante Lata', 'Lata 350ml — escolha sua marca', 5.90, 3, 'refri-lata.jpg'),  -- Define registro.
('Refrigerante 500ml', 'Garrafa 500ml', 7.90, 3, 'refri-500ml.jpg'),  -- Define registro.
('Refrigerante 1L', 'Garrafa 1 Litro para compartilhar', 11.90, 3, 'refri-1l.jpg'),  -- Define registro.
('Suco Natural', 'Suco de fruta natural — sabores variados', 9.90, 3, 'suco-natural.jpg'),  -- Define registro.
('Água Mineral', 'Garrafa 500ml com ou sem gás', 3.90, 3, 'agua.jpg'),  -- Define registro.
('Milkshake Chocolate', 'Milkshake cremoso de chocolate', 14.90, 4, 'milk-chocolate.jpg'),  -- Define registro.
('Milkshake Morango', 'Milkshake cremoso de morango', 14.90, 4, 'milk-morango.jpg'),  -- Define registro.
('Sorvete 3 Bolas', 'Três bolas de sorvete — sabores variados', 13.90, 4, 'sorvete.jpg'),  -- Define registro.
('Brownie com Sorvete', 'Brownie quente com sorvete de creme', 16.90, 4, 'brownie.jpg'),  -- Define registro.
('Pudim', 'Pudim de leite condensado com calda', 10.90, 4, 'pudim.jpg'),  -- Define registro.
('Mini Burger Kids', 'Hambúrguer pequeno com queijo + batatinha', 15.90, 5, 'mini-kids.jpg'),  -- Define registro.
('Nuggets Kids', '6 nuggets + batatinha + suco de caixinha', 14.90, 5, 'nuggets-kids.jpg'),  -- Define registro.
('Hot Dog Kids', 'Cachorro-quente pequeno + batatinha', 13.90, 5, 'hotdog-kids.jpg'),  -- Define registro.
('Franguinho Kids', 'Filé de frango empanado + arroz e batata', 16.90, 5, 'frango-kids.jpg'),  -- Define registro.
('Espaguete Kids', 'Macarrão com molho de tomate e queijo', 12.90, 5, 'macarrao-kids.jpg'),  -- Define registro.
('Combo 1 — Duplo + Fritas + Refri', 'Duplo Pixel + Fritas Média + Refri 500ml', 39.90, 6, 'combo1.jpg'),  -- Define registro.
('Combo 2 — Bacon + Fritas + Refri', 'Bacon Pixel + Fritas Média + Refri 500ml', 35.90, 6, 'combo2.jpg'),  -- Define registro.
('Combo Família', '4 Hambúrgueres + 2 Fritas Grandes + 2 Refris 1L', 99.90, 6, 'combo-familia.jpg'),  -- Define registro.
('Combo Kids 2', '2 pratos Kids + 2 suquinhos + batata para dividir', 28.90, 6, 'combo-kids.jpg'),  -- Define registro.
('Fim de Tarde', '2 Hambúrgueres + Fritas com queijo + 2 Refris', 59.90, 6, 'combo-tarde.jpg'),  -- Define registro.
('Cheese Burger', 'Hambúrguer simples com queijo', 19.90, 1, 'cheese-simples.jpg'),  -- Define registro.
('X-Egg', 'Hambúrguer com ovo frito e queijo', 24.90, 1, 'x-egg.jpg'),  -- Define registro.
('X-Salada', 'Hambúrguer com alface, tomate e maionese', 22.90, 1, 'x-salada.jpg'),  -- Define registro.
('Fritas Grande', 'Porção grande para compartilhar', 21.90, 2, 'fritas-grande.jpg'),  -- Define registro.
('Suco de Laranja 1L', 'Suco de laranja natural 1 Litro', 18.90, 3, 'suco-laranja-1l.jpg'),  -- Define registro.
('Água com Gás', 'Garrafa 500ml com gás', 4.50, 3, 'agua-gas.jpg'),  -- Define registro.
('Milkshake Baunilha', 'Milkshake cremoso de baunilha', 14.90, 4, 'milk-baunilha.jpg'),  -- Define registro.
('Petit Gateau', 'Bolo quente com sorvete de creme', 18.90, 4, 'petit-gateau.jpg'),  -- Define registro.
('Coxinha Kids', '2 coxinhas pequenas + suco', 11.90, 5, 'coxinha-kids.jpg'),  -- Define registro.
('Combo Almoço', 'Hambúrguer + Fritas + Salada + Suco', 32.90, 6, 'combo-almoco.jpg');  -- Define registro.
