const express = require('express');
const router = express.Router();
const { Projeto, Certificacao, Formacao, Competencia, SoftSkill } = require('../models');


router.get('/', async (req, res) => {
  const [competencias, softskills, formacoes] = await Promise.all([
    Competencia.findAll({ order: [['ordem', 'ASC']] }),
    SoftSkill.findAll({ order: [['ordem', 'ASC']] }),
    Formacao.findAll({ order: [['ordem', 'ASC']] }),
  ]);
  res.render('index', { competencias, softskills, formacoes });
});

router.get('/login', (req, res) => {
  if (res.locals.logado) return res.redirect('/admin');
  res.render('login');
});

router.get('/admin', (req, res) => {
  if (!res.locals.logado) return res.redirect('/login');
  res.render('admin');
});

router.get('/projetos', async (req, res) => {
  const projetos = await Projeto.findAll({ order: [['ordem', 'ASC'], ['createdAt', 'DESC']] });
  res.render('projetos', { projetos });
});

router.get('/certificacoes', async (req, res) => {
  const [certificacoes, formacoes] = await Promise.all([
    Certificacao.findAll({ order: [['ordem', 'ASC'], ['createdAt', 'DESC']] }),
    Formacao.findAll({ order: [['ordem', 'ASC']] }),
  ]);
  res.render('sobre', { certificacoes, formacoes });
});

module.exports = router;
