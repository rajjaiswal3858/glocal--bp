// Color theme checks, run by check.js as part of `npm test`.
const { derive, FIXED, rgb } = require('./site/theme/engine');
const themes = require('./site/theme/themes');

// Text contrast in every built-in theme (WCAG AA, 4.5:1): "text background" pairs in the original palette.
const PAIRS = `1b1230 fff8f7,1b1230 f1ebff,1b1230 ffd3e7,1b1230 c4f3fb,1b1230 ded0ff,5f5573 fff8f7,6c6182 fff8f7,5f5573 ffffff,5f5573 f1ebff,5f5573 ffe9f2,3b3050 fff8f7
6d28d9 ffffff,6d28d9 fff8f7,6d28d9 f1ebff,6d28d9 e4d8ff,d61f7f ffffff,d61f7f fff8f7,b4155f ffd3e7,0b7285 c4f3fb,5a21b5 f1ebff,a8145f ffe0ef,8f1152 ffd3e7
ffffff 24106b,ffffff 4a1fb8,ffffff 5a22c4,ffffff 6d28d9,ebe4ff 2c1382,ebe4ff 4a1fb8,e3d9ff 5a22c4,e3d9ff 4a1fb8,d5c9f7 2c1382,dccfff 24106b,dccfff 3a1694
c9b9fa 1f0e5c,cfc4f0 24106b,b9aede 170c3c,7be8f8 170c3c,ff9fcd 170c3c`.split(/[,\n]/).map(p => p.split(' ').map(h => '#' + h));
const lum = c => c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);

const checkColors = bad => {
  if (new Set(themes.map(t => t.id)).size !== themes.length) bad.push('themes: duplicate id');
  for (const t of themes) {
    for (const [k, v] of Object.entries(t.colors)) if (!/^#[0-9a-f]{6}$/.test(v)) bad.push(`theme ${t.id}: ${k} must be a lowercase six-digit hex color`);
    for (const p of PAIRS) {
      const [a, b] = p.map(h => lum(FIXED.has(h) ? rgb(h) : derive(h, t.colors))), ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      if (ratio < 4.5) bad.push(`theme ${t.id}: ${p.join(' on ')} contrast is ${ratio.toFixed(2)}`);
    }
  }
};

// The panel in a real browser: pick each theme, keep it across pages, change one color, reset.
const checkPanel = async (browser, base, width, bad) => {
  const ctx = await browser.createBrowserContext(), p = await ctx.newPage(), at = `color panel @${width}`;
  const is = (ok, what) => ok || bad.push(`${at}: ${what}`);
  const want = hex => `rgb(${rgb(hex).join(', ')})`;
  const primary = () => p.$eval('.tp-open .i', e => getComputedStyle(e).color);
  const shows = async (hex, what) => {
    let got;
    for (let i = 0; i < 40; i++) { got = await primary(); if (got === want(hex)) return; await new Promise(r => setTimeout(r, 50)); }
    bad.push(`${at}: ${what}: got ${got}, expected ${want(hex)}`);
  };
  const open = async () => { await p.click('.tp-open'); await p.waitForSelector('.tp-list input'); };
  p.on('pageerror', e => bad.push(`${at}: ${e.message}`));
  p.on('console', m => m.type() === 'error' && bad.push(`${at}: console ${m.text()}`));
  p.setDefaultTimeout(10000);
  try {
    await p.setViewport({ width, height: 900 });
    await p.goto(base + '/privacy', { waitUntil: 'load' });
    await open();
    is(await p.$$eval('.tp-list input', a => a.length) === themes.length, 'not every theme is listed');
    is(await p.$eval('#theme-panel', e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }), 'panel leaves the screen');
    for (const [i, t] of themes.entries()) { await (await p.$$('.tp-list input'))[i].click(); await shows(t.colors.primary, `picking ${t.id}`); }

    await p.goto(base + '/about', { waitUntil: 'load' });
    await shows(themes.at(-1).colors.primary, 'theme kept on the next page');
    await open();
    is(await p.waitForFunction(n => document.querySelectorAll('.tp-list input')[n].checked, { timeout: 2000 }, themes.length - 1).catch(() => false), 'saved theme is not marked as selected');
    await p.evaluate(() => [...document.querySelectorAll('#theme-panel div')].filter(x => x.textContent.trim() === 'Customize colors').at(-1).click());
    // Wait for the folder to finish opening: the field is clickable and has stopped moving.
    await p.waitForFunction(() => {
      const f = document.querySelector('#theme-panel input[id$="primary"]');
      if (!f) return false;
      f.scrollIntoView({ block: 'nearest' });
      const r = f.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === f;
      window.still = hit && window.lastY === r.y ? (window.still || 0) + 1 : 0;
      window.lastY = r.y;
      return window.still >= 5;
    }, { polling: 50 });
    const field = await p.waitForSelector('#theme-panel input[id$="primary"]', { visible: true });
    await field.click({ clickCount: 3 }); await p.keyboard.type('#aa3300'); await p.keyboard.press('Enter');
    await shows('#aa3300', 'custom primary color');

    await p.reload({ waitUntil: 'load' });
    await shows('#aa3300', 'custom color kept after reload');
    await open();
    await p.evaluate(() => [...document.querySelectorAll('#theme-panel button')].find(x => /Reset/.test(x.textContent)).click());
    await shows(themes[0].colors.primary, 'reset');
    is(await p.evaluate(() => localStorage.getItem('glocal-theme')) === null, 'reset leaves a saved theme behind');
    await p.keyboard.press('Escape');
    is(await p.$eval('#theme-panel', e => e.hidden), 'Escape does not close the panel');
  } catch (e) { bad.push(`${at}: ${e.message}`); }
  await ctx.close();
};

module.exports = { checkColors, checkPanel };
