// Quality gate: link/anchor/asset integrity, leftover third-party names, then every
// page in headless Chrome at three widths (console errors, failed requests, overflow).
// Usage: npm test            (needs Chrome; set CHROME_PATH if it is not in the default place)
// Parts, for running side by side after `npm run build`: node check.js pages | node check.js panel
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const part = process.argv[2];
if (!part) execFileSync(process.execPath, ['build.js'], { cwd: __dirname, stdio: 'inherit' });
const ROOT = path.join(__dirname, 'dist');
const files = fs.readdirSync(ROOT, { recursive: true }).map(f => String(f).replace(/\\/g, '/'));
const pages = files.filter(f => f.endsWith('.html'));
const route = f => '/' + f.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
const html = Object.fromEntries(pages.map(f => [route(f), fs.readFileSync(path.join(ROOT, f), 'utf8')]));
const bad = [];
const BANNED = /better ?pitch|artisan|\bava\b|hatchworks|hatchfutures|gendd|clutch\.co|outbound sales|\bbdr\b|lorem ipsum|undefined|\[object/i;
for (const [r, h] of Object.entries(html)) {
  const m = h.match(BANNED); if (m) bad.push(`${r}: contains "${m[0]}"`);
  if ((h.match(/<h1[ >]/g) || []).length !== 1) bad.push(`${r}: needs exactly one h1`);
  if (!/<meta name="description" content="[^"]{20,}/.test(h)) bad.push(`${r}: missing description`);
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map(x => x[1]);
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach(x => bad.push(`${r}: duplicate id ${x}`));
  for (const [, u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    const [p, hash] = u.split('#'), clean = p.split('?')[0], target = clean || r;
    if (/^\/assets\//.test(clean)) { if (!files.includes(clean.slice(1))) bad.push(`${r}: missing asset ${u}`); continue; }
    if (!html[target]) bad.push(`${r}: broken link ${u}`);
    else if (hash && !html[target].includes(` id="${hash}"`)) bad.push(`${r}: missing anchor ${u}`);
  }
}
const { checkColors, checkPanel } = require('./check-themes');
checkColors(bad);
(async () => {
  const PORT = part === 'panel' ? 5078 : 5077, srv = spawn(process.execPath, ['serve.js'], { cwd: __dirname, env: { ...process.env, PORT } });
  await new Promise(r => srv.stdout.once('data', r));
  let b;
  try {
    b = await require('puppeteer-core').launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
    const jobs = part === 'panel' ? [] : Object.keys(html).flatMap(r => [1440, 820, 375].map(w => [r, w]));
    const n = jobs.length;
    const panel = (part === 'pages' ? [] : [1440, 375]).map(w => checkPanel(b, `http://localhost:${PORT}`, w, bad));
    await Promise.all(Array.from({ length: 5 }, async () => {
      for (let j; (j = jobs.shift());) {
        const [r, w] = j, p = await b.newPage(), at = `${r} @${w}`;
        p.on('pageerror', e => bad.push(`${at}: ${e.message}`));
        p.on('console', m => m.type() === 'error' && !(r === '/404' && /404/.test(m.text())) && bad.push(`${at}: console ${m.text()}`));
        p.on('requestfailed', q => bad.push(`${at}: failed ${q.url()}`));
        await p.setViewport({ width: w, height: 900 });
        await p.goto(`http://localhost:${PORT}${r}`, { waitUntil: 'load' });
        const res = await p.evaluate(() => {
          const over = document.documentElement.scrollWidth - innerWidth;
          const clipped = [...document.querySelectorAll('h1,h2,h3,.btn,.card,.form')].filter(e => { const b = e.getBoundingClientRect(); return b.width && !e.closest('.vis,.frame,.marq,#menu,.drop') && (b.right > innerWidth + 1 || b.left < -1); }).map(e => e.className || e.tagName);
          const img = [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src);
          return { over, clipped, img };
        });
        if (res.over > 0) bad.push(`${at}: scrolls sideways by ${res.over}px`);
        if (res.clipped.length) bad.push(`${at}: outside the viewport: ${[...new Set(res.clipped)].slice(0, 3)}`);
        if (res.img.length) bad.push(`${at}: broken images ${res.img}`);
        await p.close();
      }
    }));
    await Promise.all(panel);
    console.log(`${pages.length} pages, ${n} browser checks`);
  } finally { if (b) await b.close(); srv.kill(); }
  console.log(bad.length ? 'FAILED\n' + bad.join('\n') : 'All checks passed');
  process.exit(bad.length ? 1 : 0);
})();
