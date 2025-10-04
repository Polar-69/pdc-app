const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const clienteController = require('../controllers/cliente.controller');
const { authMiddleware, isEmpresa } = require('../middlewares/auth.middleware');
const apiTokenAuth = require('../middlewares/apiTokenAuth');

// Validation middleware
const clienteValidation = [
  body('nomeCliente').notEmpty().withMessage('Nome é obrigatório'),
  body('sobrenome').notEmpty().withMessage('Sobrenome é obrigatório'),
  body('cpf').notEmpty().withMessage('CPF é obrigatório')
    .isLength({ min: 11, max: 11 }).withMessage('CPF deve ter 11 dígitos'),
  body('telefone').notEmpty().withMessage('Telefone é obrigatório'),
  body('email').notEmpty().withMessage('Email é obrigatório')
    .isEmail().withMessage('Email inválido'),
  body('senha').notEmpty().withMessage('Senha é obrigatória')
    .isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres')
];

// Cliente routes (apenas para empresas)
router.get('/', authMiddleware, isEmpresa, clienteController.listarClientes);
router.get('/:id', authMiddleware, isEmpresa, clienteController.buscarCliente);
router.post('/', clienteValidation, clienteController.criarCliente);
router.put('/:id', authMiddleware, isEmpresa, clienteValidation, clienteController.atualizarCliente);
router.delete('/:id', authMiddleware, isEmpresa, clienteController.desativarCliente);

// Exemplo: proteger rota de perfil do cliente
router.get('/me', apiTokenAuth, (req, res) => {
  if (!req.cliente) return res.status(403).json({ message: 'Acesso negado' });
  res.json(req.cliente);
});

// Proteger histórico de pedidos do cliente
router.get('/meus-pedidos', apiTokenAuth, (req, res, next) => {
  if (!req.cliente) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.cliente; // Para compatibilidade com controller
  next();
}, require('../controllers/pedido.controller').listarPedidosCliente);

module.exports = router; 