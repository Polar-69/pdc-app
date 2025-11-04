const { Produto, Empresa } = require('../models');
const { v4: uuidv4 } = require('uuid');

// Obter cardápio completo de uma empresa
exports.getCardapio = async (req, res) => {
  try {
    const { empresaId } = req.params;

    // Verificar se a empresa existe
    const empresa = await Empresa.findByPk(empresaId);
    if (!empresa) {
      return res.error('Empresa não encontrada', 404);
    }

    // Buscar todos os produtos ativos da empresa
    const produtos = await Produto.findAll({
      where: {
        Empresa_idEmpresa: empresaId,
        ativo: 1
      },
      attributes: [
        'idProduto',
        'nomeProd',
        'valorProd',
        'descricaoProd',
        'categoria',
        'promoDia',
        'imagem' // Certifique-se de que este campo existe na sua tabela
      ],
      order: [['categoria', 'ASC'], ['nomeProd', 'ASC']]
    });

    res.success(produtos);
  } catch (error) {
    console.error('Erro ao buscar cardápio:', error);
    res.error('Erro ao buscar cardápio', 500);
  }
};

// Obter ofertas do dia de uma empresa
exports.getOfertas = async (req, res) => {
  try {
    const { empresaId } = req.params;
    const { categoria } = req.query;

    // Verificar se a empresa existe
    const empresa = await Empresa.findByPk(empresaId);
    if (!empresa) {
      return res.error('Empresa não encontrada', 404);
    }

    // Construir o objeto de condições
  const where = {
    Empresa_idEmpresa: empresaId,
    ativo: 1,
    promoDia: { [require('sequelize').Op.ne]: 0 }
  };


    // Adicionar filtro de categoria se fornecido
    if (categoria) {
      where.categoria = categoria;
    }

    // Buscar produtos em oferta
    const ofertas = await Produto.findAll({
      where,
      attributes: [
        'idProduto',
        'nomeProd',
        'valorProd',
        'descricaoProd',
        'categoria',
        'promoDia',
        'imagem'
      ],
      order: [['categoria', 'ASC'], ['nomeProd', 'ASC']]
    });

    res.success(ofertas);
  } catch (error) {
    console.error('Erro ao buscar ofertas:', error);
    res.error('Erro ao buscar ofertas', 500);
  }
};

// Ofertas do dia da semana para uma empresa
exports.getOfertasDoDia = async (req, res) => {
  try {
    const { empresaId } = req.params;
    const diaSemana = new Date().getDay(); // 0=Domingo, 1=Segunda, ..., 6=Sábado
    if (diaSemana === 0) {
      return res.success([], 'Estabelecimento fechado no domingo');
    }

    const empresa = await Empresa.findByPk(empresaId);
    if (!empresa) {
      return res.error('Empresa não encontrada', 404);
    }

    const ofertas = await Produto.findAll({
      where: {
        Empresa_idEmpresa: empresaId,
        ativo: 1,
        promoDia: diaSemana
      },
      attributes: [
        'idProduto',
        'nomeProd',
        'valorProd',
        'descricaoProd',
        'categoria',
        'promoDia',
        'imagem'
      ],
      order: [['categoria', 'ASC'], ['nomeProd', 'ASC']]
    });

    res.success(ofertas);
  } catch (error) {
    console.error('Erro ao buscar ofertas do dia:', error);
    res.error('Erro ao buscar ofertas do dia', 500);
  }
};

// Listar todos os produtos de uma empresa (rota protegida)
exports.listarProdutos = async (req, res) => {
  try {
    let Empresa_idEmpresa;
    if (req.funcionario) {
      Empresa_idEmpresa = req.funcionario.Empresa_idEmpresa;
    } else if (req.empresa) {
      Empresa_idEmpresa = req.empresa.idEmpresa;
    } else {
      return res.status(403).json({ message: 'Acesso negado' });
    }
    const produtos = await Produto.findAll({
      where: { Empresa_idEmpresa },
      order: [['categoria', 'ASC'], ['nomeProd', 'ASC']]
    });
    res.success(produtos);
  } catch (error) {
    console.error('Erro ao listar produtos:', error);
    res.error('Erro ao listar produtos', 500);
  }
};

// Buscar produto por ID (rota protegida)
exports.buscarProduto = async (req, res) => {
  try {
    const { id } = req.params;
    let Empresa_idEmpresa;
    if (req.funcionario) {
      Empresa_idEmpresa = req.funcionario.Empresa_idEmpresa;
    } else if (req.empresa) {
      Empresa_idEmpresa = req.empresa.idEmpresa;
    } else {
      return res.status(403).json({ message: 'Acesso negado' });
    }
    const produto = await Produto.findOne({
      where: { idProduto: id, Empresa_idEmpresa }
    });
    if (!produto) {
      return res.error('Produto não encontrado', 404);
    }
    res.success(produto);
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    res.error('Erro ao buscar produto', 500);
  }
};

