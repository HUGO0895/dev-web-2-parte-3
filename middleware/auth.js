const jwt = require('jsonwebtoken');

// Protege rotas de API — rejeita se não tiver token válido
const authAPI = (req, res, next) => {
  const auth = req.headers['authorization'];
  if (!auth) return res.status(401).json({ error: 'Token não enviado' });

  const token = auth.split(' ')[1]; // "Bearer <token>"
  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido ou expirado' });
  }
};

// Injeta `logado` nas views EJS lendo o cookie (para renderização condicional)
const injectLogado = (req, res, next) => {
  const token = req.cookies?.token;
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    res.locals.logado = true;
  } catch {
    res.locals.logado = false;
  }
  next();
};

module.exports = { authAPI, injectLogado };
