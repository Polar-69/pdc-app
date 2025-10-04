const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const pedidoController = require('../controllers/pedido.controller');
const apiTokenAuth = require('../middlewares/apiTokenAuth');

// Validation middleware
const pedidoValidation = [
  body('Cliente_idCliente').notEmpty().withMessage('ID do cliente é obrigatório')
    .isInt({ min: 1 }).withMessage('ID do cliente inválido'),
  body('Empresa_idEmpresa').notEmpty().withMessage('ID da empresa é obrigatório')
    .isInt({ min: 1 }).withMessage('ID da empresa inválido'),
  body('formPgto').notEmpty().withMessage('Forma de pagamento é obrigatória')
    .isInt({ min: 1 }).withMessage('Forma de pagamento inválida'),
  body('produtos').isArray().withMessage('Produtos deve ser um array')
    .notEmpty().withMessage('Lista de produtos não pode estar vazia'),
  body('produtos.*.Produto_idProduto').notEmpty().withMessage('ID do produto é obrigatório')
    .isInt({ min: 1 }).withMessage('ID do produto inválido'),
  body('produtos.*.qntItem').notEmpty().withMessage('Quantidade é obrigatória')
    .isInt({ min: 1 }).withMessage('Quantidade deve ser maior que zero'),
  body('produtos.*.valorItem').notEmpty().withMessage('Valor do item é obrigatório')
    .isFloat({ min: 0 }).withMessage('Valor do item inválido')
];

// Pedido routes
// Rotas para empresas/funcionários
router.get('/', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, pedidoController.listarPedidos);

router.get('/estatisticas', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, pedidoController.estatisticasPedidos);

router.get('/:id', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, pedidoController.buscarPedido);

router.put('/:id/status', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, pedidoController.atualizarStatusPedido);

// Rota protegida para criar pedido (apenas cliente autenticado)
router.post('/', apiTokenAuth, (req, res, next) => {
  if (!req.cliente) return res.status(401).json({ precisaLogin: true, message: 'É necessário estar logado como cliente para criar um pedido.', dadosPedido: req.body });
  req.user = req.cliente;
  next();
}, pedidoController.criarPedido);

module.exports = router; 