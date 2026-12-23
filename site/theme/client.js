// Browser half of the theme switcher: apply a theme and remember it.
// build.js wraps this with the engine, the themes and the list of shades.
const KEY = 'glocal-theme';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const valid = c => c && Object.keys(engine.BASE).every(k => /^#[0-9a-f]{6}$/.test(c[k]));
const find = id => themes.find(t => t.id === id);
const idOf = colors => (themes.find(t => Object.keys(t.colors).every(k => t.colors[k] === colors[k])) || { id: 'custom' }).id;
const apply = colors => {
  let style = document.getElementById('theme-css');
  if (!style) { style = document.createElement('style'); style.id = 'theme-css'; document.head.append(style); }
  const id = idOf(colors), css = engine.css(shades, colors);
  style.textContent = css;
  try {
    if (id === initial) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify({ v: version, id, colors, css }));
  } catch { /* storage blocked: the theme lasts for this page only */ }
  document.dispatchEvent(new Event('themechange'));
  return id;
};
// Saved choice, or the site's default. A built-in theme follows later edits to it.
const current = () => { const s = read(); return s && (find(s.id)?.colors || (valid(s.colors) && s.colors)) || find(initial).colors; };
window.GlocalTheme = { themes, initial, apply, current, idOf };
