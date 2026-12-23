// Built-in color themes. "glocal" is the original look; the other ten are extras.
// Add or edit a theme here and rebuild: every other shade on the site is worked out
// from these eight colors. Keep primary and secondary dark enough for white text
// (npm test checks the contrast of every theme).
const t = (id, name, primary, secondary, accent, highlight, warm, night, background, text) =>
  ({ id, name, colors: { primary, secondary, accent, highlight, warm, night, background, text } });

module.exports = [
  t('glocal', 'Glocal', '#6d28d9', '#d61f7f', '#ff4fa8', '#22d3ee', '#ffb99a', '#24106b', '#fff8f7', '#1b1230'),
  t('ocean', 'Ocean', '#1d4ed8', '#0e7490', '#38bdf8', '#5eead4', '#fde68a', '#0c2461', '#f6faff', '#0f1b33'),
  t('forest', 'Forest', '#1b6e42', '#a3480f', '#f2a33a', '#7ddba0', '#f6d186', '#0f3d2a', '#f8fbf5', '#14241b'),
  t('sunset', 'Sunset', '#ad3508', '#be185d', '#fb7185', '#fbbf24', '#fdba74', '#4a1030', '#fff9f3', '#2a1520'),
  t('crimson', 'Crimson', '#b3123a', '#7c2d92', '#ff6b81', '#f7b955', '#ffc2a1', '#4a0d22', '#fff8f7', '#2b1018'),
  t('lagoon', 'Lagoon', '#0f6f68', '#4338ca', '#818cf8', '#2dd4bf', '#fcd34d', '#0b3b42', '#f4fbfa', '#102527'),
  t('midnight', 'Midnight gold', '#24408e', '#8a5a00', '#e8b23a', '#8ec5ff', '#f5d58a', '#0b1b3f', '#fbfaf6', '#131a2b'),
  t('rose', 'Rose', '#b8155a', '#8b2fd6', '#f472b6', '#c4b5fd', '#fecdd3', '#500a35', '#fff7fa', '#2a1020'),
  t('mocha', 'Mocha', '#7b4a2b', '#9a3f2b', '#e09a5f', '#c9d3a0', '#f1cfa5', '#3a2216', '#fcf8f3', '#2a1d15'),
  t('citrus', 'Citrus', '#3f6808', '#a84a08', '#f5b014', '#a3e635', '#fde047', '#243b0a', '#fbfdf3', '#1c2410'),
  t('graphite', 'Graphite', '#3f4652', '#52525b', '#94a3b8', '#cbd5e1', '#d6d3d1', '#1f242d', '#f8f9fa', '#16191f'),
];
