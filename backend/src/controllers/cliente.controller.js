const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { Cliente, Empresa } = require('../models');

// Listar todos os clientes de uma empresa
exports.listarClientes = async (req, res) => {
  try {
    const { Empresa_idEmpresa } = req.user;
    const clientes = await Cliente.findAll({
      where: { Empresa_idEmpresa },
      attributes: { exclude: ['senha'] }
    });
    res.success(clientes);
  } catch (error) {
    console.error('Erro ao listar clientes:', error);
    res.error('Erro ao listar clientes', 500);
  }
};

// Buscar cliente por ID
exports.buscarCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const { Empresa_idEmpresa } = req.user;

    const cliente = await Cliente.findOne({
      where: { idCliente: id, Empresa_idEmpresa },
      attributes: { exclude: ['senha'] }
    });

    if (!cliente) {
      return res.error('Cliente não encontrado', 404);
    }

    res.success(cliente);
  } catch (error) {
    console.error('Erro ao buscar cliente:', error);
    res.error('Erro ao buscar cliente', 500);
  }
};

// Criar novo cliente
exports.criarCliente = async (req, res) => {
  try {
    const { Empresa_idEmpresa } = req.body;
    const {
      nomeCliente,
      sobrenome,
      cpf,
      telefone,
      email,
      senha
    } = req.body;

    // Verificar se CPF já existe
    const clienteExistente = await Cliente.findOne({
      where: { cpf }
    });
    if (clienteExistente) {
      return res.error('CPF já cadastrado', 400);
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
      Empresa_idEmpresa: Empresa_idEmpresa || null,
      apiToken: uuidv4()
    });

    // Remover senha do objeto de resposta
    const clienteResponse = cliente.toJSON();
    delete clienteResponse.senha;

    res.success(clienteResponse, 'Cliente criado com sucesso', 201);
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    res.error('Erro ao criar cliente', 500);
  }
};

// Atualizar cliente
exports.atualizarCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const { Empresa_idEmpresa } = req.user;
    const {
      nomeCliente,
      sobrenome,
      telefone,
      email,
      senha
    } = req.body;

    const cliente = await Cliente.findOne({
      where: { idCliente: id, Empresa_idEmpresa }
    });

    if (!cliente) {
      return res.error('Cliente não encontrado', 404);
    }

    // Preparar dados para atualização
    const dadosAtualizacao = {
      nomeCliente,
      sobrenome,
      telefone,
      email
    };

    // Se uma nova senha foi fornecida, fazer o hash
    if (senha) {
      dadosAtualizacao.senha = await bcrypt.hash(senha, 10);
    }

    // Atualizar cliente
    await cliente.update(dadosAtualizacao);

    // Buscar cliente atualizado sem a senha
    const clienteAtualizado = await Cliente.findOne({
      where: { idCliente: id },
      attributes: { exclude: ['senha'] }
    });

    res.success(clienteAtualizado, 'Cliente atualizado com sucesso');
  } catch (error) {
    console.error('Erro ao atualizar cliente:', error);
    res.error('Erro ao atualizar cliente', 500);
  }
};

// Desativar cliente
exports.desativarCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const { Empresa_idEmpresa } = req.user;

    const cliente = await Cliente.findOne({
      where: { idCliente: id, Empresa_idEmpresa }
    });

    if (!cliente) {
      return res.error('Cliente não encontrado', 404);
    }

    await cliente.update({ ativo: 'N' });
    res.success(null, 'Cliente desativado com sucesso');
  } catch (error) {
    console.error('Erro ao desativar cliente:', error);
    res.error('Erro ao desativar cliente', 500);
  }
};

// Login de cliente (adaptado para retornar apiToken)
exports.loginCliente = async (req, res) => {
  try {
    const { email, cpf, senha } = req.body;
    if (!email && !cpf) {
      return res.error('Email ou CPF é obrigatório', 400);
    }
    const whereCondition = {};
    if (email) whereCondition.email = email;
    if (cpf) whereCondition.cpf = cpf;
    const cliente = await Cliente.findOne({ where: whereCondition });
    if (!cliente) {
      return res.error('Cliente não encontrado', 401);
    }
    if (cliente.ativo !== 'S' && cliente.ativo !== '1' && cliente.ativo !== 1) {
      return res.error('Conta desativada', 401);
    }
    console.log('Senha enviada:', senha);
    console.log('Hash no banco:', cliente.senha);
    const senhaValida = await bcrypt.compare(senha, cliente.senha);
    console.log('Senha válida?', senhaValida);
    if (!senhaValida) {
      return res.error('Senha inválida', 401);
    }
    res.success({ apiToken: cliente.apiToken, cliente: { id: cliente.idCliente, nome: cliente.nomeCliente, sobrenome: cliente.sobrenome, cpf: cliente.cpf, email: cliente.email, telefone: cliente.telefone } });
  } catch (error) {
    console.error('Erro no login:', error);
    res.error('Erro ao realizar login', 500);
  }
}; 