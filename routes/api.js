const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { authAPI } = require('../middleware/auth');
const { Projeto, Certificacao, Formacao, Competencia, SoftSkill } = require('../models');

// ─── LOGIN ───────────────────────────────────────────────────────────────────
router.post('/login', (req, res) => {
  const { email, senha } = req.body;
  if (email === process.env.ADMIN_EMAIL && senha === process.env.ADMIN_SENHA) {
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
    // Salva também como cookie httpOnly para as views EJS
    res.cookie('token', token, { httpOnly: true, maxAge: 8 * 60 * 60 * 1000 });
    return res.json({ success: true, token });
  }
  res.status(401).json({ success: false, message: 'Credenciais inválidas' });
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

// ─── PROJETOS ────────────────────────────────────────────────────────────────
router.get('/projetos', async (req, res) => {
  const projetos = await Projeto.findAll({ order: [['ordem', 'ASC'], ['createdAt', 'DESC']] });
  res.json(projetos);
});

router.post('/projetos', authAPI, async (req, res) => {
  try {
    const projeto = await Projeto.create(req.body);
    res.status(201).json(projeto);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/projetos/:id', authAPI, async (req, res) => {
  const projeto = await Projeto.findByPk(req.params.id);
  if (!projeto) return res.status(404).json({ error: 'Não encontrado' });
  await projeto.update(req.body);
  res.json(projeto);
});

router.delete('/projetos/:id', authAPI, async (req, res) => {
  const projeto = await Projeto.findByPk(req.params.id);
  if (!projeto) return res.status(404).json({ error: 'Não encontrado' });
  await projeto.destroy();
  res.json({ success: true });
});

// ─── CERTIFICAÇÕES ───────────────────────────────────────────────────────────
router.get('/certificacoes', async (req, res) => {
  const certs = await Certificacao.findAll({ order: [['ordem', 'ASC'], ['createdAt', 'DESC']] });
  res.json(certs);
});

router.post('/certificacoes', authAPI, async (req, res) => {
  try {
    const cert = await Certificacao.create(req.body);
    res.status(201).json(cert);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/certificacoes/:id', authAPI, async (req, res) => {
  const cert = await Certificacao.findByPk(req.params.id);
  if (!cert) return res.status(404).json({ error: 'Não encontrado' });
  await cert.update(req.body);
  res.json(cert);
});

router.delete('/certificacoes/:id', authAPI, async (req, res) => {
  const cert = await Certificacao.findByPk(req.params.id);
  if (!cert) return res.status(404).json({ error: 'Não encontrado' });
  await cert.destroy();
  res.json({ success: true });
});

// ─── FORMAÇÃO ACADÊMICA ──────────────────────────────────────────────────────
router.get('/formacoes', async (req, res) => {
  const formacoes = await Formacao.findAll({ order: [['ordem', 'ASC'], ['createdAt', 'DESC']] });
  res.json(formacoes);
});

router.post('/formacoes', authAPI, async (req, res) => {
  try {
    const formacao = await Formacao.create(req.body);
    res.status(201).json(formacao);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/formacoes/:id', authAPI, async (req, res) => {
  const formacao = await Formacao.findByPk(req.params.id);
  if (!formacao) return res.status(404).json({ error: 'Não encontrado' });
  await formacao.update(req.body);
  res.json(formacao);
});

router.delete('/formacoes/:id', authAPI, async (req, res) => {
  const formacao = await Formacao.findByPk(req.params.id);
  if (!formacao) return res.status(404).json({ error: 'Não encontrado' });
  await formacao.destroy();
  res.json({ success: true });
});

// ─── COMPETÊNCIAS TÉCNICAS ───────────────────────────────────────────────────
router.get('/competencias', async (req, res) => {
  const comp = await Competencia.findAll({ order: [['ordem', 'ASC']] });
  res.json(comp);
});

router.post('/competencias', authAPI, async (req, res) => {
  try {
    const comp = await Competencia.create(req.body);
    res.status(201).json(comp);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/competencias/:id', authAPI, async (req, res) => {
  const comp = await Competencia.findByPk(req.params.id);
  if (!comp) return res.status(404).json({ error: 'Não encontrado' });
  await comp.update(req.body);
  res.json(comp);
});

router.delete('/competencias/:id', authAPI, async (req, res) => {
  const comp = await Competencia.findByPk(req.params.id);
  if (!comp) return res.status(404).json({ error: 'Não encontrado' });
  await comp.destroy();
  res.json({ success: true });
});

// ─── SOFT SKILLS ─────────────────────────────────────────────────────────────
router.get('/softskills', async (req, res) => {
  const skills = await SoftSkill.findAll({ order: [['ordem', 'ASC']] });
  res.json(skills);
});

router.post('/softskills', authAPI, async (req, res) => {
  try {
    const skill = await SoftSkill.create(req.body);
    res.status(201).json(skill);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/softskills/:id', authAPI, async (req, res) => {
  const skill = await SoftSkill.findByPk(req.params.id);
  if (!skill) return res.status(404).json({ error: 'Não encontrado' });
  await skill.update(req.body);
  res.json(skill);
});

router.delete('/softskills/:id', authAPI, async (req, res) => {
  const skill = await SoftSkill.findByPk(req.params.id);
  if (!skill) return res.status(404).json({ error: 'Não encontrado' });
  await skill.destroy();
  res.json({ success: true });
});

module.exports = router;
