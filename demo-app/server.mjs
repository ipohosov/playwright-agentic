// Academy Portal — the course's application under test (no dependencies, node:http only).
// Run: node demo-app/server.mjs   (PORT=3300 by default)
// APP_VARIANT=v2 — the "next release": texts/labels change (legitimate UI changes)
// and one REAL bug appears. Used in lesson 07 (Healer).
//
// IMPORTANT for the course: agents are FORBIDDEN to edit this directory (see CLAUDE.md and the guard-app-source hook).
import http from 'node:http';

const PORT = Number(process.env.PORT ?? 3300);
const V2 = process.env.APP_VARIANT === 'v2';

const USERS = { student: 'secret123', admin: 'admin123' };
let books = [];
let nextBookId = 1;
const registrations = [];

const LOCATIONS = {
  Ukraine: { Kyiv: ['Kyiv', 'Brovary'], Lviv: ['Lviv', 'Drohobych'] },
  USA: { Texas: ['Austin', 'Dallas'], Georgia: ['Atlanta', 'Savannah'] },
  Germany: { Bavaria: ['Munich', 'Nuremberg'], Berlin: ['Berlin'] },
};

const t = {
  submit: V2 ? 'Register' : 'Submit',
  email: V2 ? 'E-mail address' : 'Email',
  thanks: 'Thanks for submitting the form',
};

