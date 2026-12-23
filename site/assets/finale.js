// Closing call to action and footer. Loaded by site.js after GSAP and
// ScrollTrigger. Everything animates *from* a hidden state set here, so the
// section is complete without this file.
(() => {
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s, r = document) => r && r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const seen = el => el.getBoundingClientRect().top < innerHeight * .8; // already on screen: don't hide it again

  // Squash on impact, stretch on the rebound, then settle.
  const squash = (el, amount = 1) => gsap.timeline({ defaults: { transformOrigin: '50% 100%', overwrite: 'auto' } })
    .to(el, { scaleX: 1 + .24 * amount, scaleY: 1 - .3 * amount, duration: .1, ease: 'power2.out' })
    .to(el, { scaleX: 1 - .1 * amount, scaleY: 1 + .14 * amount, duration: .16, ease: 'power2.out' })
    .to(el, { scaleX: 1, scaleY: 1, duration: .8, ease: 'elastic.out(1.1,.35)' });

  const cta = $('.cta');
  if (cta) {
    const frame = $('.frame', cta), canvas = $('.canvas', cta), core = $('.core', cta), lines = $('.canvas > svg', cta);
    const steps = $$('.step', cta), tags = $$('.who', cta).filter(t => t.offsetParent);
    const left = steps.slice(0, 3), right = steps.slice(3);

    if (!seen(cta)) gsap.timeline({ scrollTrigger: { trigger: cta, start: 'top 68%', once: true } })
      .fromTo($('h2', cta), { clipPath: 'inset(0% 0% 100% 0%)', y: 70 }, { clipPath: 'inset(0% 0% -12% 0%)', y: 0, duration: 1.1, ease: 'power4.out', clearProps: 'all' })
      .from($('.head p', cta), { autoAlpha: 0, y: 24, duration: .7, ease: 'power3.out', clearProps: 'all' }, .3)
      .from($('.actions', cta), { autoAlpha: 0, scale: .7, duration: .8, ease: 'back.out(2.4)', clearProps: 'all' }, .45);

    /* requests travel in, the core swallows them, a result pops out */
    const dot = cls => { const d = document.createElement('i'); d.className = 'packet ' + cls; canvas.append(d); return d; };
    const inn = dot(''), out = dot('out');
    const mid = el => { const c = canvas.getBoundingClientRect(), b = el.getBoundingClientRect(); return { x: b.left + b.width / 2 - c.left, y: b.top + b.height / 2 - c.top }; };
    // Same curves as the SVG lines in visuals.js (1000 x 440 box); the dot slips out from behind a node.
    const ride = (dot, lane, away, ease) => {
      const p = { t: 0 }, y0 = [90, 220, 350][lane];
      const put = () => {
        const t = p.t, u = 1 - t, side = away ? 1 - t : t; // side: 0 at the node, 1 at the core
        const near = 3 * u * u * t * .485 + 3 * u * t * t * .515 + t * t * t, bend = side * side * (3 - 2 * side);
        const x = away ? 500 + 330 * near : 170 + 330 * near, y = y0 + (220 - y0) * bend;
        gsap.set(dot, { x: x / 1000 * canvas.clientWidth, y: y / 440 * canvas.clientHeight });
      };
      put();
      return gsap.timeline().to(p, { t: 1, duration: .85, ease, onUpdate: put }).fromTo(dot, { scaleX: 1, scaleY: 1 }, { scaleX: 1.7, scaleY: .65, duration: .42, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0);
    };
    let loop, i = 0, visible = false;
    const cycle = () => {
      if (!visible) { loop = null; return; }
      const a = left[i % 3], b = right[i % 3], k = i % 3; i++;
      loop = gsap.timeline({ onComplete: () => { loop = null; gsap.delayedCall(.5, () => loop || cycle()); } })
        .add(squash(a, .35))
        .set(inn, { opacity: 1 }, .1)
        .add(ride(inn, k, false, 'power2.in'), .1)
        .set(inn, { opacity: 0 }, .95)
        .add(squash(core, .7), .88)
        .set(out, { opacity: 1 }, 1.15)
        .add(ride(out, k, true, 'power2.out'), 1.15)
        .set(out, { opacity: 0 }, 2)
        .add(squash(b, .5), 1.75);
    };
    const watch = () => ScrollTrigger.create({ trigger: canvas, start: 'top 85%', end: 'bottom top', onToggle: s => { visible = s.isActive; loop ? loop.paused(!visible) : visible && cycle(); } });

    if (seen(frame)) watch();
    else {
      gsap.set(tags, { animationPlayState: 'paused' });
      const drop = Math.min(300, canvas.offsetHeight * .7);
      gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 78%', once: true }, onComplete: watch })
        /* mask opens from a pill in the centre to the full panel */
        .fromTo(frame, { clipPath: 'inset(38% 40% 38% 40% round 120px)', y: 90 }, { clipPath: 'inset(0% 0% 0% 0% round 30px)', y: 0, duration: 1.25, ease: 'expo.inOut', clearProps: 'clipPath,transform' })
        .from($('.bench-top', cta).children, { y: -26, autoAlpha: 0, stagger: .08, duration: .6, ease: 'back.out(2)', clearProps: 'all' }, .85)
        /* core falls in stretched, lands flat, springs back */
        .fromTo(core, { y: -drop, scaleX: .72, scaleY: 1.32, autoAlpha: 0, transformOrigin: '50% 100%' }, { y: 0, autoAlpha: 1, duration: .5, ease: 'power3.in' }, .8)
        .to(core, { scaleX: 1.34, scaleY: .62, duration: .11, ease: 'power2.out' })
        .to(core, { scaleX: .88, scaleY: 1.16, y: -22, duration: .2, ease: 'power2.out' })
        .to(core, { scaleX: 1, scaleY: 1, y: 0, duration: 1, ease: 'elastic.out(1.1,.38)', clearProps: 'transform,opacity,visibility' })
        /* impact sends the connections and nodes outwards */
        .fromTo(lines, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, ease: 'power3.out', clearProps: 'clipPath' }, 1.32)
        .from(steps, { x: n => (mid(core).x - mid(steps[n]).x) * .55, scale: 0, autoAlpha: 0, duration: .85, ease: 'back.out(1.9)', stagger: { each: .07, from: 'start' }, clearProps: 'all' }, 1.36)
        .from(tags, { scaleX: 0, scaleY: .3, rotation: n => [-14, 12, 10][n] || 0, autoAlpha: 0, duration: 1, ease: 'elastic.out(1,.5)', stagger: .13, clearProps: 'all' }, 1.75);
    }
  }

  /* ---- footer ---- */
  const foot = $('.foot'), mark = $('.foot-mark', foot), letters = $$('.lt', mark);
  if (!seen(foot)) {
    gsap.fromTo(foot, { clipPath: 'inset(0% 9% 0% 9% round 90px)' }, { clipPath: 'inset(0% 0% 0% 0% round 36px)', ease: 'none', scrollTrigger: { trigger: foot, start: 'top bottom', end: 'clamp(top 55%)', scrub: .6 } });
    gsap.timeline({ scrollTrigger: { trigger: $('.foot-top', foot), start: 'clamp(top 88%)', once: true } })
      .fromTo([$('.foot-brand', foot), ...$('.foot-cols', foot).children], { clipPath: 'inset(0% -5% 100% -5%)', y: 60 }, { clipPath: 'inset(0% -5% -10% -5%)', y: 0, duration: 1, ease: 'power4.out', stagger: .09, clearProps: 'all' });
  }
  if (!seen(mark)) {
    gsap.set(letters, { y: -56, scaleY: 1.5, scaleX: .7, transformOrigin: '50% 100%' });
    ScrollTrigger.create({ trigger: mark, start: 'clamp(top 92%)', once: true, onEnter: () => letters.forEach((l, n) => gsap.timeline({ delay: n * .075 })
      .to(l, { y: 0, duration: .42, ease: 'power3.in' })
      .to(l, { scaleX: 1.22, scaleY: .5, duration: .1, ease: 'power2.out' })
      .to(l, { scaleX: .92, scaleY: 1.12, duration: .17, ease: 'power2.out' })
      .to(l, { scaleX: 1, scaleY: 1, duration: 1, ease: 'elastic.out(1.1,.36)' })) });
  }
  /* press or hover a letter and it squishes */
  letters.forEach(l => ['pointerenter', 'click'].forEach(ev => l.addEventListener(ev, () => {
    if (!gsap.isTweening(l)) squash(l, 1.3);
  })));

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  // Sections above can change height (accordions, FAQ), so keep positions current.
  let t, h = document.body.offsetHeight;
  new ResizeObserver(() => { if (Math.abs(document.body.offsetHeight - h) < 2) return; h = document.body.offsetHeight; clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 250); }).observe(document.body);
})();
