const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Produto extends Model {
    static associate(models) {
      Produto.belongsTo(models.Empresa, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'empresa'
      });
      Produto.belongsToMany(models.Pedido, {
        through: 'produto_has_Pedido',
        foreignKey: 'Produto_idProduto',
        otherKey: 'Pedido_idPedido',
        as: 'pedidos'
      });
    }
  }

  Produto.init({
    idProduto: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nomeProd: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    valorProd: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    descricaoProd: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    categoria: {
      type: DataTypes.TINYINT,
      allowNull: false
    },
    ativo: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1
    },
    promoDia: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0
    },
    imagem: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    Empresa_idEmpresa: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'empresa',
        key: 'idEmpresa'
      }
    }
  }, {
    sequelize,
    modelName: 'Produto',
    tableName: 'produto',
    timestamps: false
  });

  return Produto;
}; 