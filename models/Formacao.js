const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Formacao = sequelize.define('Formacao', {
  curso: { type: DataTypes.STRING, allowNull: false },
  instituicao: { type: DataTypes.STRING, allowNull: false },
  inicio: { type: DataTypes.STRING, allowNull: false }, // ex: "2023"
  fim: { type: DataTypes.STRING }, // ex: "2025" ou "Atual"
  descricao: { type: DataTypes.TEXT },
  ordem: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'formacoes', timestamps: true });

module.exports = Formacao;
