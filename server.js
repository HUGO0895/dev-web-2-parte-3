require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const { syncDB } = require('./models');
const { injectLogado } = require('./middleware/auth');
const apiRoutes = require('./routes/api');
const pageRoutes = require('./routes/pages');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ─── VIEW ENGINE ──────────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ─── Injeta res.locals.logado em todas as views ───────────────────────────────
app.use(injectLogado);

// ─── ROTAS ────────────────────────────────────────────────────────────────────
app.use('/api', apiRoutes);
app.use('/', pageRoutes);

// ─── START ────────────────────────────────────────────────────────────────────
syncDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Rodando em http://localhost:${PORT}`));
}).catch(err => {
  console.error('❌ Erro ao conectar ao banco:', err.message);
});
