const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Empresa extends Model {
    static associate(models) {
      Empresa.hasMany(models.Cliente, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'clientes'
      });
      Empresa.hasMany(models.Produto, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'produtos'
      });
      Empresa.hasMany(models.Pedido, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'pedidos'
      });
    }
  }

  Empresa.init({
    idEmpresa: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nomEmpresa: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    razaoSocial: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    cnpj: {
      type: DataTypes.STRING(45),
      allowNull: false,
      unique: true
    },
    emailCorporativo: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    telefone: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    rua: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    num: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    bairro: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    cidade: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    estado: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    cep: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    senha: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    apiToken: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    }
  }, {
    sequelize,
    modelName: 'Empresa',
    tableName: 'empresa',
    timestamps: false
  });

  return Empresa;
}; 