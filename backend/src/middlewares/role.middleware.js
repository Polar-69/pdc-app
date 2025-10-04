// Middleware para controle de acesso por perfil
// Uso: roleMiddleware(['admin', 'empresa']) ou roleMiddleware([0, 1])

module.exports = function roleMiddleware(perfisPermitidos) {
  return (req, res, next) => {
    // O perfil pode estar em req.user (após autenticação)
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: 'Usuário não autenticado.' });
    }
    // Suporta tanto string quanto número
    if (!perfisPermitidos.includes(user.perfil)) {
      return res.status(403).json({ message: 'Acesso negado para este perfil.' });
    }
    next();
  };
}; 