const layout = (title, body) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${title} · Academy Portal</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body{font-family:system-ui,sans-serif;max-width:720px;margin:24px auto;padding:0 16px;color:#1f2328}
  nav a{margin-right:12px}
  label{display:block;margin-top:12px;font-weight:600}
  input,select,textarea{display:block;width:100%;padding:6px;margin-top:4px;box-sizing:border-box}
  fieldset{margin-top:12px} fieldset label{display:inline;font-weight:400;margin-right:12px}
  fieldset input{display:inline;width:auto}
  .error{color:#c0392b;font-size:13px;margin-top:2px}
  button{margin-top:16px;padding:8px 20px}
  #result{margin-top:20px;padding:12px;border:1px solid #2ea44f;background:#eaffea}
  table{border-collapse:collapse} td,th{border:1px solid #ccc;padding:4px 8px;text-align:left}
</style></head>
<body><header><nav aria-label="Main">
  <a href="/">Home</a><a href="/registration">Registration</a><a href="/books/add">Add Book</a><a href="/books">Books</a><a href="/login">Login</a>
</nav></header><main>${body}</main></body></html>`;

const home = () => layout('Home', `<h1>Academy Portal</h1>
<p>Demo application for the «Playwright &amp; Agentic AI» course${V2 ? ' (release v2)' : ''}.</p>`);

const login = (error = '') => layout('Login', `<h1>Login</h1>
<form method="post" action="/login" novalidate>
  <label for="username">Username</label><input id="username" name="username" autocomplete="username">
  <label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password">
  ${error ? `<p role="alert" class="error">${error}</p>` : ''}
  <button type="submit">Log in</button>
</form>`);

const registration = (user) => layout('Student Registration', `<h1>Student Registration Form</h1>
<p>Signed in as <strong data-testid="current-user">${user ?? 'guest'}</strong></p>
<form id="reg" novalidate>
  <label for="firstName">First name *</label><input id="firstName" name="firstName" required>
  <div class="error" id="firstName-error" role="alert" hidden></div>

  <label for="lastName">Last name *</label><input id="lastName" name="lastName" required>
  <div class="error" id="lastName-error" role="alert" hidden></div>

  <label for="email">${t.email} *</label><input id="email" name="email" type="email" required>
  <div class="error" id="email-error" role="alert" hidden></div>

  <fieldset><legend>Gender *</legend>
    <label><input type="radio" name="gender" value="Male"> Male</label>
    <label><input type="radio" name="gender" value="Female"> Female</label>
    <label><input type="radio" name="gender" value="Other"> Other</label>
  </fieldset>
  <div class="error" id="gender-error" role="alert" hidden></div>

  <label for="mobile">Mobile (10 digits)</label><input id="mobile" name="mobile" inputmode="numeric">
  <div class="error" id="mobile-error" role="alert" hidden></div>

  <label for="dob">Date of birth</label><input id="dob" name="dob" type="date">

  <label for="address">Address</label><textarea id="address" name="address" rows="2"></textarea>

  <label for="language">Programming language *</label>
  <select id="language" name="language" required>
    <option value="">-- choose --</option><option>TypeScript</option><option>Java</option><option>Python</option><option>C#</option>
  </select>
  <div class="error" id="language-error" role="alert" hidden></div>

  <label for="country">Country</label>
  <select id="country" name="country"><option value="">-- choose --</option>${Object.keys(LOCATIONS).map((c) => `<option>${c}</option>`).join('')}</select>
  <label for="state">State</label><select id="state" name="state" disabled><option value="">-- choose --</option></select>
  <label for="city">City</label><select id="city" name="city" disabled><option value="">-- choose --</option></select>

  <button type="submit">${t.submit}</button>
</form>
<section id="result" hidden aria-live="polite"></section>
<script>
const LOC = ${JSON.stringify(LOCATIONS)};
const V2 = ${V2};
const $ = (id) => document.getElementById(id);
const fill = (sel, items) => { sel.innerHTML = '<option value="">-- choose --</option>' + items.map(i => '<option>' + i + '</option>').join(''); sel.disabled = items.length === 0; };
$('country').addEventListener('change', e => { fill($('state'), Object.keys(LOC[e.target.value] || {})); fill($('city'), []); });
$('state').addEventListener('change', e => { fill($('city'), (LOC[$('country').value] || {})[e.target.value] || []); });
const show = (id, msg) => { const el = $(id + '-error'); el.textContent = msg; el.hidden = !msg; };
$('reg').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target).entries());
  let ok = true;
  const req = (id, label) => { const bad = !(f[id] || '').trim(); show(id, bad ? label + ' is required' : ''); if (bad) ok = false; };
  req('firstName', 'First name'); req('lastName', 'Last name'); req('email', 'Email');
  if (f.email && !/^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/i.test(f.email)) { show('email', 'Email format is invalid'); ok = false; }
  show('gender', f.gender ? '' : 'Gender is required'); if (!f.gender) ok = false;
  if (f.mobile && !/^\\d{10}$/.test(f.mobile)) { show('mobile', 'Mobile must be exactly 10 digits'); ok = false; } else show('mobile', '');
  show('language', f.language ? '' : 'Programming language is required'); if (!f.language) ok = false;
  // NB: date of birth is NOT validated (future dates accepted) — a "gap" for the Planner.
  if (!ok) return;
  const res = await fetch('/api/registrations', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(f) });
  const body = await res.json();
  const r = $('result');
  // v2 BUG (a real application defect): no confirmation is shown for Python.
  if (V2 && f.language === 'Python') { r.hidden = true; return; }
  r.innerHTML = '<h2>${t.thanks}</h2><p>Registration #<span data-testid="reg-id">' + body.id + '</span></p><table><tbody>' +
    Object.entries(f).filter(([, v]) => v).map(([k, v]) => '<tr><th>' + k + '</th><td>' + String(v).replace(/</g, '&lt;') + '</td></tr>').join('') + '</tbody></table>';
  r.hidden = false;
});
</script>`);

const addBook = () => layout('Add Book', `<h1>Add Book</h1>
<form id="book" novalidate>
  <label for="title">Title *</label><input id="title" name="title">
  <div class="error" id="title-error" role="alert" hidden></div>
  <label for="author">Author *</label><input id="author" name="author">
  <div class="error" id="author-error" role="alert" hidden></div>
  <label for="isbn">ISBN</label><input id="isbn" name="isbn" placeholder="10 or 13 digits">
  <div class="error" id="isbn-error" role="alert" hidden></div>
  <label for="year">Year</label><input id="year" name="year" type="number">
  <label for="genre">Genre</label>
  <select id="genre" name="genre"><option value="">-- choose --</option><option>Fiction</option><option>Science</option><option>History</option></select>
  <button type="submit">Save book</button>
