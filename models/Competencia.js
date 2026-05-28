const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Competencia = sequelize.define('Competencia', {
  nome: { type: DataTypes.STRING, allowNull: false },         // "Python"
  icone: { type: DataTypes.STRING },                          // "devicon-python-plain"
  descricao: { type: DataTypes.TEXT },
  nivel: { type: DataTypes.ENUM('Básico', 'Intermediário', 'Avançado'), defaultValue: 'Intermediário' },
  ordem: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'competencias', timestamps: true });

module.exports = Competencia;
