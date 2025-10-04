const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const produtoController = require('../controllers/produto.controller');
const apiTokenAuth = require('../middlewares/apiTokenAuth');

// Validation middleware
const produtoValidation = [
  body('nomeProd').notEmpty().withMessage('Nome do produto é obrigatório'),
  body('valorProd').notEmpty().withMessage('Valor é obrigatório')
    .isFloat({ min: 0 }).withMessage('Valor deve ser maior que zero'),
  body('descricaoProd').notEmpty().withMessage('Descrição é obrigatória'),
  body('categoria').notEmpty().withMessage('Categoria é obrigatória')
    .isInt({ min: 1 }).withMessage('Categoria inválida')
];

// Rotas públicas
router.get('/cardapio/:empresaId', produtoController.getCardapio);
router.get('/ofertas/:empresaId', produtoController.getOfertas);
router.get('/ofertas-dia/:empresaId', produtoController.getOfertasDoDia);

// Rotas protegidas (apenas funcionário)
router.get('/', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, produtoController.listarProdutos);

router.get('/:id', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, produtoController.buscarProduto);

router.post('/', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, produtoValidation, produtoController.criarProduto);

router.put('/:id', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, produtoValidation, produtoController.atualizarProduto);

router.delete('/:id', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, produtoController.desativarProduto);

// Atualizar oferta do dia para uma empresa (garante apenas uma por dia)
router.put('/oferta-dia/:empresaId', apiTokenAuth, (req, res, next) => {
  if (!req.funcionario) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.funcionario;
  next();
}, produtoController.atualizarOfertaDoDia);

module.exports = router; 