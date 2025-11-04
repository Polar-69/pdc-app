const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Pedido extends Model {
    static associate(models) {
      Pedido.belongsTo(models.Cliente, {
        foreignKey: 'Cliente_idCliente',
        as: 'cliente'
      });
      Pedido.belongsTo(models.Empresa, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'empresa'
      });
      Pedido.belongsToMany(models.Produto, {
        through: 'produto_has_Pedido',
        foreignKey: 'Pedido_idPedido',
        otherKey: 'Produto_idProduto',
        as: 'produtos'
      });
    }
  }

  Pedido.init({
    idPedido: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    valorTotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    dataHora: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    formPgto: {
      type: DataTypes.TINYINT,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    Cliente_idCliente: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'cliente',
        key: 'idCliente'
      }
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
    modelName: 'Pedido',
    tableName: 'pedido',
    timestamps: false
  });

  return Pedido;
}; 