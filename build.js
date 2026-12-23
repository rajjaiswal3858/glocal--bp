// Builds the Glocal AI site: site/ -> dist/ (plain static files, no dependencies).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const cfg = require('./site/config');
const C = require('./site/content');
const { icon, wordmark } = require('./site/visuals');
const { pages, strip, btn } = require('./site/pages');
const redirects = require('./site/redirects.json');
const engine = require('./site/theme/engine');
const themes = require('./site/theme/themes');

const SRC = path.join(__dirname, 'site', 'assets');
const OUT = path.join(__dirname, 'dist');
const read = f => fs.readFileSync(path.join(__dirname, 'site', f), 'utf8');
const digest = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);

/* Color themes: every brand color written in site.css, inline styles or SVG becomes a
   variable that falls back to the original, so the design files keep plain hex values. */
const shades = new Set();
const rgbVar = hex => { shades.add(hex); return `var(--t-${hex.slice(1)},${engine.rgb(hex)})`; };
const themed = s => s
  .replace(/#[0-9a-f]{6}\b/gi, h => { h = h.toLowerCase(); return engine.FIXED.has(h) ? h : `rgb(${rgbVar(h)})`; })
  .replace(/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/g, (all, r, g, b, a) => {
    const h = '#' + [r, g, b].map(v => Number(v).toString(16).padStart(2, '0')).join('');
    return engine.FIXED.has(h) ? all : `rgba(${rgbVar(h)},${a})`;
  });
const svgColors = new Set();
const themedHtml = h => {
  for (const [, attr, hex] of h.matchAll(/ (fill|stroke|stop-color)="(#[0-9a-f]{6})"/g)) if (!engine.FIXED.has(hex)) svgColors.add(`[${attr}="${hex}"]{${attr}:${themed(hex)}}`);
  return h.replace(/ style="[^"]*"/g, themed);
};
/* the logo is inlined so it follows the theme; the .svg files stay in the brand colors */
const logo = (file, id, attrs) => read(`assets/img/${file}.svg`).trim().replace(/#[0-9a-f]{6}\b/gi, h => h.toLowerCase()).replace(/<title>.*?<\/title>/, '').replace(/gx-ai-\w+/g, id).replace('<svg ', `<svg ${attrs} `);
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const drop = (href, label, items, wide) => `<li class="has"><a href="${href}">${label}</a><button type="button" class="tog" aria-expanded="false" aria-label="Show ${label} menu">${icon('chevron')}</button><div class="drop${wide ? ' wide' : ''}"><ul>${items.map(([h, i, a, b]) => `<li><a href="${h}"><span class="tile">${icon(i)}</span><span><b>${a}</b><small>${b}</small></span></a></li>`).join('')}</ul></div></li>`;
const nav = `<header class="nav"><div class="nav-in"><a class="logo" href="/" aria-label="Glocal AI home">${logo('logo-dark', 'lg-dark', 'class="l-dark" width="172" height="20" aria-hidden="true"')}${logo('logo-light', 'lg-light', 'class="l-light" width="172" height="20" aria-hidden="true"')}</a>
<button type="button" class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
<nav id="menu" aria-label="Main"><ul class="links"><li><a href="/">Home</a></li><li><a href="/about">About us</a></li>
${drop('/services', 'Services', C.services.map(s => ['/services/' + s.slug, s.icon, s.name, s.short]), true)}
${drop('/industries', 'Industries', C.industries.map(s => ['/industries#' + s.id, s.icon, s.name, s.short]))}
${drop('/solutions', 'Solutions', C.solutions.map(s => ['/solutions#' + s.id, s.icon, s.name, s.problem]))}
<li><a href="/case-studies">Case studies</a></li><li><a href="/resources">Resources</a></li><li><a href="/contact">Contact us</a></li></ul>${btn('/contact', 'Let’s talk', 'outline')}</nav></div></header>`;

const col = (t, a) => `<div><h2>${t}</h2><ul>${a.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;
const contactLines = [cfg.email && ['mailto:' + cfg.email, cfg.email], cfg.phone && ['tel:' + cfg.phone.replace(/[^+\d]/g, ''), cfg.phone]].filter(Boolean);
const footer = `<footer class="foot"><div class="wrap wide-wrap"><div class="foot-top"><div class="foot-brand">${logo('logo-light', 'lg-foot', 'width="224" height="26" role="img" aria-label="Glocal AI"')}<p>Custom AI, designed, built and integrated for your business.</p>${btn('/contact', 'Book a consultation', 'light')}</div>
<div class="foot-cols">${col('Services', C.services.map(s => ['/services/' + s.slug, s.name]))}${col('Industries', C.industries.map(s => ['/industries#' + s.id, s.name]))}${col('Solutions', C.solutions.map(s => ['/solutions#' + s.id, s.name]))}${col('Company', [['/about', 'About us'], ['/case-studies', 'Case studies'], ['/resources', 'Resources'], ['/contact', 'Contact us'], ...contactLines])}</div></div>
<div class="foot-mark" aria-hidden="true">${wordmark()}</div>
<div class="foot-end"><span>© ${new Date().getFullYear()} Glocal AI. All rights reserved.</span>${cfg.social.map(s => `<a href="${s.url}" rel="noopener">${s.label}</a>`).join('')}<a class="to-top" href="#top">Back to top${icon('arrow')}</a><span><a href="/privacy">Privacy policy</a><a href="/terms">Terms of use</a></span></div></div></footer>`;

// Runs before the first paint, so a saved theme never flashes the default colors.
const RESTORE = `;try{var t=JSON.parse(localStorage.getItem('glocal-theme'));if(t&&t.css){var s=document.createElement('style');s.id='theme-css';s.textContent=t.css;document.head.append(s)}}catch(e){}`;
const initial = cfg.theme || 'glocal';
if (!themes.some(t => t.id === initial)) throw new Error(`site/config.js: there is no theme called "${initial}"`);
const layout = (route, p, a) => {
  const title = route === '/' ? p.title : `${strip(p.title)} | ${cfg.name}`;
  const url = cfg.siteUrl && cfg.siteUrl.replace(/\/$/, '') + route;
  const here = '/' + route.split('/')[1];
  const menu = nav.replace(new RegExp(`(<li(?: class="has")?><a) href="${here}">`), '$1 aria-current="page" href="' + here + '">');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(strip(p.description))}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(strip(p.description))}"><meta property="og:type" content="website"><meta property="og:site_name" content="${cfg.name}">${url && route !== '/404' ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">` : ''}${route === '/404' ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#160b3d"><link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/marcellus.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${a.css}">${a.themeCss}<script>document.documentElement.classList.add('js')${cfg.themePicker ? RESTORE : ''}</script><script src="${a.js}"${cfg.themePicker ? ` data-themes="${a.themes}" data-panel="${a.panel}" data-v="${a.version}"` : ''} defer></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a>${menu}<main id="main">${p.body}</main>${footer}</body></html>`;
};

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, path.join(OUT, 'assets'), { recursive: true });
/* pages are rendered first to find every color in use, then again with the final asset links */
const render = a => Object.entries(pages).map(([route, p]) => [route, themedHtml(layout(route, p, a))]);
render({});
const siteCss = themed(read('assets/site.css')) + '\n/* SVG colors that follow the theme */\n' + [...svgColors].join('\n') + '\n';
const list = [...shades];
const version = digest(JSON.stringify([list, themes, initial]) + read('theme/engine.js'));
const themesJs = `(()=>{const module={};\n${read('theme/engine.js')}\nconst engine=module.exports,themes=${JSON.stringify(themes)},shades=${JSON.stringify(list)},version='${version}',initial='${initial}';\n${read('theme/client.js')}})();\n`;
fs.writeFileSync(path.join(OUT, 'assets', 'site.css'), siteCss);
fs.writeFileSync(path.join(OUT, 'assets', 'themes.js'), themesJs);
const assets = {
  version, css: '/assets/site.css?v=' + digest(siteCss), js: '/assets/site.js?v=' + digest(read('assets/site.js')), themes: '/assets/themes.js?v=' + digest(themesJs),
  panel: '/assets/vendor/theme-panel.js?v=' + digest(read('assets/vendor/theme-panel.js')),
  themeCss: initial === 'glocal' ? '' : `<style>${engine.css(list, themes.find(t => t.id === initial).colors)}</style>`,
};
for (const [route, html] of render(assets)) {
  const file = path.join(OUT, route === '/' ? 'index.html' : route + '.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
if (cfg.siteUrl) {
  const base = cfg.siteUrl.replace(/\/$/, '');
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pages).filter(r => r !== '/404').map(r => `<url><loc>${base}${r}</loc></url>`).join('')}</urlset>`);
}
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n${cfg.siteUrl ? `Sitemap: ${cfg.siteUrl.replace(/\/$/, '')}/sitemap.xml\n` : ''}`);

// Vercel reads redirects from vercel.json; keep it in step with site/redirects.json.
fs.writeFileSync(path.join(__dirname, 'vercel.json'), JSON.stringify({
  framework: null, installCommand: 'echo no dependencies', buildCommand: 'node build.js', outputDirectory: 'dist', cleanUrls: true, trailingSlash: false,
  redirects: Object.entries(redirects).map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: [{ source: '/assets/fonts/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }],
}, null, 2) + '\n');
console.log(`dist/ ready: ${Object.keys(pages).length} pages`);