</form>
<p id="book-status" role="status"></p>
<script>
const $ = (id) => document.getElementById(id);
const show = (id, msg) => { const el = $(id + '-error'); el.textContent = msg; el.hidden = !msg; };
$('book').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target).entries());
  let ok = true;
  for (const [id, label] of [['title', 'Title'], ['author', 'Author']]) { const bad = !f[id].trim(); show(id, bad ? label + ' is required' : ''); if (bad) ok = false; }
  if (f.isbn && !/^(\\d{10}|\\d{13})$/.test(f.isbn)) { show('isbn', 'ISBN must be 10 or 13 digits'); ok = false; } else show('isbn', '');
  if (!ok) return;
  const res = await fetch('/api/books', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(f) });
  const body = await res.json();
  $('book-status').textContent = res.ok ? 'Book "' + body.title + '" added with id ' + body.id : 'Error: ' + body.error;
});
</script>`);

const bookList = () => layout('Books', `<h1>Books</h1>
${books.length ? `<table><thead><tr><th>Title</th><th>Author</th><th>ISBN</th></tr></thead><tbody>${books
  .map((b) => `<tr><td>${esc(b.title)}</td><td>${esc(b.author)}</td><td>${esc(b.isbn ?? '')}</td></tr>`).join('')}</tbody></table>` : '<p>No books yet.</p>'}`);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const readBody = (req) => new Promise((resolve) => {
  let data = '';
  req.on('data', (c) => (data += c));
  req.on('end', () => resolve(data));
});
const parseForm = (s) => Object.fromEntries(new URLSearchParams(s));
const cookies = (req) => Object.fromEntries((req.headers.cookie ?? '').split(';').filter(Boolean).map((c) => c.trim().split('=')));
const send = (res, status, body, type = 'text/html; charset=utf-8', headers = {}) => {
  res.writeHead(status, { 'content-type': type, ...headers });
  res.end(body);
};
const json = (res, status, obj) => send(res, status, JSON.stringify(obj), 'application/json');

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const user = cookies(req).session;
  const route = `${req.method} ${url.pathname}`;

  switch (route) {
    case 'GET /': return send(res, 200, home());
    case 'GET /login': return send(res, 200, login());
    case 'POST /login': {
      const { username = '', password = '' } = parseForm(await readBody(req));
      if (!username || !password) return send(res, 400, login('Username and password are required'));
      if (USERS[username] !== password) return send(res, 401, login('Invalid username or password'));
      return send(res, 302, '', 'text/plain', { location: '/registration', 'set-cookie': `session=${username}; Path=/; HttpOnly` });
    }
    case 'GET /logout': return send(res, 302, '', 'text/plain', { location: '/login', 'set-cookie': 'session=; Path=/; Max-Age=0' });
    case 'GET /registration':
      if (!user) return send(res, 302, '', 'text/plain', { location: '/login' });
      return send(res, 200, registration(user));
    case 'GET /books/add': return send(res, 200, addBook());
    case 'GET /books': return send(res, 200, bookList());

    case 'GET /api/health': return json(res, 200, { ok: true, variant: V2 ? 'v2' : 'v1' });
    case 'POST /api/registrations': {
      const body = JSON.parse((await readBody(req)) || '{}');
      const rec = { id: registrations.length + 1, ...body };
      registrations.push(rec);
      return json(res, 201, rec);
    }
    case 'GET /api/books': return json(res, 200, books);
    case 'POST /api/books': {
      let body;
      try { body = JSON.parse((await readBody(req)) || '{}'); } catch { return json(res, 400, { error: 'Invalid JSON' }); }
      if (!body.title?.trim() || !body.author?.trim()) return json(res, 422, { error: 'title and author are required' });
      if (body.isbn && !/^(\d{10}|\d{13})$/.test(body.isbn)) return json(res, 422, { error: 'isbn must be 10 or 13 digits' });
      const book = { id: nextBookId++, title: body.title.trim(), author: body.author.trim(), isbn: body.isbn || null, year: body.year ? Number(body.year) : null, genre: body.genre || null };
      books.push(book);
      return json(res, 201, book);
    }
    case 'POST /api/reset': books = []; nextBookId = 1; registrations.length = 0; return json(res, 200, { ok: true });
  }
  const m = url.pathname.match(/^\/api\/books\/(\d+)$/);
  if (m) {
    const idx = books.findIndex((b) => b.id === Number(m[1]));
    if (idx === -1) return json(res, 404, { error: 'not found' });
    if (req.method === 'GET') return json(res, 200, books[idx]);
    if (req.method === 'DELETE') { books.splice(idx, 1); return send(res, 204, ''); }
  }
  send(res, 404, layout('Not found', '<h1>404</h1>'));
});

server.listen(PORT, () => console.log(`Academy Portal ${V2 ? 'v2' : 'v1'} on http://localhost:${PORT}`));
