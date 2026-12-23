// Page templates. Returns { route: { title, description, body, dark? } }.
const cfg = require('./config');
const C = require('./content');
const { icon, visual, mini, workbench, stage, mark } = require('./visuals');

const strip = s => s.replace(/<[^>]+>/g, '');
const btn = (href, label, cls = 'primary') => `<a class="btn ${cls}" href="${href}">${label}${icon('arrow')}</a>`;
const headBlock = (title, text = '', tag = 'h2') => `<div class="head reveal"><${tag}>${title}</${tag}>${text ? `<p>${text}</p>` : ''}</div>`;
const ticks = a => `<ul class="ticks">${a.map(x => `<li>${icon('check')}${x}</li>`).join('')}</ul>`;
const shapes = v => `<div class="shapes s${v}" aria-hidden="true"><i class="tri"></i><i class="ring"></i><i class="blob"></i><i class="star">${icon('spark')}</i></div>`;
const crumbs = a => `<nav class="crumbs" aria-label="Breadcrumb">${a.map(([h, l]) => h ? `<a href="${h}">${l}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${l}</span>`).join('')}</nav>`;
const service = slug => C.services.find(s => s.slug === slug);

const faq = (items, title = 'Common <span class="g">questions</span>') => `<section class="sec faq">${shapes(3)}<div class="wrap narrow">${headBlock(title)}
  <div class="faq-list reveal">${items.map(([q, a]) => `<details><summary>${q}${icon('chevron')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;

const cta = (title = 'Bring us the problem.<br><span class="g">We’ll help you find the build.</span>', text = 'Tell us what slows your team down. We’ll talk through whether AI can help and what a sensible first step looks like.') => `<section class="cta"><div class="wrap"><div class="head"><h2>${title}</h2><p>${text}</p></div>
  <div class="actions">${btn('/contact', 'Let’s talk')}${btn('/services', 'See our services', 'ghost')}</div></div><div class="wrap wide-wrap cta-frame">${workbench()}</div></section>`;

const pageHero = ({ crumb, title, lead, vis, actions = '' }) => `<section class="phero"><div class="tiles" aria-hidden="true"></div><div class="wrap ${vis ? 'split' : 'solo'}"><div>${crumb ? crumbs(crumb) : ''}<h1 class="enter">${title}</h1><p class="lead enter">${lead}</p>${actions ? `<div class="actions enter">${actions}</div>` : ''}</div>${vis ? `<div class="enter side">${visual(vis)}</div>` : ''}</div></section>`;

// Numbered list on one side, matching visual on the other. Auto-advances until used.
const switcher = (items, id, { link } = {}) => `<div class="switch" data-switch id="${id}"><div class="switch-list">${items.map((x, i) => `<div class="sw-item${i ? '' : ' on'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="${id}-${i}"><span class="num">${x.num || i + 1}</span>${x.name}</button></h3><div class="sw-more" id="${id}-${i}"><div><p>${x.desc || x.short || x.text}</p>${x.tags ? `<ul class="sw-tags">${x.tags.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}${link ? `<a class="more" href="${link(x)}">${x.cta || 'Explore ' + x.name}${icon('arrow')}</a>` : ''}</div></div></div>`).join('')}</div>
  <div class="switch-vis">${items.map((x, i) => `<div class="sv${i ? '' : ' on'}">${visual(x.visual)}</div>`).join('')}</div></div>`;

const industryCards = () => `<div class="cards three">${C.industries.map(x => `<a class="card glow reveal" href="/industries#${x.id}"><h3>${x.name}</h3><p>${x.short}</p><ul class="iconed">${x.items.map((t, i) => `<li><span class="tile t${i}">${icon([x.icon, 'spark', 'check'][i])}</span>${t}</li>`).join('')}</ul></a>`).join('')}</div>`;

const engagementCards = () => `<div class="cards three plans">${C.engagement.map((x, i) => `<article class="card glow reveal p${i}"><span class="tile">${icon(x.icon)}</span><h3>${x.name}</h3><p>${x.text}</p>${ticks(x.points)}<small>${x.best}</small>${btn('/contact', x.cta, i === 2 ? 'light' : 'outline')}</article>`).join('')}</div>`;

const exampleCard = (x, big) => `<a class="card ex glow reveal${big ? ' big' : ''}" href="/case-studies/${x.slug}"><div class="ex-vis">${visual(x.visual)}</div><div class="ex-t"><span class="tag">${x.tag}</span><h3>${x.name}</h3><p>${x.short}</p><span class="more">See the approach${icon('arrow')}</span></div></a>`;

// Home page: project list, curved marker and a fanned deck of cards. The deck repeats
// the list, so it is hidden from assistive tech and its links stay out of the tab order.
const projectDeck = (list, start = 0) => {
  const n = list.length, two = i => String(i).padStart(2, '0');
  return `<div class="pd-track"><div class="pdeck" data-deck="${start}"><div class="pd-side reveal"><div class="pd-list">${list.map((x, i) => `<div class="pd-item${i === start ? ' on' : ''}"><h3><button type="button" aria-expanded="${i === start}" aria-controls="pd-${i}"><span class="pd-n">${two(i + 1)}</span><span class="pd-name">${x.nick}</span></button></h3><span class="tag">${x.tag}</span><div class="pd-more" id="pd-${i}"><div><p><b>${x.tag} · ${x.area}</b></p><p>${x.short}</p><a class="more" href="/case-studies/${x.slug}">See the approach${icon('arrow')}</a></div></div></div>`).join('')}</div>${btn('/case-studies', 'View all examples', 'outline')}</div>
  <svg class="pd-arc" viewBox="0 0 64 440" aria-hidden="true"><defs><linearGradient id="pd-g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6d28d9"/><stop offset="1" stop-color="#d61f7f"/></linearGradient></defs><path class="pd-line" d="M8 20Q62 220 8 420"/><path class="pd-fill" stroke="url(#pd-g)"/>${list.map(() => '<circle r="4.5"/>').join('')}<g><circle r="10" fill="#fff" stroke="url(#pd-g)" stroke-width="3"/><circle r="4.5" fill="url(#pd-g)"/></g></svg>
  <div class="pd-main reveal"><div class="pd-stage" aria-hidden="true">${list.map((x, i) => `<div class="pd-card" data-depth="${(i - start + n) % n}"><div class="pd-tab"><span class="tag">${x.tag}</span>${x.nick}</div><div class="pd-t"><span class="tag">${x.tag}</span><b>${x.name}</b><p>${x.short}</p><a class="more" href="/case-studies/${x.slug}" tabindex="-1">See the approach${icon('arrow')}</a></div><div class="pd-v">${mini(x.visual)}</div></div>`).join('')}</div>
  <div class="pd-bar"><button type="button" class="pd-go prev" aria-label="Previous project">${icon('arrow')}</button><span class="pd-count">${two(start + 1)} / ${two(n)}</span><span class="pd-dots">${list.map((x, i) => `<button type="button" class="${i === start ? 'on' : ''}" aria-label="Show ${x.nick}"></button>`).join('')}</span><button type="button" class="pd-go next" aria-label="Next project">${icon('arrow')}</button></div></div></div></div>`;
};

const articleCard = x => `<a class="card art glow reveal" href="/resources/${x.slug}"><div class="art-top"><span class="tile">${icon(x.icon)}</span><span class="tag">${x.tag}</span></div><h3>${x.name}</h3><p>${x.short}</p><span class="more">${x.read}${icon('arrow')}</span></a>`;

// Rendered only once config.js holds approved entries.
const clients = () => cfg.clients.length ? `<section class="clients"><div class="wrap"><p>Clients we work with</p><div>${cfg.clients.map(c => `<img src="${c.logo}" alt="${c.name}" height="36" loading="lazy">`).join('')}</div></div></section>` : '';
const testimonials = () => cfg.testimonials.length ? `<section class="sec"><div class="wrap">${headBlock('What our <span class="g">clients say</span>')}<div class="cards three">${cfg.testimonials.map(t => `<figure class="card reveal"><blockquote>${t.quote}</blockquote><figcaption><b>${t.name}</b><br>${t.role}</figcaption></figure>`).join('')}</div></div></section>` : '';

const processStack = () => `<div class="stack">${C.process.map((x, i) => `<article class="step-card" style="--i:${i}"><div class="step-t"><span class="num">${i + 1}</span><h3>${x.name}</h3><p>${x.text}</p><p class="out">${x.out}</p></div><div class="step-v">${visual(x.visual)}</div></article>`).join('')}</div>`;

/* ------------------------------------------------------------------ home */
const demos = {
  agent: [
    ['Customer asks for a refund', ['Read the message', 'Found the order', 'Checked the return policy', 'Refund ready for approval']],
    ['Supplier sends an odd invoice', ['Read the document', 'Matched the purchase order', 'Price differs from the order', 'Sent to finance with a note']],
  ],
  knowledge: [
    ['“What is our parental leave policy?”', ['Searched HR policies', 'Checked your access', 'Found two relevant sections', 'Answered with sources']],
    ['“Which leases can end this year?”', ['Searched signed leases', 'Read the break clauses', 'Compared notice dates', 'List ready with clause links']],
  ],
};
const home = `
<section class="hero"><div class="hero-box"><div class="tiles" aria-hidden="true"></div><div class="wrap hero-grid">
  <div class="hero-copy"><span class="pill enter">${icon('spark')}AI development and innovation company</span>
  <h1 class="enter">Turn everyday work into intelligent systems <em>your team can rely on.</em></h1>
  <p class="enter">Glocal AI designs, builds and integrates custom AI for businesses, from first idea to daily use.</p>
  <div class="actions enter">${btn('/contact', 'Book a consultation', 'light')}${btn('/services', 'Explore services', 'glass')}</div></div>
  <div class="demo enter side" data-demo='${JSON.stringify(demos).replace(/'/g, '&#39;')}'>
    <div class="mode" role="group" aria-label="Choose a demo"><button type="button" class="on" aria-pressed="true" data-mode="agent">${icon('agent')}AI agent</button><span class="knob-w" aria-hidden="true"><i></i></span><button type="button" aria-pressed="false" data-mode="knowledge">${icon('search')}Knowledge AI</button></div>
    <div class="glass"><div class="orb-w"><button type="button" class="orb" aria-label="Play the demo">${icon('play')}</button><div class="wave" aria-hidden="true">${Array.from({ length: 41 }, (_, i) => `<i style="--h:${(6 + 26 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45))).toFixed(0)}px;--d:${(i % 9) * 90}ms"></i>`).join('')}</div></div>
      <ol class="run" aria-live="polite"></ol><div class="samples"></div>
      <small class="note">Illustrative demo</small></div>
  </div></div>
  <div class="wrap facts enter"><span>${icon('compass')}Strategy, build and support</span><span>${icon('shield')}Human approval where it matters</span><span>${icon('flow')}Fits the systems you use</span></div>
