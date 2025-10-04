const { Pedido, Produto, Cliente, ProdutoPedido } = require('../models');
const { Op, fn, col } = require('sequelize');

// Listar todos os pedidos de uma empresa
exports.listarPedidos = async (req, res) => {
  try {
    const Empresa_idEmpresa = req.user.Empresa_idEmpresa;
    const pedidos = await Pedido.findAll({
      where: { Empresa_idEmpresa },
      include: [
        {
          model: Cliente,
          as: 'cliente',
          attributes: ['idCliente', 'nomeCliente', 'sobrenome']
        },
        {
          model: Produto,
          as: 'produtos',
          through: { attributes: ['qntItem', 'valorItem'] }
        }
      ]
    });
    res.success(pedidos);
  } catch (error) {
    console.error('Erro ao listar pedidos:', error);
    res.error('Erro ao listar pedidos', 500);
  }
};

// Buscar pedido por ID
exports.buscarPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const Empresa_idEmpresa = req.user.Empresa_idEmpresa;

    const pedido = await Pedido.findOne({
      where: { idPedido: id, Empresa_idEmpresa },
      include: [
        {
          model: Cliente,
          as: 'cliente',
          attributes: ['idCliente', 'nomeCliente', 'sobrenome']
        },
        {
          model: Produto,
          as: 'produtos',
          through: { attributes: ['qntItem', 'valorItem'] }
        }
      ]
    });

    if (!pedido) {
      return res.error('Pedido não encontrado', 404);
    }

    res.success(pedido);
  } catch (error) {
    console.error('Erro ao buscar pedido:', error);
    res.error('Erro ao buscar pedido', 500);
  }
};

// Criar novo pedido (apenas cliente autenticado)
exports.criarPedido = async (req, res) => {
  try {
    const cliente = req.user;
    if (!cliente) {
      return res.status(401).json({ precisaLogin: true, message: 'É necessário estar logado como cliente para criar um pedido.', dadosPedido: req.body });
    }
    const {
      Empresa_idEmpresa,
      produtos,
      formPgto
    } = req.body;
    // Verificar se o cliente está ativo
    if (cliente.ativo !== 'S') {
      return res.error('Cliente inativo', 403);
    }
    // Calcular valor total e verificar produtos
    let valorTotal = 0;
    for (const item of produtos) {
      const produto = await Produto.findOne({
        where: {
          idProduto: item.Produto_idProduto,
          Empresa_idEmpresa: Empresa_idEmpresa,
          ativo: 1
        }
      });
      if (!produto) {
        return res.error(`Produto ${item.Produto_idProduto} não encontrado ou inativo`, 400);
      }
      valorTotal += produto.valorProd * item.qntItem;
    }
    // Criar pedido
    const pedido = await Pedido.create({
      valorTotal,
      formPgto,
      status: 'Pendente',
      Cliente_idCliente: cliente.idCliente,
      Empresa_idEmpresa
    });
    // Adicionar produtos ao pedido
    const produtosPedido = produtos.map(item => ({
      Produto_idProduto: item.Produto_idProduto,
      Pedido_idPedido: pedido.idPedido,
      qntItem: item.qntItem,
      valorItem: item.valorItem
    }));
    await ProdutoPedido.bulkCreate(produtosPedido);
    // Buscar pedido completo
    const pedidoCompleto = await Pedido.findOne({
      where: { idPedido: pedido.idPedido },
      include: [
        {
          model: Cliente,
          as: 'cliente',
          attributes: ['idCliente', 'nomeCliente', 'sobrenome']
        },
        {
          model: Produto,
          as: 'produtos',
          through: {
            model: ProdutoPedido,
            attributes: ['qntItem', 'valorItem']
          }
        }
      ]
    });
    res.success(pedidoCompleto, 'Pedido criado com sucesso', 201);
  } catch (error) {
    console.error('Erro ao criar pedido:', error);
    res.error('Erro ao criar pedido', 500);
  }
};

// Atualizar status do pedido
exports.atualizarStatusPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const Empresa_idEmpresa = req.user.Empresa_idEmpresa;
    const { status } = req.body;

    const pedido = await Pedido.findOne({
      where: { idPedido: id, Empresa_idEmpresa }
    });

    if (!pedido) {
      return res.error('Pedido não encontrado', 404);
    }

    await pedido.update({ status });
    res.success(pedido, 'Status do pedido atualizado com sucesso');
  } catch (error) {
    console.error('Erro ao atualizar status do pedido:', error);
    res.error('Erro ao atualizar status do pedido', 500);
  }
};

// Listar pedidos de um cliente específico
exports.listarPedidosCliente = async (req, res) => {
  try {
    const idCliente = req.user.idCliente;
    const pedidos = await Pedido.findAll({
      where: { Cliente_idCliente: idCliente },
      include: [
        {
          model: Produto,
          as: 'produtos',
          through: { attributes: ['qntItem', 'valorItem'] }
        }
      ],
      order: [['dataHora', 'DESC']]
    });
    res.success(pedidos);
  } catch (error) {
    console.error('Erro ao listar pedidos do cliente:', error);
    res.error('Erro ao listar pedidos do cliente', 500);
  }
};

// Estatísticas de pedidos para empresa
exports.estatisticasPedidos = async (req, res) => {
  try {
    const { Empresa_idEmpresa } = req.user;
    const { periodo } = req.query; // 'hoje', 'semana', 'mes'

    if (!Empresa_idEmpresa) {
      return res.error('Empresa_idEmpresa é obrigatório', 400);
    }

    let dataInicio = new Date();
    switch (periodo) {
      case 'hoje':
        dataInicio.setHours(0, 0, 0, 0);
        break;
      case 'semana':
        dataInicio.setDate(dataInicio.getDate() - 7);
        break;
      case 'mes':
        dataInicio.setMonth(dataInicio.getMonth() - 1);
        break;
      default:
        dataInicio.setDate(dataInicio.getDate() - 7); // padrão: última semana
    }

    const estatisticas = await Pedido.findAll({
      where: {
        Empresa_idEmpresa,
        dataHora: {
          [Op.gte]: dataInicio
        }
      },
      attributes: [
        'status',
        [fn('COUNT', col('idPedido')), 'total'],
        [fn('SUM', col('valorTotal')), 'valorTotal']
      ],
      group: ['status']
    });

    res.success(estatisticas);
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    res.error('Erro ao buscar estatísticas', 500);
  }
}; 