const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'Token não fornecido' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido' });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.perfil === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Acesso negado: requer perfil de administrador' });
  }
};

exports.isEmpresa = (req, res, next) => {
  if (req.user && req.user.tipo === 'empresa') {
    next();
  } else {
    res.status(403).json({ message: 'Acesso negado: requer autenticação de empresa' });
  }
}; 