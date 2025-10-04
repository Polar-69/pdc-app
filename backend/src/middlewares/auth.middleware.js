const jwt = require('jsonwebtoken');

// Usar a mesma chave secreta do controller
const JWT_SECRET = 'pdc-secret-key-2024';

const authMiddleware = (req, res, next) => {
  try {
    // Pegar o token do header
    const authHeader = req.headers.authorization;
    console.log('Auth Header:', authHeader);

    if (!authHeader) {
      return res.status(401).json({ message: 'Token não fornecido' });
    }

    // Verificar se o token está no formato correto
    const parts = authHeader.split(' ');
    if (parts.length !== 2) {
      return res.status(401).json({ message: 'Token mal formatado' });
    }

    const [scheme, token] = parts;
    if (!/^Bearer$/i.test(scheme)) {
      return res.status(401).json({ message: 'Token mal formatado' });
    }

    // Verificar o token
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        console.error('Erro na verificação do token:', err);
        return res.status(401).json({ message: 'Token inválido' });
      }

      // Adicionar o usuário decodificado à requisição
      req.user = decoded;
      return next();
    });
  } catch (error) {
    console.error('Erro no middleware de autenticação:', error);
    return res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// Middleware para verificar se é uma empresa
const isEmpresa = (req, res, next) => {
  if (req.user && req.user.tipo === 'empresa') {
    next();
  } else {
    res.status(403).json({ message: 'Acesso negado: requer autenticação de empresa' });
  }
};

// Middleware para verificar se é um cliente
const isCliente = (req, res, next) => {
  if (req.user && req.user.tipo === 'cliente') {
    next();
  } else {
    res.status(403).json({ message: 'Acesso negado: requer autenticação de cliente' });
  }
};

module.exports = {
  authMiddleware,
  isEmpresa,
  isCliente
}; 