const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Funcionario extends Model {
    static associate(models) {
      Funcionario.belongsTo(models.Empresa, {
        foreignKey: 'Empresa_idEmpresa',
        as: 'empresa'
      });
    }
  }

  Funcionario.init({
    idFuncionario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    senha: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    perfil: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1
    },
    ativo: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1
    },
    Empresa_idEmpresa: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'empresa',
        key: 'idEmpresa'
      }
    },
    apiToken: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Funcionario',
    tableName: 'funcionario',
    timestamps: true
  });

  return Funcionario;
}; 