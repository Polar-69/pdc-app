const { Empresa, Cliente, Funcionario } = require('../models');

module.exports = async function apiTokenAuth(req, res, next) {
  const token = req.headers['authorization']?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Token não fornecido' });

  let entidade = await Empresa.findOne({ where: { apiToken: token } });
  if (entidade) { req.empresa = entidade; req.user = entidade; return next(); }

  const funcionario = await Funcionario.findOne({ where: { apiToken: token } });
  if (funcionario) { req.funcionario = funcionario; req.user = funcionario; return next(); }

  entidade = await Cliente.findOne({ where: { apiToken: token } });
  if (entidade) { req.cliente = entidade; req.user = entidade; return next(); }

  return res.status(401).json({ message: 'Acesso permitido apenas para funcionários autenticados.' });
}; 