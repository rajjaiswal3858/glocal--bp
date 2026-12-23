// Bundles the Leva color panel into one file that ships with the site, so the site
// itself still builds without npm packages. Run after editing site/theme/panel.jsx
// or updating leva: npm run build:panel
require('esbuild').buildSync({
  entryPoints: ['site/theme/panel.jsx'], outfile: 'site/assets/vendor/theme-panel.js', absWorkingDir: __dirname,
  bundle: true, minify: true, format: 'iife', target: 'es2020', define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'eof', logLevel: 'info',
});
