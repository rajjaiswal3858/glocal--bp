// Works out every shade on the site from a theme's eight colors. Runs in Node
// (build.js, check.js) and in the browser (as part of /assets/themes.js).
// The CSS is designed in the original palette. Each shade keeps its relationship to
// the original color it came from (lighter, darker, softer) when that color changes.
const BASE = { primary: '#6d28d9', secondary: '#d61f7f', accent: '#ff4fa8', highlight: '#22d3ee', warm: '#ffb99a', night: '#24106b', background: '#fff8f7', text: '#1b1230' };
// Success, warning and error colors carry meaning, so they never change.
const FIXED = new Set(['#ffffff', '#000000', '#dcfce9', '#116239', '#15803d', '#ffe9d6', '#97400a', '#b42318']);

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const gam = v => 255 * (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055);
const lab = hex => {
  const [r, g, b] = rgb(hex).map(lin);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
};
const toRgb = ([L, a, b]) => {
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s];
};
const lch = hex => { const [L, a, b] = lab(hex); return [L, Math.hypot(a, b), (Math.atan2(b, a) * 180 / Math.PI + 360) % 360]; };
const polar = (L, C, h) => [L, C * Math.cos(h * Math.PI / 180), C * Math.sin(h * Math.PI / 180)];
// Too vivid for the screen: soften it rather than shift its hue.
const fit = ([L, a, b]) => {
  const ok = k => toRgb([L, a * k, b * k]).every(v => v > -.0005 && v < 1.0005);
  let lo = 0, hi = 1;
  if (ok(1)) lo = 1; else for (let i = 0; i < 14; i++) { const k = (lo + hi) / 2; ok(k) ? lo = k : hi = k; }
  return toRgb([L, a * lo, b * lo]).map(v => Math.round(gam(Math.min(1, Math.max(0, v)))));
};

// Which theme color a shade belongs to; shades between violet and pink belong to both.
const roles = hex => {
  const same = Object.keys(BASE).find(k => BASE[k] === hex);
  if (same) return [[same, 1]];
  const [L, C, h] = lch(hex);
  if (L < .72 && C < .062) return [['text', 1]];
  if (h > 25 && h < 110) return [['warm', 1]];
  if (h > 160 && h < 250) return [['highlight', 1]];
  const pink = L < .62 ? 'secondary' : 'accent';
  if (h <= 25 || h > 335) return [[pink, 1]];
  if (L < .36) return [['night', 1]];
  if (h > 306 && C > .1) { const w = (h - 293) / 64; return [['primary', 1 - w], [pink, w]]; }
  return [['primary', 1]];
};
const shift = (hex, role, to) => {
  const from = BASE[role];
  const [L, C, h] = lch(hex), [L0, C0, h0] = lch(from), [L1, C1, h1] = lch(to);
  let l = L > L0 ? 1 - (1 - L) * (1 - L1) / (1 - L0) : L * L1 / L0;
  // Dark shades of the bright colors are used for text, so they never get lighter.
  if (L < .6 && /accent|highlight|warm/.test(role)) l = Math.min(l, L);
  return polar(l, C * Math.min(1.6, C1 / C0), h1 + h - h0);
};
const derive = (hex, colors) => {
  const r = roles(hex);
  if (r.every(([k]) => colors[k] === BASE[k])) return rgb(hex); // unchanged stays exact
  if (r.length === 1 && BASE[r[0][0]] === hex) return rgb(colors[r[0][0]]);
  const parts = r.map(([k, w]) => shift(hex, k, colors[k]).map(v => v * w));
  return fit(parts.reduce((a, b) => a.map((v, i) => v + b[i])));
};
const css = (shades, colors) => `:root{${shades.map(s => `--t-${s.slice(1)}:${derive(s, colors)}`).join(';')}}`;

module.exports = { BASE, FIXED, rgb, derive, css };