</div></section>
${clients()}
<section class="intro">${shapes(1)}<div class="wrap"><p class="kick reveal">${icon('flow')}See a workflow run, step by step</p>${headBlock('AI that moves from <span class="g">promising idea</span> to working product', 'Many AI projects stop at the demo. We plan for data, integration, testing and adoption from the first week, so there is something real at the end.')}
  <div class="actions reveal">${btn('/contact', 'Let’s talk')}${btn('/case-studies', 'See example projects', 'outline')}</div><div class="reveal">${stage()}</div></div></section>

<section class="sec tight"><div class="wrap bento">
  <article class="card b1 reveal"><span class="q" aria-hidden="true">${icon('target')}</span><h2 class="h3">We agree what success looks like before we write any code.</h2><p>Each project has a measure your business already cares about, and we check progress against it.</p></article>
  <article class="card b2 reveal"><h3>People stay in control</h3><p>Sensitive steps wait for approval.</p><div class="toggles" aria-hidden="true"><span>Approve refunds<i class="sw on"></i></span><span>Send routine replies<i class="sw"></i></span></div></article>
  <article class="card b3 reveal"><h3>Tested on your cases</h3><p>Quality is measured on real examples, before and after launch.</p></article>
  <article class="card b4 reveal"><h3>The right model for the job</h3><p>Chosen on quality, speed, cost and where your data can go.</p></article>
  <article class="card b5 reveal"><h3>One team, start to finish</h3><p>Strategy, data, engineering and support work together.</p></article>
