const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const { Cliente, Empresa, Funcionario } = require('../models');
const { Op } = require('sequelize');
const { v4: uuidv4 } = require('uuid');
const { enviarEmailNovaSenha } = require('../services/emailService');

// Definir JWT_SECRET como uma constante
const JWT_SECRET = 'pdc-secret-key-2024';

// Login de cliente
exports.loginCliente = async (req, res) => {
  try {
    const { email, cpf, senha } = req.body;
    if (!email && !cpf) {
      return res.status(400).json({ message: 'Email ou CPF é obrigatório' });
    }
    const whereCondition = {};
    if (email) whereCondition.email = email;
    if (cpf) whereCondition.cpf = cpf;
    const cliente = await Cliente.findOne({ where: whereCondition });
    if (!cliente) {
      return res.status(401).json({ message: 'Cliente não encontrado' });
    }
    if (cliente.ativo !== 'S' && cliente.ativo !== '1' && cliente.ativo !== 1) {
      return res.status(401).json({ message: 'Conta desativada' });
    }
    const senhaValida = await bcrypt.compare(senha, cliente.senha);
    if (!senhaValida) {
      return res.status(401).json({ message: 'Senha inválida' });
    }
    // Retornar o apiToken fixo salvo no banco
    res.json({
      apiToken: cliente.apiToken,
      cliente: {
        id: cliente.idCliente,
        nome: cliente.nomeCliente,
        sobrenome: cliente.sobrenome,
        cpf: cliente.cpf,
        email: cliente.email,
        telefone: cliente.telefone
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ message: 'Erro ao realizar login' });
  }
};

// Login de funcionário
exports.loginFuncionario = async (req, res) => {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios' });
    }
    const funcionario = await Funcionario.findOne({ where: { email } });
    if (!funcionario) {
      return res.status(401).json({ message: 'Funcionário não encontrado' });
    }
    if (!funcionario.ativo) {
      return res.status(401).json({ message: 'Funcionário inativo' });
    }
    const senhaValida = await bcrypt.compare(senha, funcionario.senha);
    if (!senhaValida) {
      return res.status(401).json({ message: 'Senha inválida' });
    }
    // Gere um apiToken se não existir
    if (!funcionario.apiToken) {
      funcionario.apiToken = uuidv4();
      await funcionario.save();
    }
    res.json({
      apiToken: funcionario.apiToken,
      funcionario: {
        id: funcionario.idFuncionario,
        nome: funcionario.nome,
        email: funcionario.email,
        perfil: funcionario.perfil,
        Empresa_idEmpresa: funcionario.Empresa_idEmpresa
      }
    });
  } catch (error) {
    console.error('Erro no login do funcionário:', error);
    res.status(500).json({ message: 'Erro ao realizar login' });
  }
};

