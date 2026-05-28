const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Certificacao = sequelize.define('Certificacao', {
  nome: { type: DataTypes.STRING, allowNull: false },
  instituicao: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.ENUM('Concluido', 'Cursando'), defaultValue: 'Concluido' },
  ano: { type: DataTypes.INTEGER },
  ordem: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'certificacoes', timestamps: true });

module.exports = Certificacao;
