// Company facts that only Glocal AI can supply. Anything left null / empty is
// simply not rendered, so the site never shows invented details.
module.exports = {
  name: 'Glocal AI',
  siteUrl: null,        // e.g. 'https://www.example.com' -> adds canonical URLs and sitemap.xml
  email: null,          // shown in the footer and on /contact; contact form opens a pre-filled email
  phone: null,
  address: null,
  theme: 'glocal',      // starting color theme; ids are in site/theme/themes.js
  themePicker: true,    // shows visitors the "Colors" button; false removes it
  formEndpoint: null,   // URL accepting a JSON POST; takes priority over email
  social: [],           // [{ label: 'LinkedIn', url: 'https://...' }]
  clients: [],          // [{ name: 'Client', logo: '/assets/img/client.svg' }] with written permission
  testimonials: [],     // [{ quote, name, role }] with written permission
};
