# Backend PDC

Este é o backend principal do sistema PDC (Pedido de Delivery).

## Funcionalidades

- Autenticação de clientes, funcionários e empresas
- Cadastro de clientes, funcionários e empresas
- Gerenciamento de pedidos
- Gerenciamento de produtos
- Sistema de delivery
- Redefinição simples de senha por email (com geração automática de nova senha)
- Gerenciamento de formas de pagamento

## Tecnologias Utilizadas

- Node.js
- Express
- MySQL
- Sequelize ORM
- JWT para autenticação
- Nodemailer para envio de email
- bcryptjs para hash de senhas
- express-validator para validação de dados

## Pré-requisitos

- MySQL rodando na porta 3306
- Banco de dados `pdc` criado
- Tabelas criadas conforme `src/database/init.sql`

## Configuração do Ambiente

1. Clone o repositório
2. Execute o script de configuração:
   ```bash
   # Windows
   setup.bat
   
   # Ou manualmente
   npm install
   # Copie env.example para .env e configure
   ```

3. Configure as variáveis no arquivo `.env`:
   ```env
   # Configuração do Banco de Dados Compartilhado
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=root
   DB_NAME=pdc
   
   # Configuração do JWT
   JWT_SECRET=your-secret-key
   
   # Configuração do Servidor
   PORT=3000
   NODE_ENV=development

   # Configuração de Email (Gmail)
   EMAIL_USER=seu-email@gmail.com
   EMAIL_PASS=sua-senhadeappsemespacos
   FRONTEND_URL=http://localhost:4100
   ```
   > **Atenção:**
   > - Use uma **senha de app** do Google, não a senha normal do Gmail.
   > - **Cole a senha de app sem espaços** (ex: `abcdwxyz1234mnop`).
   > - Gere a senha de app em: https://myaccount.google.com/apppasswords

## Executando o Projeto

### Opção 1: Execução Local
```bash
npm run dev
```

### Opção 2: Execução com Docker
```bash
docker-compose up -d
```

## Portas

- **Local**: http://localhost:3000
- **Docker**: http://localhost:3001

## Banco de Dados Compartilhado

Este backend usa o **mesmo banco de dados** que outros projetos do sistema:
- Banco: `pdc`
- Porta: `3306`
- Todas as tabelas são compartilhadas entre os projetos
- **Não possui MySQL próprio** - usa banco externo

## Estrutura do Projeto

```
src/
  ├── config/         # Configurações do projeto
  ├── controllers/    # Controladores da aplicação
  ├── middlewares/    # Middlewares de autenticação e validação
  ├── models/         # Modelos do Sequelize
  ├── routes/         # Rotas da API
  ├── services/       # Serviços (email, etc.)
  └── server.js       # Arquivo principal da aplicação
```

## API Endpoints

### Autenticação

#### Login
- **POST** `/api/auth/cliente/login` - Login de cliente
  ```json
  {
    "email": "cliente@exemplo.com",
    "cpf": "12345678901",
    "senha": "senha123"
  }
  ```

- **POST** `/api/auth/funcionario/login` - Login de funcionário
  ```json
  {
    "email": "funcionario@exemplo.com",
    "senha": "senha123"
  }
  ```

#### Cadastro
- **POST** `/api/auth/empresa/cadastro` - Cadastro de empresa
  ```json
  {
    "nomEmpresa": "Nome da Empresa",
    "razaoSocial": "Razão Social",
    "cnpj": "12345678901234",
    "emailCorporativo": "empresa@exemplo.com",
    "telefone": "11999999999",
    "rua": "Rua Exemplo",
    "num": "123",
    "bairro": "Bairro",
    "cidade": "Cidade",
    "estado": "SP",
    "cep": "12345-678",
    "senha": "senha123"
  }
  ```

- **POST** `/api/auth/cliente/cadastro` - Cadastro de cliente
  ```json
  {
    "nomeCliente": "Nome",
    "sobrenome": "Sobrenome",
    "cpf": "12345678901",
    "telefone": "11999999999",
    "email": "cliente@exemplo.com",
    "senha": "senha123",
    "Empresa_idEmpresa": 1
  }
  ```

- **POST** `/api/auth/funcionario/cadastro` - Cadastro de funcionário
  ```json
  {
    "nome": "Nome",
    "email": "funcionario@exemplo.com",
    "senha": "senha123",
    "Empresa_idEmpresa": 1,
    "perfil": 1
  }
  ```