// Criar novo produto (rota protegida)
exports.criarProduto = async (req, res) => {
  try {
    const { nomeProd, valorProd, descricaoProd, categoria, promoDia, imagem } = req.body;
    const Empresa_idEmpresa = req.user.Empresa_idEmpresa;

    const produto = await Produto.create({
      nomeProd,
      valorProd,
      descricaoProd,
      categoria,
      promoDia: promoDia || 0,
      imagem,
      ativo: 1,
      Empresa_idEmpresa
    });

    res.success(produto, 'Produto criado com sucesso', 201);
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    res.error('Erro ao criar produto', 500);
  }
};

// Atualizar produto (rota protegida)
exports.atualizarProduto = async (req, res) => {
  try {
    const { id } = req.params;
    const { Empresa_idEmpresa } = req.user;
    const {
      nomeProd,
      valorProd,
      descricaoProd,
      categoria,
      promoDia,
      imagem
    } = req.body;

    const produto = await Produto.findOne({
      where: { idProduto: id, Empresa_idEmpresa }
    });

    if (!produto) {
      return res.error('Produto não encontrado', 404);
    }

    await produto.update({
      nomeProd,
      valorProd,
      descricaoProd,
      categoria,
      promoDia,
      imagem
    });

    res.success(produto, 'Produto atualizado com sucesso');
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    res.error('Erro ao atualizar produto', 500);
  }
};

// Desativar produto (rota protegida)
exports.desativarProduto = async (req, res) => {
  try {
    const { id } = req.params;
    const { Empresa_idEmpresa } = req.user;

    const produto = await Produto.findOne({
      where: { idProduto: id, Empresa_idEmpresa }
    });

    if (!produto) {
      return res.error('Produto não encontrado', 404);
    }

    await produto.update({ ativo: 0 });
    res.success(null, 'Produto desativado com sucesso');
  } catch (error) {
    console.error('Erro ao desativar produto:', error);
    res.error('Erro ao desativar produto', 500);
  }
};

// Atualizar oferta do dia para uma empresa (garante apenas uma por dia)
exports.atualizarOfertaDoDia = async (req, res) => {
  try {
    console.log('=== INICIANDO atualizarOfertaDoDia ===');
    console.log('req.params:', req.params);
    console.log('req.body:', req.body);
    console.log('req.user:', req.user);
    console.log('req.funcionario:', req.funcionario);

    const { empresaId } = req.params;
    const { diaSemana, idProduto } = req.body;
    
    console.log('empresaId:', empresaId);
    console.log('diaSemana:', diaSemana, 'tipo:', typeof diaSemana);
    console.log('idProduto:', idProduto);

    // Validações
    if (typeof diaSemana !== 'number' || !idProduto) {
      console.log('Erro de validação: diaSemana ou idProduto inválidos');
      return res.error('Informe diaSemana (1-6) e idProduto');
    }
    
    if (diaSemana < 1 || diaSemana > 6) {
      console.log('Erro de validação: diaSemana fora do range');
      return res.error('Promoção do dia só pode ser de segunda (1) a sábado (6). Domingo fechado.', 400);
    }

    console.log('Validações passaram, buscando produto...');

    // Verifica se o produto pertence à empresa
    const produto = await Produto.findOne({ 
      where: { 
        idProduto: idProduto, 
        Empresa_idEmpresa: empresaId, 
        ativo: 1 
      } 
    });
    
    console.log('Produto encontrado:', produto ? 'SIM' : 'NÃO');
    
    if (!produto) {
      console.log('Produto não encontrado');
      return res.error('Produto não encontrado para esta empresa', 404);
    }

    console.log('Zerando promoDia de produtos existentes...');

    // Zera promoDia de todos os produtos da empresa para o dia informado
    const resultadoUpdate = await Produto.update(
      { promoDia: 0 },
      { where: { Empresa_idEmpresa: empresaId, promoDia: diaSemana, ativo: 1 } }
    );
    
    console.log('Resultado do update (zerar promoDia):', resultadoUpdate);

    console.log('Atualizando produto escolhido...');

    // Atualiza o produto escolhido para ser a nova oferta do dia
    await produto.update({ promoDia: diaSemana });
    
    console.log('Produto atualizado com sucesso');

    res.success(produto, 'Oferta do dia atualizada com sucesso');
  } catch (error) {
    console.error('=== ERRO DETALHADO ===');
    console.error('Erro ao atualizar oferta do dia:', error);
    console.error('Stack trace:', error.stack);
    res.error('Erro ao atualizar oferta do dia', 500);
  }
}; 