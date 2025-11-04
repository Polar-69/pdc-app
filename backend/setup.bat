@echo off
echo 🚀 Configurando Backend para usar banco compartilhado na porta 3306...

REM Verificar se o arquivo .env já existe
if exist ".env" (
    echo ⚠️  Arquivo .env já existe. Fazendo backup...
    copy .env .env.backup
)

REM Criar arquivo .env
echo 📝 Criando arquivo .env...
(
echo # Configuração do Banco de Dados Compartilhado
echo DB_HOST=localhost
echo DB_PORT=3306
echo DB_USER=root
echo DB_PASSWORD=root
echo DB_NAME=pdc
echo.
echo # Configuração do JWT
echo JWT_SECRET=your-secret-key
echo.
echo # Configuração do Servidor
echo PORT=3000
echo NODE_ENV=development
) > .env

echo ✅ Arquivo .env criado com sucesso!

REM Instalar dependências
echo 📦 Instalando dependências...
npm install

echo 🎉 Configuração concluída!
echo.
echo 📋 Próximos passos:
echo 1. Certifique-se de que o MySQL está rodando na porta 3306
echo 2. Certifique-se de que o banco 'pdc' existe
echo 3. Execute os scripts SQL em src/database/init.sql
echo 4. Para executar localmente: npm run dev
echo 5. Para executar com Docker: docker-compose up -d
echo.
echo 🌐 O backend estará disponível em: http://localhost:3001
echo 🗄️  Banco compartilhado: localhost:3306
pause 