#### Redefinição de Senha
- **POST** `/api/auth/redefinir-senha-simples` - Redefinição simples de senha
  ```json
  {
    "email": "usuario@exemplo.com",
    "cpf": "12345678901",
    "tipo": "cliente"
  }
  ```
  - `tipo` pode ser `cliente` ou `funcionario`
  - O sistema gera uma nova senha aleatória, atualiza no banco e envia por email

### Clientes
- **GET** `/api/clientes` - Listar todos os clientes (requer autenticação)
- **GET** `/api/clientes/:id` - Buscar cliente específico
- **PUT** `/api/clientes/:id` - Atualizar dados do cliente
- **DELETE** `/api/clientes/:id` - Deletar cliente

### Produtos
- **GET** `/api/produtos` - Listar todos os produtos (requer autenticação)
- **GET** `/api/produtos/:id` - Buscar produto específico
- **POST** `/api/produtos` - Criar novo produto
- **PUT** `/api/produtos/:id` - Atualizar produto
- **DELETE** `/api/produtos/:id` - Deletar produto

### Pedidos
- **GET** `/api/pedidos` - Listar todos os pedidos (requer autenticação)
- **GET** `/api/pedidos/:id` - Buscar pedido específico
- **POST** `/api/pedidos` - Criar novo pedido
- **PUT** `/api/pedidos/:id` - Atualizar pedido
- **PUT** `/api/pedidos/:id/status` - Atualizar status do pedido

### Formas de Pagamento
- **GET** `/api/formas-pagamento` - Listar formas de pagamento
- **GET** `/api/formas-pagamento/:id` - Buscar forma de pagamento específica
- **POST** `/api/formas-pagamento` - Criar nova forma de pagamento
- **PUT** `/api/formas-pagamento/:id` - Atualizar forma de pagamento
- **DELETE** `/api/formas-pagamento/:id` - Deletar forma de pagamento

## Autenticação

O sistema usa **API Token** para autenticação:
- Clientes recebem um token fixo no cadastro
- Funcionários recebem um token gerado automaticamente no primeiro login
- Inclua o token no header das requisições:
  ```
  Authorization: Bearer SEU_API_TOKEN
  ```

## Validações

O sistema inclui validações para:
- Email válido
- CPF com 11 dígitos
- CNPJ com 14 dígitos
- Senha com mínimo 6 caracteres
- Campos obrigatórios
- Tipos de dados corretos

## Testando o envio de email isoladamente

Se quiser testar o envio de email fora do backend, crie um arquivo `testeEmail.js` com o seguinte conteúdo:

```js
const nodemailer = require('nodemailer');

const EMAIL_USER = 'seu-email@gmail.com';
const EMAIL_PASS = 'sua-senhadeappsemespacos';
const DESTINATARIO = 'destinatario@exemplo.com';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
});

const mailOptions = {
  from: EMAIL_USER,
  to: DESTINATARIO,
  subject: 'Teste de envio de email via Node.js',
  text: 'Se você recebeu este email, está tudo funcionando!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Erro ao enviar email:', error);
  } else {
    console.log('Email enviado com sucesso! ID:', info.messageId);
  }
});
```

- Instale o nodemailer: `npm install nodemailer`
- Rode: `node testeEmail.js`

## Dicas de Debug para Email

- Sempre use senha de app do Google **sem espaços**.
- Confira se as variáveis de ambiente estão sendo lidas corretamente (veja o log do backend).
- Se rodar em Docker, garanta que o `.env` está sendo carregado corretamente.
- Se receber erro 535/BadCredentials, gere uma nova senha de app e atualize o `.env`.
- Teste o envio de email com o script isolado acima para descartar problemas de ambiente.

## Middlewares

O sistema inclui middlewares para:
- **CORS**: Configurado para permitir requisições do frontend
- **Autenticação**: Verificação de API Token
- **Validação**: Validação de dados de entrada
- **Logging**: Log detalhado de requisições e respostas
- **Segurança**: Helmet para headers de segurança

## Respostas Padrão

O sistema usa um formato padrão de resposta:
```json
{
  "success": true,
  "message": "Operação realizada com sucesso",
  "data": { ... }
}
```

Em caso de erro:
```json
{
  "success": false,
  "message": "Mensagem de erro",
  "errors": [ ... ]
}
``` 