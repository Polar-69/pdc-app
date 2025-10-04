const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class ProdutoPedido extends Model {
    static associate(models) {
      ProdutoPedido.belongsTo(models.Produto, {
        foreignKey: 'Produto_idProduto',
        as: 'produto'
      });
      ProdutoPedido.belongsTo(models.Pedido, {
        foreignKey: 'Pedido_idPedido',
        as: 'pedido'
      });
    }
  }

  ProdutoPedido.init({
    Produto_idProduto: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: 'produto',
        key: 'idProduto'
      }
    },
    Pedido_idPedido: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: 'pedido',
        key: 'idPedido'
      }
    },
    qntItem: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    valorItem: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'ProdutoPedido',
    tableName: 'produto_has_Pedido',
    timestamps: false
  });

  return ProdutoPedido;
}; 