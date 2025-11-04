const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/auth.controller');

// Validation middleware
const loginClienteValidation = [
  body('senha').notEmpty().withMessage('Senha é obrigatória'),
  body('email').optional()
    .isEmail().withMessage('Email inválido'),
  body('cpf').optional()
    .isLength({ min: 11, max: 11 }).withMessage('CPF deve ter 11 dígitos'),
  body().custom((value, { req }) => {
    if (!req.body.email && !req.body.cpf) {
      throw new Error('Email ou CPF é obrigatório');
    }
    return true;
  })
];

const loginEmpresaValidation = [
  body('cnpj').notEmpty().withMessage('CNPJ é obrigatório')
    .isLength({ min: 14, max: 14 }).withMessage('CNPJ deve ter 14 dígitos'),
  body('senha').notEmpty().withMessage('Senha é obrigatória')
];

const funcionarioLoginValidation = [
  body('email').notEmpty().withMessage('Email é obrigatório').isEmail().withMessage('Email inválido'),
  body('senha').notEmpty().withMessage('Senha é obrigatória')
];

const cadastroEmpresaValidation = [
  body('nomEmpresa').notEmpty().withMessage('Nome da empresa é obrigatório'),
  body('razaoSocial').notEmpty().withMessage('Razão social é obrigatória'),
  body('cnpj').notEmpty().withMessage('CNPJ é obrigatório')
    .isLength({ min: 14, max: 14 }).withMessage('CNPJ deve ter 14 dígitos'),
  body('emailCorporativo').notEmpty().withMessage('Email corporativo é obrigatório')
    .isEmail().withMessage('Email inválido'),
  body('telefone').notEmpty().withMessage('Telefone é obrigatório'),
  body('rua').notEmpty().withMessage('Rua é obrigatória'),
  body('num').notEmpty().withMessage('Número é obrigatório'),
  body('bairro').notEmpty().withMessage('Bairro é obrigatório'),
  body('cidade').notEmpty().withMessage('Cidade é obrigatória'),
  body('estado').notEmpty().withMessage('Estado é obrigatório'),
  body('cep').notEmpty().withMessage('CEP é obrigatório'),
  body('senha').notEmpty().withMessage('Senha é obrigatória')
    .isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres')
];

const cadastroClienteValidation = [
  body('nomeCliente').notEmpty().withMessage('Nome é obrigatório'),
  body('sobrenome').notEmpty().withMessage('Sobrenome é obrigatório'),
  body('cpf').notEmpty().withMessage('CPF é obrigatório')
    .isLength({ min: 11, max: 11 }).withMessage('CPF deve ter 11 dígitos'),
  body('telefone').notEmpty().withMessage('Telefone é obrigatório'),
  body('email').notEmpty().withMessage('Email é obrigatório')
    .isEmail().withMessage('Email inválido'),
  body('senha').notEmpty().withMessage('Senha é obrigatória')
    .isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres'),
  body('Empresa_idEmpresa').notEmpty().withMessage('ID da empresa é obrigatório')
    .isInt().withMessage('ID da empresa deve ser um número')
];

const funcionarioCadastroValidation = [
  body('nome').notEmpty().withMessage('Nome é obrigatório'),
  body('email').notEmpty().withMessage('Email é obrigatório').isEmail().withMessage('Email inválido'),
  body('senha').notEmpty().withMessage('Senha é obrigatória').isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres'),
  body('Empresa_idEmpresa').notEmpty().withMessage('ID da empresa é obrigatório').isInt().withMessage('ID da empresa deve ser um número'),
  body('perfil').optional().isInt().withMessage('Perfil deve ser um número')
];

const solicitarRedefinicaoValidation = [
  body('email').notEmpty().withMessage('Email é obrigatório').isEmail().withMessage('Email inválido'),
  body('tipo').notEmpty().withMessage('Tipo é obrigatório').isIn(['cliente', 'funcionario']).withMessage('Tipo deve ser "cliente" ou "funcionario"')
];

const redefinirSenhaValidation = [
  body('token').notEmpty().withMessage('Token é obrigatório'),
  body('novaSenha').notEmpty().withMessage('Nova senha é obrigatória').isLength({ min: 6 }).withMessage('Nova senha deve ter no mínimo 6 caracteres')
];

const redefinirSenhaSimplesValidation = [
  body('email').notEmpty().withMessage('Email é obrigatório').isEmail().withMessage('Email inválido'),
  body('cpf').notEmpty().withMessage('CPF é obrigatório').isLength({ min: 11, max: 11 }).withMessage('CPF deve ter 11 dígitos'),
  body('tipo').notEmpty().withMessage('Tipo é obrigatório').isIn(['cliente', 'funcionario']).withMessage('Tipo deve ser "cliente" ou "funcionario"')
];

// Login routes
router.post('/cliente/login', loginClienteValidation, authController.loginCliente);
// router.post('/empresa/login', loginEmpresaValidation, authController.loginEmpresa);
router.post('/funcionario/login', funcionarioLoginValidation, authController.loginFuncionario);

// Cadastro routes
router.post('/empresa/cadastro', cadastroEmpresaValidation, authController.cadastrarEmpresa);
router.post('/cliente/cadastro', cadastroClienteValidation, authController.cadastrarCliente);
router.post('/funcionario/cadastro', funcionarioCadastroValidation, authController.cadastrarFuncionario);

// Redefinição de senha routes
// router.post('/solicitar-redefinicao', solicitarRedefinicaoValidation, authController.solicitarRedefinicaoSenha);
// router.post('/redefinir-senha', redefinirSenhaValidation, authController.redefinirSenha);
// router.get('/verificar-token/:token', authController.verificarToken);

// Redefinição simples de senha (sem token)
router.post('/redefinir-senha-simples', redefinirSenhaSimplesValidation, authController.redefinirSenhaSimples);

module.exports = router; 