const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SoftSkill = sequelize.define('SoftSkill', {
  nome: { type: DataTypes.STRING, allowNull: false },   // "Comunicação"
  emoji: { type: DataTypes.STRING },                    // "💬"
  descricao: { type: DataTypes.TEXT },
  ordem: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'softskills', timestamps: true });

module.exports = SoftSkill;
