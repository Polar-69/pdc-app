const { FormaPagamento, Pedido } = require('../models');
const { Op } = require('sequelize');

exports.criarFormaPagamento = async (req, res) => {
  try {
    const { nome, descricao } = req.body;
    const { Empresa_idEmpresa } = req.user;

    if (!Empresa_idEmpresa) {
      return res.status(400).json({ message: 'Empresa_idEmpresa é obrigatório' });
    }

    const formaPagamento = await FormaPagamento.create({
      nome,
      descricao,
      ativo: 1,
      Empresa_idEmpresa
    });

    res.status(201).json(formaPagamento);
  } catch (error) {
    console.error('Erro ao criar forma de pagamento:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

exports.listarFormasPagamento = async (req, res) => {
  try {
    const { Empresa_idEmpresa } = req.user;

    if (!Empresa_idEmpresa) {
      return res.status(400).json({ message: 'Empresa_idEmpresa é obrigatório' });
    }

    const formasPagamento = await FormaPagamento.findAll({
      where: { Empresa_idEmpresa },
      order: [['nome', 'ASC']]
    });

    res.json(formasPagamento);
  } catch (error) {
    console.error('Erro ao listar formas de pagamento:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

exports.buscarFormaPagamento = async (req, res) => {
  try {
    const { id } = req.params;
    const { Empresa_idEmpresa } = req.user;

    if (!Empresa_idEmpresa) {
      return res.status(400).json({ message: 'Empresa_idEmpresa é obrigatório' });
    }

    const formaPagamento = await FormaPagamento.findOne({
      where: { idFormaPagamento: id, Empresa_idEmpresa }
    });

    if (!formaPagamento) {
      return res.status(404).json({ message: 'Forma de pagamento não encontrada' });
    }

    res.json(formaPagamento);
  } catch (error) {
    console.error('Erro ao buscar forma de pagamento:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

exports.atualizarFormaPagamento = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, descricao, ativo } = req.body;
    const { Empresa_idEmpresa } = req.user;

    if (!Empresa_idEmpresa) {
      return res.status(400).json({ message: 'Empresa_idEmpresa é obrigatório' });
    }

    const formaPagamento = await FormaPagamento.findOne({
      where: { idFormaPagamento: id, Empresa_idEmpresa }
    });

    if (!formaPagamento) {
      return res.status(404).json({ message: 'Forma de pagamento não encontrada' });
    }

    await formaPagamento.update({
      nome,
      descricao,
      ativo
    });

    res.json(formaPagamento);
  } catch (error) {
    console.error('Erro ao atualizar forma de pagamento:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

exports.excluirFormaPagamento = async (req, res) => {
  try {
    const { id } = req.params;
    const { Empresa_idEmpresa } = req.user;

    if (!Empresa_idEmpresa) {
      return res.status(400).json({ message: 'Empresa_idEmpresa é obrigatório' });
    }

    const formaPagamento = await FormaPagamento.findOne({
      where: { idFormaPagamento: id, Empresa_idEmpresa }
    });

    if (!formaPagamento) {
      return res.status(404).json({ message: 'Forma de pagamento não encontrada' });
    }

    // Verificar se existem pedidos usando esta forma de pagamento
    const pedidosComFormaPagamento = await Pedido.count({
      where: {
        formPgto: id,
        status: {
          [Op.notIn]: ['Entregue', 'Cancelado']
        }
      }
    });

    if (pedidosComFormaPagamento > 0) {
      return res.status(400).json({
        message: 'Não é possível excluir esta forma de pagamento pois existem pedidos ativos utilizando-a'
      });
    }

    await formaPagamento.destroy();
    res.json({ message: 'Forma de pagamento excluída com sucesso' });
  } catch (error) {
    console.error('Erro ao excluir forma de pagamento:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
}; 