// Cadastro de cliente
exports.cadastrarCliente = async (req, res) => {
  try {
    const { 
      nomeCliente,
      sobrenome,
      cpf,
      telefone,
      email,
      senha,
      Empresa_idEmpresa
    } = req.body;

    // Verificar se o CPF já existe
    const clienteExistente = await Cliente.findOne({
      where: { cpf }
    });

    if (clienteExistente) {
      return res.status(400).json({ message: 'CPF já cadastrado' });
    }

    // Verificar se a empresa existe
    const empresa = await Empresa.findByPk(Empresa_idEmpresa);
    if (!empresa) {
      return res.status(400).json({ message: 'Empresa não encontrada' });
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Criar cliente
    const cliente = await Cliente.create({
      nomeCliente,
      sobrenome,
      cpf,
      telefone,
      email,
      senha: senhaHash,
      ativo: 'S',
      Empresa_idEmpresa
    });

    // Gerar token JWT
    const token = jwt.sign(
      { 
        id: cliente.idCliente,
        cpf: cliente.cpf,
        tipo: 'cliente',
        empresaId: cliente.Empresa_idEmpresa
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Cliente cadastrado com sucesso',
      token,
      cliente: {
        id: cliente.idCliente,
        nome: cliente.nomeCliente,
        sobrenome: cliente.sobrenome,
        cpf: cliente.cpf,
        email: cliente.email,
        telefone: cliente.telefone,
        empresa: {
          id: empresa.idEmpresa,
          nome: empresa.nomEmpresa
        }
      }
    });
  } catch (error) {
    console.error('Erro no cadastro:', error);
    res.status(500).json({ 
      message: 'Erro ao cadastrar cliente',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Cadastro de empresa
exports.cadastrarEmpresa = async (req, res) => {
  try {
    const { 
      nomEmpresa,
      razaoSocial,
      cnpj,
      emailCorporativo,
      telefone,
      rua,
      num,
      bairro,
      cidade,
      estado,
      cep,
      senha 
    } = req.body;

    // Verificar se o CNPJ já existe
    const empresaExistente = await Empresa.findOne({
      where: { cnpj }
    });

    if (empresaExistente) {
      return res.status(400).json({ message: 'CNPJ já cadastrado' });
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(senha, 10);

    const apiToken = uuidv4();

    // Criar empresa
    const empresa = await Empresa.create({
      nomEmpresa,
      razaoSocial,
      cnpj,
      emailCorporativo,
      telefone,
      rua,
      num,
      bairro,
      cidade,
      estado,
      cep,
      senha: senhaHash,
      apiToken
    });

    res.status(201).json({
      message: 'Empresa cadastrada com sucesso',
      apiToken: empresa.apiToken,
      empresa: {
        id: empresa.idEmpresa,
        nome: empresa.nomEmpresa,
        razaoSocial: empresa.razaoSocial,
        cnpj: empresa.cnpj,
        email: empresa.emailCorporativo,
        telefone: empresa.telefone,
        endereco: {
          rua: empresa.rua,
          numero: empresa.num,
          bairro: empresa.bairro,
          cidade: empresa.cidade,
          estado: empresa.estado,
          cep: empresa.cep
        }
      }
    });
  } catch (error) {
    console.error('Erro no cadastro da empresa:', error);
    res.status(500).json({ 
      message: 'Erro ao cadastrar empresa',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Cadastro de funcionário
exports.cadastrarFuncionario = async (req, res) => {
  try {
    const { nome, email, senha, Empresa_idEmpresa, perfil } = req.body;
    if (!nome || !email || !senha || !Empresa_idEmpresa) {
      return res.status(400).json({ message: 'Campos obrigatórios: nome, email, senha, Empresa_idEmpresa' });
    }
    const funcionarioExistente = await Funcionario.findOne({ where: { email } });
    if (funcionarioExistente) {
      return res.status(400).json({ message: 'Email já cadastrado' });
    }
    const empresa = await Empresa.findByPk(Empresa_idEmpresa);
    if (!empresa) {
      return res.status(400).json({ message: 'Empresa não encontrada' });
    }
    const senhaHash = await bcrypt.hash(senha, 10);
    const apiToken = uuidv4();
    if (!apiToken) {
      return res.status(500).json({ message: 'Erro ao gerar token de acesso para o funcionário.' });
    }
    const funcionario = await Funcionario.create({
      nome,
      email,
      senha: senhaHash,
      perfil: perfil || 1,
      ativo: 1,
      Empresa_idEmpresa,
      apiToken
    });
    res.status(201).json({
      message: 'Funcionário cadastrado com sucesso',
      apiToken: funcionario.apiToken,
      funcionario: {
        id: funcionario.idFuncionario,
        nome: funcionario.nome,
        email: funcionario.email,
        perfil: funcionario.perfil,
        Empresa_idEmpresa: funcionario.Empresa_idEmpresa
      }
    });
  } catch (error) {
    console.error('Erro no cadastro do funcionário:', error);
    res.status(500).json({ message: 'Erro ao cadastrar funcionário' });
  }
};

// Redefinição simples de senha (sem token)
exports.redefinirSenhaSimples = async (req, res) => {
  try {
    const { email, cpf } = req.body;

    if (!email || !cpf) {
      return res.status(400).json({ message: 'Email e CPF são obrigatórios' });
    }

    let usuario;
    let tipo;

    // Primeiro tentar buscar como cliente (com email e CPF)
    usuario = await Cliente.findOne({ 
      where: { 
        email: email,
        cpf: cpf
      } 
    });

    if (usuario) {
      tipo = 'cliente';
    } else {
      // Se não encontrou como cliente, tentar buscar como funcionário (com email)
      usuario = await Funcionario.findOne({ 
        where: { email: email } 
      });
      
      if (usuario) {
        tipo = 'funcionario';
      }
    }

    if (!usuario) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    // Gerar nova senha aleatória
    const novaSenha = gerarSenhaAleatoria();
    const senhaHash = await bcrypt.hash(novaSenha, 10);

    // Atualizar senha do usuário
    if (tipo === 'cliente') {
      await Cliente.update(
        { senha: senhaHash },
        { where: { email: email, cpf: cpf } }
      );
    } else {
      await Funcionario.update(
        { senha: senhaHash },
        { where: { email: email } }
      );
    }

    // Enviar email com a nova senha
    const nome = tipo === 'cliente' ? `${usuario.nomeCliente} ${usuario.sobrenome}` : usuario.nome;
    const emailResult = await enviarEmailNovaSenha(email, novaSenha, tipo, nome);
    if (emailResult !== true) {
      return res.status(500).json({
        message: 'Erro ao enviar email com nova senha',
        error: process.env.NODE_ENV === 'development' ? emailResult : undefined
      });
    }
    res.json({ message: 'Nova senha enviada para o email cadastrado.' });
  } catch (error) {
    console.error('Erro ao redefinir senha simples:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// Função para gerar senha aleatória
function gerarSenhaAleatoria() {
  const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let senha = '';
  
  // Garantir pelo menos uma letra maiúscula, uma minúscula e um número
  senha += caracteres.charAt(Math.floor(Math.random() * 26)); // Letra maiúscula
  senha += caracteres.charAt(26 + Math.floor(Math.random() * 26)); // Letra minúscula
  senha += caracteres.charAt(52 + Math.floor(Math.random() * 10)); // Número
  
  // Completar com caracteres aleatórios
  for (let i = 3; i < 8; i++) {
    senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }
  
  // Embaralhar a senha
  return senha.split('').sort(() => Math.random() - 0.5).join('');
} 