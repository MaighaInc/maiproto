const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3013;
const SECRET = process.env.JWT_SECRET || 'dev-secret';

if (!process.env.JWT_SECRET) {
  console.warn('WARNING: JWT_SECRET is not set. Using "dev-secret". Do not do this in production.');
}

// Demo users. A real app stores these in a database.
const users = [
  { id: 1, username: 'alice', password: 'secret', role: 'admin' },
  { id: 2, username: 'bob', password: 'hunter2', role: 'user' },
];

app.use(express.json());

// Small page to try the login from a browser.
app.get('/', (req, res) => {
  res.type('html').send(`<!doctype html>
<html>
  <head><meta charset="utf-8"><title>JWT auth demo</title></head>
  <body style="font-family: sans-serif; max-width: 40rem; margin: 2rem auto">
    <h1>JWT auth demo</h1>
    <form id="login">
      <input id="username" value="alice" placeholder="username">
      <input id="password" value="secret" type="password" placeholder="password">
      <button>Log in</button>
    </form>
    <p>Token:</p>
    <pre id="token" style="white-space: pre-wrap"></pre>
    <p>Profile:</p>
    <pre id="profile"></pre>
    <script>
      const $ = (id) => document.getElementById(id);
      $('login').onsubmit = async (event) => {
        event.preventDefault();
        const res = await fetch('/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: $('username').value, password: $('password').value }),
        });
        const data = await res.json();
        $('token').textContent = data.token || JSON.stringify(data);
        if (!data.token) return;
        const me = await fetch('/profile', { headers: { Authorization: 'Bearer ' + data.token } });
        $('profile').textContent = JSON.stringify(await me.json(), null, 2);
      };
    </script>
  </body>
</html>`);
});

// Step 1: log in and get a token.
app.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Wrong username or password' });
  }
  const token = jwt.sign(
    { sub: user.id, username: user.username, role: user.role },
    SECRET,
    { expiresIn: '1h' }
  );
  res.json({ token });
});

// Middleware that checks the token before the route runs.
function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Missing token' });
  }

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Bad or expired token' });
  }
}

// Step 2: call a protected route with the token.
app.get('/profile', auth, (req, res) => {
  const user = users.find((u) => u.id === req.user.sub);
  res.json({
    id: user.id,
    username: user.username,
    role: user.role,
    tokenExpiresAt: new Date(req.user.exp * 1000).toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Open the page, or use the curl commands in ReadMe.md.');
});
