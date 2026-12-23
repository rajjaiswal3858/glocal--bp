// Interactions for the Glocal AI site. Every feature is optional: with this file
// missing or motion reduced, all content is still visible and links still work.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wide = matchMedia('(min-width: 1241px)');
  const arrow = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const CHECK = arrow + '<path d="m5 12.500 4.500 4.500L19 7.500"/></svg>', PLAY = arrow + '<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/></svg>';

  /* opening curtain, once per tab */
  let seen = true;
  try { seen = sessionStorage.getItem('seen'); sessionStorage.setItem('seen', '1'); } catch { /* storage blocked */ }
  if (!seen && !calm) {
    const c = document.createElement('div');
    c.id = 'curtain'; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = ['var(--hot)', 'var(--peach)', 'var(--cyan)', 'var(--violet)', 'var(--lav)'].map((x, i) => `<i style="background:${x};animation-delay:${i * 70}ms"></i>`).join('');
    document.body.append(c);
    setTimeout(() => c.remove(), 1300);
  }

  /* header: menus, drawer, colour over dark sections, progress bar */
  const nav = $('.nav'), burger = $('.burger'), menus = $$('.has');
  const setMenu = (li, open) => { li.classList.toggle('open', open); $('.tog', li).setAttribute('aria-expanded', open); };
  const closeAll = except => menus.forEach(m => m !== except && setMenu(m, false));
  menus.forEach(li => {
    let t;
    $('.tog', li).addEventListener('click', () => { const o = !li.classList.contains('open'); closeAll(li); setMenu(li, o); });
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) { clearTimeout(t); closeAll(li); setMenu(li, true); } });
    li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide.matches) t = setTimeout(() => setMenu(li, false), 160); });
    li.addEventListener('focusout', e => { if (wide.matches && !li.contains(e.relatedTarget)) setMenu(li, false); });
  });
  const drawer = open => { nav.classList.toggle('menu', open); burger.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; if (!open) closeAll(); };
  burger.addEventListener('click', () => drawer(!nav.classList.contains('menu')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => { drawer(false); }));
  wide.addEventListener('change', () => drawer(false));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = menus.find(m => m.classList.contains('open'));
    if (open) { setMenu(open, false); $('.tog', open).focus(); } else if (nav.classList.contains('menu')) { drawer(false); burger.focus(); }
  });
  document.addEventListener('click', e => { if (wide.matches && !e.target.closest('.has')) closeAll(); });

  const bar = document.createElement('div');
  bar.id = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
  const darks = $$('.night, .foot');
  let tick = false;
  const onScroll = () => {
    tick = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    nav.classList.toggle('on-dark', darks.some(d => { const r = d.getBoundingClientRect(); return r.top < 38 && r.bottom > 38; }));
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll); onScroll();

  /* color themes: the panel (Leva) is fetched only when someone opens it */
  const { themes, panel, v } = document.currentScript.dataset;
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
  const tint = () => $('meta[name=theme-color]').setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--night2').trim());
  document.addEventListener('themechange', tint); tint();
  if (themes) {
    /* a theme saved before the site's colors last changed is worked out again */
    try { const s = JSON.parse(localStorage.getItem('glocal-theme')); if (s && s.v !== v) script(themes).then(() => GlocalTheme.apply(GlocalTheme.current()), () => {}); } catch { /* nothing saved */ }
    const open = document.createElement('button'), box = document.createElement('div');
    open.type = 'button'; open.className = 'tp-open'; open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'theme-panel');
    open.innerHTML = arrow + '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800H18a3 3 0 0 0 3-3C21 7 17 3 12 3z"/><path d="M7.500 12h.01M9.500 7.800h.01M14.500 7.800h.01" stroke-width="2.600"/></svg><span>Colors</span>';
    box.id = 'theme-panel'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Site colors');
    box.innerHTML = `<div class="tp-head"><b>Site colors</b><button type="button" aria-label="Close">${arrow}<path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="tp-body" role="status">Loading…</div>`;
    document.body.append(open, box);
    const body = $('.tp-body', box), close = $('button', box);
    let ready;
    const toggle = on => {
      box.hidden = !on; open.setAttribute('aria-expanded', on);
      if (!on) return open.focus();
      close.focus();
      ready ??= (window.GlocalTheme ? Promise.resolve() : script(themes)).then(() => script(panel)).then(() => { body.textContent = ''; body.removeAttribute('role'); mountThemePanel(body); })
        .catch(() => { ready = null; body.textContent = 'The color panel didn’t load. Close it and try again.'; });
    };
    open.addEventListener('click', () => toggle(box.hidden));
    close.addEventListener('click', () => toggle(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) toggle(false); });
  }

  /* entrance and reveals */
  $$('.hero, .phero').forEach(h => $$('.enter', h).forEach((e, i) => e.style.setProperty('--n', i)));
  $$('.cards, .bento, .ex-grid, .svc-grid, .duo-cards').forEach(g => $$(':scope > .reveal', g).forEach((e, i) => e.style.setProperty('--dl', (i % 4) * 80 + 'ms')));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    setTimeout(() => e.target.style.setProperty('--dl', '0ms'), 1200);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .05 });
  $$('.reveal').forEach(e => io.observe(e));
  /* pause looping animation that is off screen */
  const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '100px' });
  $$('.vis, .frame, .shapes, .marq, .scene').forEach(e => live.observe(e));

  /* tile grid: soft pulses, and tiles light up under the pointer */
  $$('.tiles').forEach(t => {
    const fill = () => {
      const cols = Math.ceil(t.clientWidth / 92), rows = Math.min(14, Math.ceil(t.clientHeight / 52));
      t.style.gridTemplateColumns = `repeat(${cols},1fr)`;
      t.innerHTML = '<i></i>'.repeat(cols * rows);
    };
    fill(); let w = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 60) { w = innerWidth; fill(); } });
    if (calm) return;
    let on = true; new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(t);
    setInterval(() => { if (!on || document.hidden) return; for (let k = 0; k < 4; k++) { const c = t.children[Math.random() * t.children.length | 0]; if (!c) return; c.classList.add('p'); setTimeout(() => c.classList.remove('p'), 1100); } }, 420);
    let last;
    if (hover) t.parentElement.addEventListener('pointermove', e => {
      const b = t.getBoundingClientRect(), cols = getComputedStyle(t).gridTemplateColumns.split(' ').length;
      const c = t.children[Math.floor((e.clientY - b.top) / 52) * cols + Math.floor((e.clientX - b.left) / (b.width / cols))];
      if (c && c !== last) { last?.classList.remove('h'); c.classList.add('h'); last = c; }
    });
  });

  /* spotlight in the night section */
  if (hover && !calm) $$('.night').forEach(n => n.addEventListener('pointermove', e => {
    const b = n.getBoundingClientRect(); n.style.setProperty('--mx', e.clientX - b.left + 'px'); n.style.setProperty('--my', e.clientY - b.top + 'px');
  }));

  if (hover && !calm) $$('.foot').forEach(n => n.addEventListener('pointermove', e => {
    const b = n.getBoundingClientRect(); n.style.setProperty('--mx', e.clientX - b.left + 'px'); n.style.setProperty('--my', e.clientY - b.top + 'px');
  }));

  /* 3D workflow stage: tilts with scroll and pointer, plays one step at a time */
  const st = $('[data-stage]');
  if (st) {
    const plane = $('.plane', st), steps = $$('.step', st), lanes = $$('.lane', st), comets = $$('.comet', st), tags = $$('.who', st), dots = $$('.dots6 i', st);
    const orb = $('.orb3', st), now = $('.now', st), btn = $('.flow-btn', st), idle = now.textContent;
    const fire = (el, cls) => { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); };
    /* [node, tag, text]; node null = the core is working */
    const story = [[0, null, 'A customer asks for a refund'], [1, null, 'The order is looked up'], [2, 2, 'The returns policy is applied'], [null, 0, 'The agent decides what to do'], [3, null, 'A reply is drafted'], [4, 1, 'The refund waits for approval'], [5, null, 'A person gets the full context']];
    let on = !calm, visible = false, i = 0, timer;
    const clear = () => { steps.forEach(x => x.classList.remove('on', 'done')); lanes.forEach(x => x.classList.remove('lit')); tags.forEach(x => x.classList.remove('on')); dots.forEach(x => x.classList.remove('on')); };
    const step = () => {
      if (i === story.length) { i = 0; clear(); }
      const [n, tag, text] = story[i];
      steps.forEach(x => { if (x.classList.contains('on')) { x.classList.remove('on'); x.classList.add('done'); } });
      tags.forEach((x, k) => x.classList.toggle('on', k === tag));
      dots.forEach((x, k) => x.classList.toggle('on', k === i));
      now.textContent = text;
      if (n === null) fire(orb, 'sq');
      else {
        lanes[n].classList.add('lit'); fire(comets[n], 'go');
        /* inputs light up first, results light up when the pulse arrives */
        if (n < 3) steps[n].classList.add('on'); else { fire(orb, 'sq'); setTimeout(() => on && steps[n].classList.add('on'), calm ? 0 : 620); }
      }
      i++;
    };
    const run = () => { clearInterval(timer); if (on && visible) { step(); timer = setInterval(step, 1700); } };
    const label = () => { st.classList.toggle('playing', on); $('b', btn).textContent = on ? 'Pause' : 'Play'; btn.setAttribute('aria-label', on ? 'Pause the workflow' : 'Play the workflow'); };
    btn.addEventListener('click', () => { on = !on; label(); on ? run() : clearInterval(timer); if (!on && !i) now.textContent = idle; });
    label();
    new IntersectionObserver(([e]) => { if (visible === e.isIntersecting) return; visible = e.isIntersecting; run(); }, { threshold: .25 }).observe(plane);

    if (!calm) {
      let px = 0, py = 0, rx = 24, ry = 0, raf = 0;
      const frame = () => {
        const b = st.getBoundingClientRect(), into = Math.min(1, Math.max(0, (innerHeight - b.top) / (innerHeight * .85)));
        const tx = 26 - 17 * into - py * 9, ty = px * 11;
        rx += (tx - rx) * .09; ry += (ty - ry) * .09;
        plane.style.setProperty('--rx', rx.toFixed(2) + 'deg'); plane.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        raf = Math.abs(tx - rx) + Math.abs(ty - ry) > .03 ? requestAnimationFrame(frame) : 0;
      };
      const kick = () => { if (!raf && visible && innerWidth > 980) raf = requestAnimationFrame(frame); };
      new IntersectionObserver(kick).observe(st);
      addEventListener('scroll', kick, { passive: true });
      if (hover) {
        st.addEventListener('pointermove', e => { const b = st.getBoundingClientRect(); px = (e.clientX - b.left) / b.width - .5; py = (e.clientY - b.top) / b.height - .5; kick(); });
        st.addEventListener('pointerleave', () => { px = py = 0; kick(); });
      }
    }
  }

  /* closing section: GSAP is fetched only as the visitor gets near it */
  const end = $('.cta') || $('.foot');
  if (!calm) {
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      near.disconnect();
      const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
      load('/assets/vendor/gsap.min.js').then(() => load('/assets/vendor/ScrollTrigger.min.js')).then(() => load('/assets/finale.js')).catch(() => { /* section stays visible, just still */ });
    }, { rootMargin: '1600px 0px' });
    near.observe(end);
  }

  /* numbered switchers */
  $$('[data-switch]').forEach(s => {
    const items = $$('.sw-item', s), vis = $$('.sv', s);
    let cur = 0, timer, held = calm;
    const show = i => { cur = i; items.forEach((x, n) => { x.classList.toggle('on', n === i); $('button', x).setAttribute('aria-expanded', n === i); }); vis.forEach((x, n) => x.classList.toggle('on', n === i)); };
    const stop = () => { held = true; clearInterval(timer); };
    items.forEach((x, i) => $('button', x).addEventListener('click', () => { stop(); show(i); }));
    s.addEventListener('focusin', stop); s.addEventListener('pointerenter', stop); s.addEventListener('touchstart', stop, { passive: true });
    /* on small screens advancing would move the page under the reader */
    new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting && !held && innerWidth > 980) timer = setInterval(() => show((cur + 1) % items.length), 4500); }, { threshold: .4 }).observe(s);
  });

  /* project deck: one position (0 = first project, 1.5 = halfway from the second to the
     third) drives the cards, the line, its marker, the list and the dots. On large screens
     the deck stays in view while scrolling moves the position; elsewhere the buttons do. */
  $$('[data-deck]').forEach(d => {
    const track = d.parentElement, list = $('.pd-list', d), items = $$('.pd-item', d), cards = $$('.pd-card', d), dots = $$('.pd-dots button', d), heads = items.map(x => $('button', x));
    const svg = $('.pd-arc', d), line = $('.pd-line', svg), fill = $('.pd-fill', svg), spots = $$(':scope > circle', svg), marker = $('g', svg), count = $('.pd-count', d), n = items.length;
    const mod = v => ((v % n) + n) % n, mix = (a, b, t) => a + (b - a) * t, soft = t => t * t * (3 - 2 * t);
    const small = matchMedia('(max-width: 680px)');
    let pos = +d.dataset.deck, goal = pos, cur = -1, pinned = false, top = 0, step = 1, lead = 0, timer, idle, held = calm, frame = 0, last = 0, until = 0;

    /* resting places from front to back: x, y, z, scale, tilt */
    const poses = () => small.matches
      ? [[0, 18, 0, 1, -.5], [-6, -26, -60, .95, -1], [8, -88, -120, .9, .6], [22, -150, -180, .85, 1.2]]
      : [[0, 18, 0, 1, -.5], [-28, -26, -60, .95, -2], [18, -88, -120, .9, 1], [62, -150, -180, .85, 2.5]];
    const draw = () => {
      const P = poses(), end = P.length - 1;
      cards.forEach((c, k) => {
        const q = mod(k - pos), leaving = q > n - 1, t = leaving ? n - q : q % 1;
        const a = P[leaving ? 0 : Math.min(end, Math.floor(q))], b = P[leaving ? Math.min(end, n - 1) : Math.min(end, Math.ceil(q))];
        const e = leaving ? soft(t) : t, v = a.map((x, i) => mix(x, b[i], e));
        /* the front card swings out to the side, then tucks in at the back of the pile */
        const swing = leaving ? Math.sin(Math.PI * e) : 0;
        c.style.transform = `translate3d(calc(${v[0]}px + ${swing * (small.matches ? 60 : 88)}%),${v[1] + swing * 26}px,${v[2]}px) scale(${v[3] - swing * .08}) rotate(${v[4] + swing * 9}deg)`;
        c.style.opacity = small.matches ? 1 - swing * .9 : 1 - swing * .35;
        c.style.zIndex = leaving && t < .5 ? n + 1 : n - Math.round(leaving ? n - 1 : q);
      });
      if (svg.getClientRects().length) {
        const o = svg.getBoundingClientRect(), l = list.getBoundingClientRect(), y0 = l.top - o.top - 14, y1 = l.bottom - o.top + 14, mid = (y0 + y1) / 2;
        const ys = heads.map(h => { const r = h.getBoundingClientRect(); return r.top + r.height / 2 - o.top; });
        const at = y => Math.min(1, Math.max(0, (y - y0) / (y1 - y0))), x = t => 8 + 108 * t * (1 - t);
        const p = mod(pos), i = Math.floor(p), y = mix(ys[i], ys[(i + 1) % n], p - i), t = at(y);
        line.setAttribute('d', `M8 ${y0}Q62 ${mid} 8 ${y1}`);
        fill.setAttribute('d', `M8 ${y0}Q${mix(8, 62, t)} ${mix(y0, mid, t)} ${x(t)} ${y}`);
        spots.forEach((s, k) => { s.setAttribute('cx', x(at(ys[k]))); s.setAttribute('cy', ys[k]); s.classList.toggle('past', ys[k] <= y + 1); });
        marker.style.transform = `translate(${x(t)}px,${y}px)`;
      }
      const now = mod(Math.round(pos));
      if (now === cur) return;
      cur = now;
      items.forEach((x, k) => { x.classList.toggle('on', k === cur); heads[k].setAttribute('aria-expanded', k === cur); });
      cards.forEach((c, k) => { c.dataset.depth = mod(k - cur); });
      dots.forEach((x, k) => x.classList.toggle('on', k === cur));
      count.textContent = [cur + 1, n].map(v => String(v).padStart(2, '0')).join(' / ');
      until = performance.now() + 700; /* the list is still opening: keep the line attached to it */
    };
    const tick = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      pos = calm || Math.abs(goal - pos) < .0005 ? goal : pos + (goal - pos) * (1 - Math.exp(-dt * 7));
      draw();
      frame = pos !== goal || now < until ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };

    const read = () => {
      if (!pinned) return;
      const raw = Math.min(n - 1, Math.max(0, (top - track.getBoundingClientRect().top - lead) / step)), i = Math.floor(raw);
      /* each project rests for a moment; a scroll that stops in between finishes the change */
      goal = i + soft(Math.min(1, Math.max(0, (raw - i - .15) / .7)));
      clearTimeout(idle); idle = setTimeout(() => { goal = Math.round(goal); run(); }, 140);
      run();
    };
    const measure = () => {
      const nav = $('.nav').offsetHeight, room = innerHeight - nav, h = d.offsetHeight, was = pinned;
      pinned = !calm && innerWidth > 980 && h <= room;
      track.classList.toggle('pin', pinned);
      if (pinned) {
        top = nav + (room - h) / 2; step = Math.max(300, innerHeight * .45); lead = step * .3;
        d.style.top = top + 'px'; track.style.height = h + step * (n - 1) + lead * 2 + 'px';
        clearInterval(timer); read();
      } else { d.style.top = track.style.height = ''; if (was) goal = Math.round(goal); }
      until = performance.now() + 100; run();
    };
    const go = i => {
      if (pinned) return scrollTo({ top: scrollY + track.getBoundingClientRect().top - top + lead + mod(i) * step, behavior: 'smooth' });
      const by = mod(i - Math.round(goal)); /* the short way round */
      goal = Math.round(goal) + (by > n / 2 ? by - n : by); run();
    };
    const stop = () => { held = true; clearInterval(timer); };
    [heads, cards, dots].forEach(a => a.forEach((x, i) => x.addEventListener('click', () => { stop(); if (i !== cur) go(i); })));
    $('.prev', d).addEventListener('click', () => { stop(); go(cur - 1); });
    $('.next', d).addEventListener('click', () => { stop(); go(cur + 1); });
    heads.forEach((h, i) => h.addEventListener('keydown', e => {
      const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!by) return;
      e.preventDefault(); const to = mod(i + by); go(to); heads[to].focus({ preventScroll: true });
    }));
    d.addEventListener('focusin', stop); d.addEventListener('pointerenter', stop); d.addEventListener('touchstart', stop, { passive: true });
    new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting && !held && !pinned && innerWidth > 980) timer = setInterval(() => { goal = Math.round(goal) + 1; run(); }, 4500); }, { threshold: .4 }).observe(d);
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    measure(); pos = goal; draw();
  });

  /* hero demo */
  const demo = $('[data-demo]');
  if (demo) {
    const data = JSON.parse(demo.dataset.demo), run = $('.run', demo), list = $('.samples', demo);
    let mode = 'agent', timers = [];
    const play = i => {
      timers.forEach(clearTimeout); timers = []; run.innerHTML = '';
      $$('button', list).forEach((b, n) => { b.classList.toggle('on', n === i); b.setAttribute('aria-pressed', n === i); });
      demo.classList.add('busy');
      const steps = data[mode][i][1];
      steps.forEach((t, n) => timers.push(setTimeout(() => {
        const li = document.createElement('li'); li.innerHTML = CHECK; li.append(t); run.append(li);
        if (n === steps.length - 1) demo.classList.remove('busy');
      }, calm ? 0 : 450 + n * 850)));
    };
    const set = m => {
      mode = m; demo.classList.toggle('k', m === 'knowledge');
      $$('[data-mode]', demo).forEach(b => { b.classList.toggle('on', b.dataset.mode === m); b.setAttribute('aria-pressed', b.dataset.mode === m); });
      list.innerHTML = '';
      data[m].forEach(([label], i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = PLAY; b.append(label); b.addEventListener('click', () => play(i)); list.append(b); });
      play(0);
    };
    $$('[data-mode]', demo).forEach(b => b.addEventListener('click', () => set(b.dataset.mode)));
    $('.knob-w', demo).addEventListener('click', () => set(mode === 'agent' ? 'knowledge' : 'agent'));
    $('.orb', demo).addEventListener('click', () => play(Math.max(0, $$('button', list).findIndex(b => b.classList.contains('on')))));
    set('agent');
  }

  /* contact form: posts to an endpoint, or opens an email, or (until either is
     configured in site/config.js) hands the visitor their message to copy */
  const form = $('.form');
  if (form) {
    const out = $('.form-out', form), { endpoint, email } = form.dataset, submit = $('[type=submit]', form);
    if (endpoint) submit.firstChild.textContent = 'Send message';
    const want = new URLSearchParams(location.search).get('interest');
    if (want && [...form.interest.options].some(o => o.value === want)) form.interest.value = want;
    const need = { name: 'Enter your name.', email: 'Enter an email address, like name@company.com.', message: 'Tell us a little about the problem.' };
    const check = k => {
      const f = form.elements[k], bad = !f.value.trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(f.value.trim())), er = $(`#${k}-err`);
      er.hidden = !bad; er.textContent = bad ? need[k] : ''; f.setAttribute('aria-invalid', bad);
      bad ? f.setAttribute('aria-describedby', k + '-err') : f.removeAttribute('aria-describedby');
      return !bad;
    };
    Object.keys(need).forEach(k => form.elements[k].addEventListener('input', () => form.elements[k].getAttribute('aria-invalid') === 'true' && check(k)));
    const say = (msg, text) => {
      out.innerHTML = ''; const p = document.createElement('p'); p.textContent = msg; out.append(p);
      if (text) {
        const pre = document.createElement('pre'); pre.textContent = text;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn outline'; b.textContent = 'Copy message';
        b.addEventListener('click', () => navigator.clipboard.writeText(text).then(() => { b.textContent = 'Copied'; }, () => { getSelection().selectAllChildren(pre); b.textContent = 'Selected. Press Ctrl+C to copy'; }));
        out.append(pre, b);
      }
      out.focus({ preventScroll: true }); out.scrollIntoView({ block: 'nearest' });
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const bad = Object.keys(need).filter(k => !check(k));
      if (bad.length) return form.elements[bad[0]].focus();
      const v = Object.fromEntries(new FormData(form)), topic = form.interest.selectedOptions[0].text;
      const text = `Name: ${v.name}\nEmail: ${v.email}\n${v.company ? `Company: ${v.company}\n` : ''}Topic: ${topic}\n\n${v.message}`;
      if (endpoint) {
        submit.disabled = true;
        try {
          const r = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(v) });
          if (!r.ok) throw new Error(r.status);
          form.reset(); say('Thanks, your message has been sent.');
        } catch { say('Your message wasn’t sent. Check your connection and try again, or copy it below.', text); }
        submit.disabled = false;
      } else if (email) {
        location.href = `mailto:${email}?subject=${encodeURIComponent('Project enquiry: ' + topic)}&body=${encodeURIComponent(text)}`;
        say(`Your email app should open with this message. If it doesn’t, copy it and send it to ${email}.`, text);
      } else say('Your message is ready, but it hasn’t been sent. Online sending isn’t available yet, so please copy it for now.', text);
    });
  }
})();
