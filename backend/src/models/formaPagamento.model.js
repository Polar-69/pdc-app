const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class FormaPagamento extends Model {
    static associate(models) {
      FormaPagamento.belongsTo(models.Empresa, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'empresa'
      });
    }
  }

  FormaPagamento.init({
    idFormaPagamento: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nome: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    descricao: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    ativo: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    Empresa_idEmpresa: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'empresa',
        key: 'idEmpresa'
      }
    }
  }, {
    sequelize,
    modelName: 'FormaPagamento',
    tableName: 'forma_pagamento',
    timestamps: false
  });

  return FormaPagamento;
}; 