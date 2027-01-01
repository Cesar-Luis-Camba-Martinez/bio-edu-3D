// server-github.js
// Inicio de sesión únicamente con GitHub (OAuth 2.0).
// Funciona con una GitHub App (ID de cliente Iv23...) o con una OAuth App.
//
// Instalación:
//   npm init -y
//   npm install express express-session dotenv
//
// Archivo .env junto a este archivo:
//   SESSION_SECRET=una-cadena-larga-y-aleatoria
//   BASE_URL=http://localhost:3000
//   GITHUB_CLIENT_ID=Iv23...
//   GITHUB_CLIENT_SECRET=...
//
// Redirect URI que debes registrar en GitHub:
//   http://localhost:3000/auth/github/callback
//
// Ejecutar: node server-github.js   (requiere Node.js 18 o superior)

require('dotenv').config();
const express = require('express');
const session = require('express-session');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;
const isProd = process.env.NODE_ENV === 'production';

const GITHUB = {
  clientId: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  authUrl: 'https://github.com/login/oauth/authorize',
  tokenUrl: 'https://github.com/login/oauth/access_token'
};

const isConfigured = Boolean(GITHUB.clientId && GITHUB.clientSecret);

function redirectUri() {
  return `${BASE_URL}/auth/github/callback`;
}

async function getJson(url, token) {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'github-login-demo'
    }
  });
  if (!res.ok) throw new Error(`Error al consultar GitHub (${res.status})`);
  return res.json();
}

// Obtiene el perfil del usuario. Si el email es privado, busca el principal verificado.
async function fetchGithubProfile(token) {
  const u = await getJson('https://api.github.com/user', token);

  let email = u.email;
  if (!email) {
    const emails = await getJson('https://api.github.com/user/emails', token);
    const primary = emails.find((e) => e.primary && e.verified);
    email = primary ? primary.email : null;
  }

  return {
    id: String(u.id),
    login: u.login,
    name: u.name || u.login,
    email,
    avatar: u.avatar_url
  };
}

// Intercambia el código de autorización por un token de acceso
async function exchangeCode(code) {
  const res = await fetch(GITHUB.tokenUrl, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      client_id: GITHUB.clientId,
      client_secret: GITHUB.clientSecret,
      code,
      redirect_uri: redirectUri()
    }).toString()
  });

  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || 'No se pudo obtener el token de acceso');
  }
  return data.access_token;
}

function escapeHtml(text) {
  return String(text ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function page(body) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Inicio de sesión</title>
  <style>
    body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f4f4f5; }
    main { background: #fff; padding: 2rem; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.08); text-align: center; min-width: 280px; }
    .btn { display: inline-block; padding: .7rem 1.2rem; border-radius: 8px; text-decoration: none; color: #fff; background: #24292f; font-weight: 600; }
    button { padding: .6rem 1.2rem; border: 0; border-radius: 8px; cursor: pointer; }
    img.avatar { border-radius: 50%; }
  </style>
</head>
<body>
  <main>${body}</main>
</body>
</html>`;
}

const app = express();

if (isProd) app.set('trust proxy', 1);

app.use(session({
  secret: process.env.SESSION_SECRET || 'cambia-este-secreto-en-produccion',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd,
    maxAge: 1000 * 60 * 60
  }
}));

// Paso 1: redirige a GitHub con un parámetro state anti-CSRF
app.get('/auth/github', (req, res) => {
  if (!isConfigured) return res.status(500).send('GitHub no está configurado en .env');

  const state = crypto.randomBytes(32).toString('hex');
  req.session.oauthState = state;

  const params = new URLSearchParams({
    client_id: GITHUB.clientId,
    redirect_uri: redirectUri(),
    state,
    scope: 'read:user user:email' // las GitHub Apps ignoran scope y usan los permisos configurados
  });

  req.session.save(() => res.redirect(`${GITHUB.authUrl}?${params.toString()}`));
});

// Paso 2: GitHub regresa con ?code=...&state=...
app.get('/auth/github/callback', async (req, res) => {
  const savedState = req.session.oauthState;
  delete req.session.oauthState; // el state sólo puede usarse una vez

  if (req.query.error) {
    return res.status(400).send(`Inicio de sesión cancelado: ${escapeHtml(req.query.error)}`);
  }
  if (!savedState || savedState !== req.query.state) {
    return res.status(400).send('Estado OAuth inválido. Intenta de nuevo.');
  }
  if (!req.query.code) {
    return res.status(400).send('Falta el código de autorización.');
  }

  try {
    const token = await exchangeCode(req.query.code);
    const profile = await fetchGithubProfile(token);

    // Regenerar el ID de sesión evita la fijación de sesión
    req.session.regenerate((err) => {
      if (err) return res.status(500).send('Error de sesión');
      req.session.user = { provider: 'github', ...profile };
      req.session.save(() => res.redirect('/'));
    });
  } catch (err) {
    console.error('Error en callback de GitHub:', err);
    res.status(500).send('Error al iniciar sesión. Revisa la consola del servidor.');
  }
});

app.get('/api/me', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'No autenticado' });
  res.json(req.session.user);
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

app.get('/', (req, res) => {
  const u = req.session.user;

  if (u) {
    return res.send(page(`
      ${u.avatar ? `<img class="avatar" src="${escapeHtml(u.avatar)}" width="72" height="72" alt="">` : ''}
      <h1>Hola, ${escapeHtml(u.name)}</h1>
      <p>@${escapeHtml(u.login)} (${escapeHtml(u.email || 'sin email visible')})</p>
      <form method="POST" action="/logout"><button>Cerrar sesión</button></form>
    `));
  }

  res.send(page(isConfigured
    ? `<h1>Inicia sesión</h1><a class="btn" href="/auth/github">Entrar con GitHub</a>`
    : `<p>Falta configurar GITHUB_CLIENT_ID y GITHUB_CLIENT_SECRET en el archivo .env.</p>`
  ));
});

app.listen(PORT, () => {
  console.log(`Servidor en ${BASE_URL}`);
});
