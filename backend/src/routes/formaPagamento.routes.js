const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const formaPagamentoController = require('../controllers/formaPagamento.controller');
const apiTokenAuth = require('../middlewares/apiTokenAuth');

const formaPagamentoValidation = [
  body('nome').notEmpty().withMessage('Nome da forma de pagamento é obrigatório'),
  body('descricao').optional().isString().withMessage('Descrição deve ser um texto')
];

// Rotas protegidas (apenas empresa)
router.post('/', apiTokenAuth, (req, res, next) => {
  if (!req.empresa) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.empresa;
  next();
}, formaPagamentoValidation, formaPagamentoController.criarFormaPagamento);

router.get('/', apiTokenAuth, (req, res, next) => {
  if (!req.empresa) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.empresa;
  next();
}, formaPagamentoController.listarFormasPagamento);

router.get('/:id', apiTokenAuth, (req, res, next) => {
  if (!req.empresa) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.empresa;
  next();
}, formaPagamentoController.buscarFormaPagamento);

router.put('/:id', apiTokenAuth, (req, res, next) => {
  if (!req.empresa) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.empresa;
  next();
}, formaPagamentoValidation, formaPagamentoController.atualizarFormaPagamento);

router.delete('/:id', apiTokenAuth, (req, res, next) => {
  if (!req.empresa) return res.status(403).json({ message: 'Acesso negado' });
  req.user = req.empresa;
  next();
}, formaPagamentoController.excluirFormaPagamento);

module.exports = router; 