</div></section>

<section class="sec about-duo">${shapes(2)}<div class="wrap">${headBlock('We help businesses put <span class="g">AI to work</span>', 'Glocal AI is an AI development company. We combine strategy, data and software engineering to solve specific business problems.')}
  <div class="duo-cards"><article class="card tall glow reveal"><div class="duo-vis">${visual('roadmap')}</div><h3>Our mission</h3><p>Make AI useful in everyday work, through systems that are practical to run and easy to understand.</p>${ticks(['Start from the problem, not the technology', 'Explain trade-offs in plain language', 'Build for the people who will use it'])}</article>
  <article class="card tall dark glow reveal"><div class="duo-vis">${visual('agent')}</div><h3>Our vision</h3><p>A workplace where people make the decisions and dependable AI handles the preparation.</p>${ticks(['People and AI working side by side', 'Clear limits and visible reasoning', 'Improvement that continues after launch'])}</article></div>
  <div class="center reveal">${btn('/about', 'More about Glocal AI', 'outline')}</div></div></section>

<section class="sec panel" id="process"><div class="wrap">${headBlock('How an idea becomes <span class="g">a working system</span>', 'Six stages, with a clear output and a chance to change direction at each one.')}${processStack()}</div></section>

<section class="sec projects">${shapes(1)}<div class="wrap">${headBlock('Projects we’d <span class="g">love to build with you</span>', 'These examples show how we approach common problems. They are illustrative and don’t describe client results.')}${projectDeck(C.examples)}</div></section>

