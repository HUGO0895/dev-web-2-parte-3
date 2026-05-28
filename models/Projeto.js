const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Projeto = sequelize.define('Projeto', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT, allowNull: false },
  tecnologias: { type: DataTypes.STRING, allowNull: false }, // "React, Node.js"
  link: { type: DataTypes.STRING, defaultValue: '#' },
  ordem: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'projetos', timestamps: true });

module.exports = Projeto;
