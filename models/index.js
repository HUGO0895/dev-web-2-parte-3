const sequelize = require('../config/database');
const Projeto = require('./Projeto');
const Certificacao = require('./Certificacao');
const Formacao = require('./Formacao');
const Competencia = require('./Competencia');
const SoftSkill = require('./SoftSkill');

const syncDB = async () => {
  await sequelize.sync({ alter: true });
  console.log('✅ Banco sincronizado com sucesso.');
};

module.exports = { sequelize, syncDB, Projeto, Certificacao, Formacao, Competencia, SoftSkill };
