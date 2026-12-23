// Serves dist/ at http://localhost:5000 with the same clean URLs and redirects as Vercel.
const http = require('http');
const fs = require('fs');
const path = require('path');
const redirects = Object.entries(require('./site/redirects.json')).map(([s, d]) => [new RegExp('^' + s.replace(/:slug/, '[^/]+') + '$'), d]);

const PORT = Number(process.env.PORT) || 5000;
const ROOT = path.join(__dirname, 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' };

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { p = '/404'; }
  if (p.length > 1) p = p.replace(/\/+$/, '');
  const to = redirects.find(([re]) => re.test(p));
  if (to) { res.writeHead(308, { location: to[1] }); return res.end(); }
  const file = [p, p + '.html', path.join(p, 'index.html')].map(f => path.join(ROOT, f)).find(f => f.startsWith(ROOT + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile());
  const f = file || path.join(ROOT, '404.html');
  res.writeHead(file ? 200 : 404, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log(`Glocal AI running at http://localhost:${PORT}`));