<section class="sec panel"><div class="wrap">${headBlock('Why teams choose <span class="g">Glocal AI</span>', 'Good AI depends on good judgement as much as good models.')}${switcher(C.reasons, 'why')}</div></section>

<section class="sec tech"><div class="wrap"><div class="tech-card dark reveal">${headBlock('Technology chosen <span class="g">to fit your stack</span>', 'We use proven tools and choose them around your existing systems.')}<div class="tech-rows">${C.tech.map(([n, a], i) => `<div class="marq m${i}${i % 2 ? ' rev' : ''}"><h3><span class="tile t${i}">${icon(['spark', 'code', 'data'][i])}</span>${n}</h3><div class="marq-w"><ul>${a.map(t => `<li>${t}</li>`).join('')}</ul><ul aria-hidden="true">${a.map(t => `<li>${t}</li>`).join('')}</ul></div></div>`).join('')}</div></div></div></section>

<section class="sec">${shapes(2)}<div class="wrap">${headBlock('Choose how <span class="g">we work together</span>', 'Start small, commit to a project or add a team. You can move between them as needs change.')}${engagementCards()}</div></section>
${testimonials()}
<section class="sec panel"><div class="wrap">${headBlock('Ideas you can <span class="g">use this week</span>', 'Practical guides for people planning, buying or running AI.')}<div class="cards four">${C.articles.map(articleCard).join('')}</div></div></section>
${faq(C.faqs)}
${cta()}`;

/* ----------------------------------------------------------------- inner */
const P = {};
P['/'] = { title: 'Glocal AI | AI development, agents and automation', description: 'Glocal AI designs, builds and integrates custom AI: agents, generative AI, automation, machine learning and data engineering.', body: home };

P['/about'] = { title: 'About us', description: 'Glocal AI is an AI development company combining strategy, data and software engineering to solve specific business problems.',
  body: pageHero({ title: 'Practical AI, built by people who <em>listen first</em>', lead: 'Glocal AI helps businesses find where AI is useful, then designs, builds and supports the systems that make it work.', vis: 'custom', actions: btn('/contact', 'Let’s talk', 'light') + btn('/services', 'What we do', 'glass') })
  + `<section class="sec">${shapes(1)}<div class="wrap"><div class="duo-cards"><article class="card tall reveal"><span class="tile">${icon('target')}</span><h2 class="h3">Our mission</h2><p>Make AI useful in everyday work, through systems that are practical to run and easy to understand.</p></article><article class="card tall dark reveal"><span class="tile">${icon('eye')}</span><h2 class="h3">Our vision</h2><p>A workplace where people make the decisions and dependable AI handles the preparation.</p></article></div></div></section>
  <section class="sec panel"><div class="wrap">${headBlock('What guides <span class="g">our work</span>', 'Four habits that shape every project.')}<div class="cards four">${[['search', 'Understand before building', 'We watch how the work is done and talk to the people doing it.'], ['chat', 'Say it plainly', 'You hear about risks, limits and costs early, without jargon.'], ['shield', 'Design for mistakes', 'We assume AI will sometimes be wrong and plan what happens then.'], ['loop', 'Improve in the open', 'Quality is measured, shared and worked on after launch.']].map(([i, a, b]) => `<article class="card glow reveal"><span class="tile">${icon(i)}</span><h3>${a}</h3><p>${b}</p></article>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap">${headBlock('What makes us <span class="g">different</span>')}${switcher(C.reasons, 'why')}</div></section>
  <section class="sec panel"><div class="wrap">${headBlock('Ways to <span class="g">work with us</span>')}${engagementCards()}</div></section>` + cta() };

P['/services'] = { title: 'AI development services', description: 'Custom AI development, AI agents, generative AI, automation, machine learning, data engineering and AI consulting from Glocal AI.',
  body: pageHero({ title: 'AI services, from <em>first question to daily use</em>', lead: 'Seven connected services. Use one on its own, or bring several together around a single business problem.', vis: 'pipeline', actions: btn('/contact', 'Book a consultation', 'light') })
  + `<section class="sec">${shapes(2)}<div class="wrap">${headBlock('Find the <span class="g">right starting point</span>')}<div class="svc-grid">${C.services.map((x, i) => `<a class="card svc glow reveal${i === 0 || i === 6 ? ' wide' : ''}" href="/services/${x.slug}"><div><span class="tile">${icon(x.icon)}</span><h3>${x.name}</h3><p>${x.short}</p><span class="more">Explore the service${icon('arrow')}</span></div>${i === 0 || i === 6 ? visual(x.visual) : ''}</a>`).join('')}</div></div></section>
  <section class="sec panel" id="process"><div class="wrap">${headBlock('How we <span class="g">deliver</span>', 'Six stages, with a clear output at each one.')}${processStack()}</div></section>
  <section class="sec"><div class="wrap">${headBlock('Choose how <span class="g">we work together</span>')}${engagementCards()}</div></section>` + faq(C.faqs) + cta() };

C.services.forEach((s, i) => {
  const next = [C.services[(i + 1) % 7], C.services[(i + 2) % 7], C.services[(i + 3) % 7]];
  P['/services/' + s.slug] = { title: s.name, description: s.lead,
    body: pageHero({ crumb: [['/services', 'Services'], [null, s.name]], title: s.title.replace('<span class="g">', '<em>').replace('</span>', '</em>'), lead: s.lead, vis: s.visual, actions: btn('/contact?interest=' + s.slug, 'Discuss your project', 'light') })
    + `<section class="sec">${shapes(1 + i % 3)}<div class="wrap">${headBlock('What we <span class="g">can build</span>')}<div class="cards three">${s.build.map(([a, b], n) => `<article class="card glow reveal"><span class="num">${n + 1}</span><h3>${a}</h3><p>${b}</p></article>`).join('')}</div></div></section>
    <section class="sec panel"><div class="wrap split-2"><div class="reveal"><h2>How we <span class="g">approach it</span></h2><ol class="line">${s.steps.map(x => `<li>${x}</li>`).join('')}</ol></div><div class="card dark fit reveal"><h3>A good fit when</h3>${ticks(s.fit)}${btn('/contact?interest=' + s.slug, 'Talk it through', 'light')}</div></div></section>`
    + faq(s.faq) + `<section class="sec panel"><div class="wrap">${headBlock('Works well <span class="g">alongside</span>')}<div class="cards three">${next.map(x => `<a class="card glow reveal" href="/services/${x.slug}"><span class="tile">${icon(x.icon)}</span><h3>${x.name}</h3><p>${x.short}</p><span class="more">Explore the service${icon('arrow')}</span></a>`).join('')}</div></div></section>` + cta() };
});

const rows = (list, extra) => list.map((x, i) => `<section class="sec row${i % 2 ? ' panel flip' : ''}" id="${x.id}"><div class="wrap split-2"><div class="reveal"><span class="tile">${icon(x.icon)}</span>${x.problem ? `<p class="problem">${x.problem}</p>` : ''}<h2>${x.name}</h2><p class="lead">${x.text}</p>${ticks(x.points || x.items)}${extra(x)}</div><div class="reveal row-vis">${visual(x.visual)}</div></div></section>`).join('');

P['/industries'] = { title: 'Industries', description: 'How Glocal AI applies AI in healthcare, finance, retail and e-commerce, real estate, education and technology.',
  body: pageHero({ title: 'AI shaped by <em>the work you do</em>', lead: 'Each sector has its own data, rules and pressures. We start there, then choose the technology.', actions: btn('/contact', 'Talk about your industry', 'light') + `<div class="jump">${C.industries.map(x => `<a href="#${x.id}">${icon(x.icon)}${x.name}</a>`).join('')}</div>` })
  + rows(C.industries, x => `<p class="care">${icon('shield')}<span>${x.care}</span></p>`) + cta('Don’t see <span class="g">your industry?</span>', 'Many problems are shared across sectors. Tell us about yours and we’ll say whether we can help.') };

P['/solutions'] = { title: 'Solutions', description: 'AI solutions for common business problems: knowledge assistants, document processing, support agents, forecasting and unified data.',
  body: pageHero({ title: 'Start with the problem <em>you want gone</em>', lead: 'Five common business problems and the AI systems we would build to solve them. Each one is adapted to your data and tools.', actions: btn('/contact', 'Describe your problem', 'light') + `<div class="jump">${C.solutions.map(x => `<a href="#${x.id}">${icon(x.icon)}${x.name}</a>`).join('')}</div>` })
  + rows(C.solutions, x => `<div class="actions left">${btn('/contact?interest=' + x.service, 'Discuss this solution')}<a class="more" href="/services/${x.service}">${service(x.service).name}${icon('arrow')}</a></div>`) + cta() };

P['/case-studies'] = { title: 'Case studies and example projects', description: 'Example AI projects that show how Glocal AI approaches common business problems.',
  body: pageHero({ title: 'See how we’d <em>solve it</em>', lead: 'Four example projects, from the starting problem to how success would be measured.' })
  + `<section class="sec">${shapes(2)}<div class="wrap"><p class="notice reveal">${icon('eye')}<span>These are illustrative examples, not client work. We’ll add client case studies here as each client approves them.</span></p><div class="ex-grid">${C.examples.map((x, i) => exampleCard(x, i === 0 || i === 3)).join('')}</div></div></section>` + cta() };

C.examples.forEach((x, i) => { const n = C.examples[(i + 1) % C.examples.length];
  P['/case-studies/' + x.slug] = { title: x.name, description: x.short,
    body: pageHero({ crumb: [['/case-studies', 'Case studies'], [null, 'Example project']], title: x.name, lead: x.short, vis: x.visual })
    + `<section class="sec"><div class="wrap"><p class="notice reveal">${icon('eye')}<span>This is an illustrative example, not client work.</span></p><div class="split-2 top"><div class="reveal"><h2>The situation</h2><p class="lead">${x.situation}</p></div><div class="reveal"><h2>Our approach</h2><ol class="line">${x.approach.map(t => `<li>${t}</li>`).join('')}</ol></div></div></div></section>
    <section class="sec panel"><div class="wrap split-2"><div class="card dark fit reveal"><h3>How we’d measure success</h3>${ticks(x.measure)}</div><div class="reveal"><h2>What it’s <span class="g">made of</span></h2><ul class="chips">${x.stack.map(t => `<li>${icon('check')}${t}</li>`).join('')}</ul><div class="actions left">${btn('/services/' + x.service, service(x.service).name, 'outline')}</div></div></div></section>
    <section class="sec"><div class="wrap">${headBlock('Next <span class="g">example</span>')}<div class="ex-grid one">${exampleCard(n, true)}</div></div></section>` + cta() }; });

P['/resources'] = { title: 'Resources and insights', description: 'Practical guides from Glocal AI on choosing use cases, AI agents, retrieval-augmented generation and data readiness.',
  body: pageHero({ title: 'Clear thinking on <em>useful AI</em>', lead: 'Short, practical guides for people planning, buying or running AI in a business.' })
  + `<section class="sec">${shapes(3)}<div class="wrap"><a class="card lead-art glow reveal" href="/resources/${C.articles[0].slug}"><div><span class="tag">${C.articles[0].tag}</span><h2>${C.articles[0].name}</h2><p>${C.articles[0].short}</p><span class="more">${C.articles[0].read}${icon('arrow')}</span></div>${visual(C.articles[0].visual)}</a><div class="cards three">${C.articles.slice(1).map(articleCard).join('')}</div></div></section>` + cta() };

C.articles.forEach((x, i) => { P['/resources/' + x.slug] = { title: x.name, description: x.short,
  body: pageHero({ crumb: [['/resources', 'Resources'], [null, x.tag]], title: x.name, lead: `${x.short} <span class="read">${x.read}</span>` })
  + `<article class="sec prose"><div class="wrap narrow">${x.body}</div></article><section class="sec panel"><div class="wrap">${headBlock('Keep <span class="g">reading</span>')}<div class="cards three">${C.articles.filter(a => a !== x).map(articleCard).join('')}</div></div></section>` + cta() }; });

const direct = [cfg.email && ['mail', cfg.email, 'mailto:' + cfg.email], cfg.phone && ['phone', cfg.phone, 'tel:' + cfg.phone.replace(/[^+\d]/g, '')], cfg.address && ['pin', cfg.address]].filter(Boolean);
const field = (id, label, attrs = '', extra = '') => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" ${attrs}>${extra}<p class="err" id="${id}-err" hidden></p></div>`;
P['/contact'] = { title: 'Contact us', description: 'Talk to Glocal AI about an AI project, agent, automation or data problem.',
  body: `<section class="phero contact"><div class="tiles" aria-hidden="true"></div><div class="wrap split"><div><h1 class="enter">Let’s talk about <em>what you want to build</em></h1><p class="lead enter">Tell us about the problem in your own words. You don’t need a specification or a technical background.</p>
  <ol class="line light enter"><li>We read your message and prepare questions</li><li>We talk through the problem, the data and the options</li><li>You get a suggested next step, even if it isn’t AI</li></ol>
  ${direct.length ? `<ul class="direct enter">${direct.map(([i, t, h]) => `<li>${icon(i)}${h ? `<a href="${h}">${t}</a>` : t}</li>`).join('')}</ul>` : ''}</div>
  <form class="card form enter side" novalidate data-endpoint="${cfg.formEndpoint || ''}" data-email="${cfg.email || ''}"><h2 class="h3">Tell us about your project</h2>
  <div class="two">${field('name', 'Name', 'required autocomplete="name"')}${field('email', 'Work email', 'type="email" required autocomplete="email"')}</div>${field('company', 'Company (optional)', 'autocomplete="organization"')}
  <div class="field"><label for="interest">What do you need help with?</label><select id="interest" name="interest"><option value="">I’m not sure yet</option>${C.services.map(s => `<option value="${s.slug}">${s.name}</option>`).join('')}</select></div>
  <div class="field"><label for="message">What problem are you trying to solve?</label><textarea id="message" name="message" rows="5" required></textarea><p class="err" id="message-err" hidden></p></div>
  <button class="btn primary" type="submit">Prepare message${icon('arrow')}</button><div class="form-out" role="status" tabindex="-1"></div></form></div></section>` + faq(C.faqs) };

const legal = (title, lead, body) => ({ title, description: lead, body: pageHero({ title, lead }) + `<article class="sec prose"><div class="wrap narrow">${body}</div></article>` });
P['/privacy'] = legal('Privacy policy', 'What this website does, and doesn’t do, with your information.', `
<h2>Browsing this website</h2><p>This website doesn’t set advertising or analytics cookies. It uses temporary browser storage to remember that the opening animation has played, and your browser clears it when you close the tab. ${cfg.themePicker ? 'If you change the site colors, your browser saves your choice until you reset it or clear your browsing data. It isn’t sent to us. ' : ''}Our hosting provider may keep standard server logs, such as IP addresses and page requests, to run and protect the service.</p>
<h2>Contacting us</h2><p>If you send us a message, we use the details you provide to reply and to discuss your project.</p>
<h2>Your choices</h2><p>You can ask what personal information we hold about you, or ask us to correct or delete it, through our <a href="/contact">contact page</a>.</p>
<h2>Changes</h2><p>We’ll update this page if the way the website handles information changes.</p>`);
P['/terms'] = legal('Terms of use', 'The basics of using this website.', `
<h2>Using this website</h2><p>The information here is general and may change. It isn’t technical, legal or financial advice for your situation.</p>
<h2>Examples and demos</h2><p>Example projects, interface illustrations and demos use sample data. They don’t represent client work or promised results.</p>
<h2>Content</h2><p>Please ask for permission before reusing the Glocal AI name, logo or website content. Product names mentioned on this website belong to their owners.</p>
<h2>Services</h2><p>Any project we deliver is covered by its own written agreement.</p>`);
P['/404'] = { title: 'Page not found', description: 'This page could not be found.', body: pageHero({ title: 'This page <em>isn’t here</em>', lead: 'The link may be old or mistyped. Try one of these instead.', actions: btn('/', 'Go to the home page', 'light') + btn('/services', 'See our services', 'glass') }) };

module.exports = { pages: P, strip, btn, mark };
