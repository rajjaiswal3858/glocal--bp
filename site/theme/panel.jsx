// Color theme panel, built with Leva (https://github.com/pmndrs/leva, MIT).
// Bundled into site/assets/vendor/theme-panel.js by `npm run build:panel`.
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Leva, LevaPanel, button, folder, useControls, useCreateStore } from 'leva';
import { createPlugin, useInputContext } from 'leva/plugin';

const T = window.GlocalTheme;
const LABELS = { primary: 'Primary', secondary: 'Secondary', accent: 'Accent', highlight: 'Highlight', warm: 'Warm', night: 'Dark areas', background: 'Background', text: 'Text' };

// Leva input that shows the built-in themes as swatches.
let pick; // set by Panel; Leva does not keep functions in an input's settings
const Swatches = () => {
  const { value } = useInputContext();
  return <fieldset className="tp-list"><legend>Themes</legend>{T.themes.map(({ id, name, colors: c }) =>
    <label key={id}><input type="radio" name="color-theme" checked={value === id} onChange={() => pick(id)} />
      <span aria-hidden="true">{[c.night, c.primary, c.secondary, c.accent, c.highlight].map((x, i) => <i key={i} style={{ background: x }} />)}</span>{name}</label>)}</fieldset>;
};
const swatches = createPlugin({ normalize: ({ value }) => ({ value }), component: Swatches });

const look = {
  colors: {
    elevation1: 'var(--bg)', elevation2: 'transparent', elevation3: 'var(--lav2)', accent1: 'var(--violet)', accent2: 'var(--violet)', accent3: 'var(--violet)',
    highlight1: 'var(--mute)', highlight2: 'var(--ink)', highlight3: 'var(--ink)', vivid1: 'var(--pink)', folderWidgetColor: 'var(--violet)', folderTextColor: 'var(--ink)', toolTipBackground: 'var(--ink)', toolTipText: '#fff',
  },
  fonts: { sans: 'Inter, system-ui, sans-serif', mono: 'Inter, system-ui, sans-serif' },
  fontSizes: { root: '13px' }, sizes: { rowHeight: '32px', folderTitleHeight: '36px', controlWidth: '150px' }, radii: { sm: '7px', lg: '12px' },
};

function Panel() {
  const store = useCreateStore();
  pick = id => set(T.themes.find(t => t.id === id).colors);
  const [{ theme, ...colors }, set] = useControls(() => {
    const now = T.current();
    return {
      theme: swatches({ value: T.idOf(now) }),
      'Customize colors': folder(Object.fromEntries(Object.keys(LABELS).map(k => [k, { value: now[k], label: LABELS[k] }])), { collapsed: true }),
      'Reset to default': button(() => pick(T.initial)),
    };
  }, { store });
  const key = JSON.stringify(colors);
  // At most one update per frame while a color is being dragged.
  useEffect(() => {
    const frame = requestAnimationFrame(() => { const id = T.apply(colors); if (id !== theme) set({ theme: id }); });
    return () => cancelAnimationFrame(frame);
  }, [key]);
  return <LevaPanel store={store} theme={look} fill flat titleBar={false} hideCopyButton />;
}

window.mountThemePanel = el => createRoot(el).render(<><Leva hidden /><Panel /></>);
