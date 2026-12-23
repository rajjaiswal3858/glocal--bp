# Glocal AI website

A static, frontend-only site. `build.js` turns `site/` into plain HTML in `dist/`; there are no runtime dependencies.

    npm install      # only needed for `npm test`
    npm start        # build and serve at http://localhost:5000
    npm test         # links, anchors, leftover names, then every page in Chrome at 3 widths

## Where things are

- `site/config.js`: company facts (email, phone, address, social links, clients, testimonials, form endpoint). Empty values are not shown on the site.
- `site/content.js`: services, industries, solutions, process, example projects, FAQs and articles
- `site/pages.js`: page templates
- `site/visuals.js`: icons and product illustrations
- `site/assets/`: styles, script, logo and fonts (Inter, Marcellus and Instrument Serif, all under the SIL Open Font License)
- `site/redirects.json`: old BetterPitch URLs and where they now go
- `serve.js`: local server; `check.js`: the tests

## Color themes

The "Colors" button opens a panel, built with [Leva](https://github.com/pmndrs/leva) (MIT), where visitors pick a theme or change its eight colors. The choice is saved in their own browser.

- Starting theme, or hiding the button: `theme` and `themePicker` in `site/config.js`.
- Add or edit themes: `site/theme/themes.js`, then `npm run build`. `npm test` checks the text contrast of every theme.
- `site/theme/engine.js` works out every other shade from the eight colors. Keep writing plain six-digit hex or `rgba()` colors in `site.css`; the build makes them follow the theme. Success, warning and error colors stay fixed.
- The panel is `site/theme/panel.jsx`, prebuilt into `site/assets/vendor/theme-panel.js` and loaded only when someone opens it. Run `npm install` and `npm run build:panel` after editing it or updating Leva.

## Deploy

Import the project in Vercel with default settings. `vercel.json` is written by the build; edit `site/redirects.json` or `build.js` instead. `.vercelignore` keeps the reference copy out of the deployment.

## Reference copy: do not publish

`archive/`, `betterpitch/`, `api/`, `server.js` and the capture scripts are the original BetterPitch build, a recording of artisan.co that contains Artisan's code, images and trademarks. The new site uses none of it. It is kept only for design comparison (`npm run reference:start`) and can be deleted. The original notes are in `README.reference.md`, and its Vercel settings are in `vercel.legacy.json`.
