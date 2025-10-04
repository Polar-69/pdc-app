-- Script completo para criar e configurar o banco de dados automaticamente

-- O banco 'pdc' já é criado automaticamente pelo MySQL
USE pdc;

-- Criar tabela empresa com estrutura correta
CREATE TABLE IF NOT EXISTS empresa (
    idEmpresa INT AUTO_INCREMENT PRIMARY KEY,
    nomEmpresa VARCHAR(100),
    razaoSocial VARCHAR(100),
    cnpj VARCHAR(45),
    emailCorporativo VARCHAR(45),
    telefone VARCHAR(45),
    rua VARCHAR(45),
    num VARCHAR(45),
    bairro VARCHAR(45),
    cidade VARCHAR(45),
    estado VARCHAR(45),
    cep VARCHAR(45),
    senha VARCHAR(255),  -- Campo senha com tamanho suficiente para bcrypt
    apiToken VARCHAR(255) UNIQUE,  -- Token fixo de autenticação
    perfil TINYINT NOT NULL DEFAULT 1  -- 1=admin
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- Criar tabela funcionario
CREATE TABLE IF NOT EXISTS funcionario (
    idFuncionario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,         -- senha criptografada (bcrypt)
    perfil TINYINT NOT NULL DEFAULT 1,   -- 1=admin
    ativo TINYINT NOT NULL DEFAULT 1,    -- 1=ativo, 0=inativo
    Empresa_idEmpresa INT NOT NULL,
    apiToken VARCHAR(255) NOT NULL UNIQUE,        -- token de autenticação individual
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (Empresa_idEmpresa) REFERENCES empresa(idEmpresa)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- Criar tabela cliente
CREATE TABLE IF NOT EXISTS cliente (
    idCliente INT AUTO_INCREMENT PRIMARY KEY,
    nomeCliente VARCHAR(100) NOT NULL,
    sobrenome VARCHAR(100),
    cpf VARCHAR(20) NOT NULL UNIQUE,
    telefone VARCHAR(20),
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    ativo CHAR(1) NOT NULL DEFAULT 'S',
    Empresa_idEmpresa INT,
    apiToken VARCHAR(50),
    perfil TINYINT NOT NULL DEFAULT 2, -- 2 = cliente
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (Empresa_idEmpresa) REFERENCES empresa(idEmpresa)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Criar tabela produto
-- Campo promoDia: indica o dia da semana em que o produto está em promoção
-- 1 = Segunda-feira, 2 = Terça-feira, 3 = Quarta-feira, 4 = Quinta-feira, 5 = Sexta-feira, 6 = Sábado
CREATE TABLE IF NOT EXISTS produto (
    idProduto INT AUTO_INCREMENT PRIMARY KEY,
    nomeProd VARCHAR(45),
    valorProd DECIMAL(10,2),
    descricaoProd VARCHAR(255),
    categoria TINYINT,
    ativo TINYINT,
    promoDia TINYINT,
    imagem VARCHAR(255),
    Empresa_idEmpresa INT,
    FOREIGN KEY (Empresa_idEmpresa) REFERENCES empresa(idEmpresa)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Criar tabela pedido
CREATE TABLE IF NOT EXISTS pedido (
    idPedido INT AUTO_INCREMENT PRIMARY KEY,
    valorTotal DECIMAL(10,2),
    dataHora TIMESTAMP,
    formPgto TINYINT,
    status VARCHAR(45),
    Cliente_idCliente INT,
    Empresa_idEmpresa INT,
    FOREIGN KEY (Cliente_idCliente) REFERENCES cliente(idCliente),
    FOREIGN KEY (Empresa_idEmpresa) REFERENCES empresa(idEmpresa)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Criar tabela produto_has_Pedido
CREATE TABLE IF NOT EXISTS produto_has_Pedido (
    Produto_idProduto INT,
    Pedido_idPedido INT,
    qntItem INT,
    valorItem DECIMAL(10,2),
    PRIMARY KEY (Produto_idProduto, Pedido_idPedido),
    FOREIGN KEY (Produto_idProduto) REFERENCES produto(idProduto),
    FOREIGN KEY (Pedido_idPedido) REFERENCES pedido(idPedido)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Criar tabela forma_pagamento
CREATE TABLE IF NOT EXISTS forma_pagamento (
    idFormaPagamento INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(45) NOT NULL,
    descricao VARCHAR(255),
    ativo TINYINT DEFAULT 1,
    Empresa_idEmpresa INT NOT NULL,
    FOREIGN KEY (Empresa_idEmpresa) REFERENCES empresa(idEmpresa),
    UNIQUE (nome, Empresa_idEmpresa)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;



-- Inserir apenas a empresa 'Churrasquinho da Wal' com senha já criptografada (bcrypt)
INSERT INTO empresa (nomEmpresa, razaoSocial, cnpj, emailCorporativo, telefone, rua, num, bairro, cidade, estado, cep, senha, apiToken, perfil) VALUES
('Churrasquinho da Wal', 'W.a.s Costa Churrasquinho da Wal', '11.984.074/0001-26', 'contato@churrasquinhodawal.com', '(61) 99556-5365', 'Quadra Qi 8 Conjunto I', '34', 'Guara 1', 'Brasilia', 'DF', '71010-095', '$2a$10$HEUEHay1lSPrs6SDeiHe0.H9ezEDVpOAipaPixQt3IQMfX9sjQqjS', UUID(), 1);

-- Inserir apenas um funcionário admin para a empresa
INSERT INTO funcionario (nome, email, senha, perfil, ativo, Empresa_idEmpresa, apiToken)
VALUES
('Admin Wal', 'admin@churrasquinhodawal.com', '$2a$10$HEUEHay1lSPrs6SDeiHe0.H9ezEDVpOAipaPixQt3IQMfX9sjQqjS', 1, 1, 1, UUID());

-- Inserir clientes (apenas os que têm pedidos referenciados em produto_has_Pedido)
INSERT INTO cliente (nomeCliente, sobrenome, cpf, telefone, email, senha, ativo, Empresa_idEmpresa, apiToken, perfil) VALUES
('João', 'Silva', '12345678900', '(62) 91234-5678', 'joao.silva@email.com', '$2a$10$HEUEHay1lSPrs6SDeiHe0.H9ezEDVpOAipaPixQt3IQMfX9sjQqjS', '1', 1, UUID(), 2),
('Mariana', 'Oliveira', '98765432100', '(62) 99876-5432', 'mariana.oliveira@email.com', '$2a$10$HEUEHay1lSPrs6SDeiHe0.H9ezEDVpOAipaPixQt3IQMfX9sjQqjS', '1', 1, UUID(), 2),
('Carlos', 'Santos', '11122233344', '(62) 95555-6666', 'carlos.santos@email.com', '$2a$10$HEUEHay1lSPrs6SDeiHe0.H9ezEDVpOAipaPixQt3IQMfX9sjQqjS', '1', 1, UUID(), 2),
('Ana', 'Costa', '55566677788', '(62) 97777-8888', 'ana.costa@email.com', '$2a$10$HEUEHay1lSPrs6SDeiHe0.H9ezEDVpOAipaPixQt3IQMfX9sjQqjS', '1', 1, UUID(), 2);

-- Inserir produtos (mantendo os ids para os pedidos referenciados)
INSERT INTO produto (idProduto, nomeProd, valorProd, descricaoProd, categoria, ativo, promoDia, imagem, Empresa_idEmpresa) VALUES
(1, 'Espetinho de Carne Bovina', 8.00, 'Carne bovina temperada no espeto', 1, 1, 1, 'http://localhost:4200/assets/espetos/esp-bovina.jpg', 1),
(2, 'Espetinho de Frango', 7.00, 'Frango marinado com tempero especial', 1, 1, 3, 'http://localhost:4200/assets/espetos/esp-fran.jpg', 1),
(3, 'Espetinho de Linguiça', 6.50, 'Linguiça toscana no espeto', 1, 1, 0, 'http://localhost:4200/assets/espetos/esp-ling.jpg', 1),
(4, 'Espetinho de Queijo Coalho', 6.00, 'Queijo coalho assado com orégano', 2, 1, 2, 'http://localhost:4200/assets/espetos/esp-quei.jpg', 1),
(5, 'Espetinho de Coração de Frango', 7.50, 'Coração de frango temperado', 1, 1, 0, 'http://localhost:4200/assets/espetos/esp-corfran.jpg', 1),
(6, 'Espetinho de Vegetais', 5.50, 'Legumes variados grelhados', 3, 1, 4, 'http://localhost:4200/assets/espetos/esp-veg.jpg', 1),
(7, 'Espetinho de Kafta', 8.50, 'Carne moída temperada ao estilo árabe', 1, 1, 0, 'http://localhost:4200/assets/espetos/esp-kafta.jpg', 1),
(8, 'Espetinho de Porco', 7.00, 'Carne suína no espeto', 1, 1, 5, 'http://localhost:4200/assets/espetos/esp-por.jpg', 1),
(9, 'Jantinha com Espetinho de Carne', 15.00, 'Arroz, feijão tropeiro, mandioca e espetinho de carne', 4, 1, 0, 'http://localhost:4200/assets/espetos/jantinha-carne.jpg', 1),
(10, 'Jantinha com Espetinho de Frango', 14.00, 'Arroz, vinagrete, mandioca e espetinho de frango', 4, 1, 0, 'http://localhost:4200/assets/espetos/jantinha-frango.jpg', 1),
(11, 'Jantinha com Espetinho de Linguiça', 14.00, 'Arroz, feijão, vinagrete e espetinho de linguiça', 4, 1, 0, 'http://localhost:4200/assets/espetos/jantinha-lingporco.jpg', 1),
(12, 'Jantinha com Espetinho de Queijo', 14.00, 'Arroz, feijão tropeiro, mandioca e espetinho de queijo coalho', 4, 1, 0, 'http://localhost:4200/assets/espetos/jantinha-queijo.jpg', 1),
(13, 'Jantinha com Espetinho de Carne de Porco', 15.00, 'Arroz, feijão tropeiro, mandioca e espetinho de carne de porco', 4, 1, 0, 'http://localhost:4200/assets/espetos/jantinha-carneporco.jpg', 1),
(14, 'Jantinha com Espetinho de Coração de Frango', 15.00, 'Arroz, feijão tropeiro, mandioca e espetinho de coração de frango', 4, 1, 0, 'http://localhost:4200/assets/espetos/jantinha-corfrango.jpg', 1);

-- Inserir formas de pagamento
INSERT IGNORE INTO forma_pagamento (nome, descricao, ativo, Empresa_idEmpresa) VALUES
('Dinheiro', 'Pagamento em dinheiro', 1, 1),
('Cartão de Crédito', 'Pagamento com cartão de crédito', 1, 1),
('Cartão de Débito', 'Pagamento com cartão de débito', 1, 1),
('PIX', 'Pagamento via PIX', 1, 1);

-- Inserir pedidos e itens dos pedidos (apenas os referenciados em produto_has_Pedido)
-- Pedido 1: João, valorTotal 37.00
INSERT INTO pedido (idPedido, valorTotal, dataHora, formPgto, status, Cliente_idCliente, Empresa_idEmpresa) VALUES
(1, 37.00, '2024-01-15 18:30:00', 1, 'Entregue', 1, 1);
-- Itens do pedido 1
INSERT INTO produto_has_Pedido (Produto_idProduto, Pedido_idPedido, qntItem, valorItem) VALUES
(1, 1, 2, 16.00),  -- 2 espetinhos de carne bovina
(4, 1, 1, 6.00),   -- 1 espetinho de queijo coalho
(9, 1, 1, 15.00);  -- 1 jantinha com espetinho de carne

-- Pedido 2: Mariana, valorTotal 35.00
INSERT INTO pedido (idPedido, valorTotal, dataHora, formPgto, status, Cliente_idCliente, Empresa_idEmpresa) VALUES
(2, 35.00, '2024-01-15 19:15:00', 2, 'Em preparo', 2, 1);
-- Itens do pedido 2
INSERT INTO produto_has_Pedido (Produto_idProduto, Pedido_idPedido, qntItem, valorItem) VALUES
(2, 2, 3, 21.00),  -- 3 espetinhos de frango
(10, 2, 1, 14.00); -- 1 jantinha com espetinho de frango

-- Pedido 3: Carlos, valorTotal 27.00
INSERT INTO pedido (idPedido, valorTotal, dataHora, formPgto, status, Cliente_idCliente, Empresa_idEmpresa) VALUES
(3, 27.00, '2024-01-15 20:00:00', 1, 'Entregue', 3, 1);
-- Itens do pedido 3
INSERT INTO produto_has_Pedido (Produto_idProduto, Pedido_idPedido, qntItem, valorItem) VALUES
(3, 3, 2, 13.00),  -- 2 espetinhos de linguiça
(11, 3, 1, 14.00); -- 1 jantinha com espetinho de linguiça

-- Pedido 4: Ana, valorTotal 44.00
INSERT INTO pedido (idPedido, valorTotal, dataHora, formPgto, status, Cliente_idCliente, Empresa_idEmpresa) VALUES
(4, 44.00, '2024-01-16 12:30:00', 3, 'Cancelado', 4, 1);
-- Itens do pedido 4
INSERT INTO produto_has_Pedido (Produto_idProduto, Pedido_idPedido, qntItem, valorItem) VALUES
(5, 4, 4, 30.00),  -- 4 espetinhos de coração de frango
(11, 4, 1, 14.00); -- 1 jantinha com espetinho de linguiça