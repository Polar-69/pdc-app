const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Cliente extends Model {
    static associate(models) {
      Cliente.belongsTo(models.Empresa, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'empresa'
      });
      Cliente.hasMany(models.Pedido, {
        foreignKey: 'Cliente_idCliente',
        as: 'pedidos'
      });
    }
  }

  Cliente.init({
    idCliente: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nomeCliente: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    sobrenome: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    cpf: {
      type: DataTypes.STRING(45),
      allowNull: false,
      unique: true
    },
    telefone: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    senha: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    ativo: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    Empresa_idEmpresa: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'empresa',
        key: 'idEmpresa'
      }
    },
    apiToken: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    }
  }, {
    sequelize,
    modelName: 'Cliente',
    tableName: 'cliente',
    timestamps: false
  });

  return Cliente;
}; 