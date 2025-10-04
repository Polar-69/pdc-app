# Banco PDC - Docker Compose

Este projeto configura um banco de dados MySQL para o sistema PDC usando Docker Compose.

## Estrutura do Projeto

```
Banco PDC/
├── docker-compose.yml      # Configuração do Docker Compose
├── database/
│   └── init.sql           # Script de inicialização do banco
├── insert_data.sql        # Dados iniciais
├── complete_data.sql      # Dados completos para todas as tabelas
├── check_db.sql          # Script para verificar dados
├── database_config.env    # Configurações para backends
├── backend_examples/      # Exemplos de configuração
├── start.sh              # Script de inicialização (Linux/Mac)
├── start.ps1             # Script de inicialização (Windows)
└── README.md             # Este arquivo
```

## Configuração

### Credenciais do Banco
- **Host**: localhost
- **Porta**: 3306
- **Database**: pdc
- **Usuário root**: root
- **Senha root**: root
- **Usuário**: pdc_user
- **Senha**: pdc123

### Portas
- **MySQL**: 3306
- **phpMyAdmin**: 8080

## Como Usar

### 1. Iniciar os Containers
```bash
docker-compose up -d
```

### 2. Verificar Status
```bash
docker-compose ps
```

### 3. Acessar phpMyAdmin
Abra seu navegador e acesse: http://localhost:8080

Credenciais do phpMyAdmin:
- **Usuário**: root
- **Senha**: root

### 4. Conectar via MySQL Client
```bash
mysql -h localhost -P 3306 -u root -p
# Senha: root
```

### 5. Executar Script de Verificação
```bash
mysql -h localhost -P 3306 -u root -proot pdc < check_db.sql
```

### 6. Parar os Containers
```bash
docker-compose down
```

### 7. Parar e Remover Volumes (CUIDADO: apaga todos os dados)
```bash
docker-compose down -v
```

## Configuração para Backends

### Arquivo de Configuração
Copie o arquivo `database_config.env` para `.env` nos seus projetos backend:

```bash
cp database_config.env .env
```

### Variáveis de Ambiente
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=pdc
DB_USER=root
DB_PASSWORD=root
```

### Exemplos por Linguagem
Veja exemplos detalhados em `backend_examples/README.md` para:
- Node.js (Express + MySQL2)
- PHP (PDO)
- Python (SQLAlchemy)
- Java (Spring Boot)
- C# (.NET)

## Estrutura do Banco

O banco de dados `pdc` contém as seguintes tabelas:

- **empresa**: Informações das empresas
- **cliente**: Dados dos clientes
- **usuario**: Usuários do sistema
- **produto**: Produtos disponíveis
- **pedido**: Pedidos realizados
- **produto_has_Pedido**: Relacionamento entre produtos e pedidos

## Dados Iniciais

O banco já vem populado com dados completos:

### 📊 Empresas (2)
- **Espetinho Express** - Centro, Goiânia
- **Churrasco & Cia** - Setor Bueno, Goiânia

### 👥 Usuários (5)
- **admin_espetinho** (Perfil: 1 - Admin)
- **gerente_espetinho** (Perfil: 2 - Gerente)
- **atendente_espetinho** (Perfil: 3 - Atendente)
- **admin_churrasco** (Perfil: 1 - Admin)
- **gerente_churrasco** (Perfil: 2 - Gerente)

### 👤 Clientes (6)
- **João Silva** - Espetinho Express
- **Mariana Oliveira** - Espetinho Express
- **Carlos Santos** - Espetinho Express
- **Ana Costa** - Espetinho Express
- **Pedro Oliveira** - Churrasco & Cia
- **Maria Silva** - Churrasco & Cia

### 🍖 Produtos (12)
- **8 tipos de espetinhos** (carne, frango, linguiça, queijo coalho, coração, vegetais, kafta, porco)
- **4 tipos de jantinhas** (com carne, frango, linguiça, vegana)

### 📦 Pedidos (6)
- Pedidos com diferentes status (Entregue, Em preparo, Cancelado)
- Diferentes formas de pagamento

### 🛒 Itens de Pedido (13)
- Relacionamentos entre produtos e pedidos com quantidades e valores

## Troubleshooting

### Se o MySQL não iniciar
```bash
# Verificar logs
docker-compose logs mysql

# Reiniciar o serviço
docker-compose restart mysql
```

### Se precisar resetar o banco
```bash
# Parar e remover volumes
docker-compose down -v

# Iniciar novamente
docker-compose up -d
```

### Verificar conectividade
```bash
# Testar conexão
docker exec -it pdc_mysql mysql -u root -proot -e "SHOW DATABASES;"
```

### Erro de Conexão nos Backends
- Verifique se o Docker está rodando: `docker-compose ps`
- Confirme as credenciais no arquivo `database_config.env`
- Teste a conexão via phpMyAdmin: http://localhost:8080 