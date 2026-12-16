/* The Translation Station: the same project told two ways.
   Copy comes word for word from about.html and js/about/translation-station.js. */
(function () {
  const { gsap, EASE, el, at, film, scene, rise, pop, endCard } = Clay;
  const W = 1080, H = 1920;
  const HOLD = 5.6;

  const PROJECTS = [
    {
      title: '🚀 Project Smooth Checkout',
      tech: 'Orchestrated a refactor of legacy payment-gateway microservices to handle concurrent async webhooks, cutting 504 gateway timeouts by 42%.',
      human: 'Fixed the behind-the-scenes checkout plumbing so customers can buy their goodies seamlessly — no more frozen or crashing pages.',
    },
    {
      title: '🤖 The "Add AI" Initiative',
      tech: 'Scoped a single ML capability with a measurable success metric, ran discovery, wrote the spec, and negotiated achievable scope cuts.',
      human: 'Turned a vague "can we add AI?" into one genuinely useful feature people actually wanted — shipped on the original deadline.',
    },
  ];
  const T0 = 0.5;                       // first card settles
  const tEnd = T0 + HOLD * 4 + 0.6;     // four holds: tech, human, tech, human

  film({ width: W, height: H, duration: tEnd + 3.9 }, (tl, stage) => {
    station(tl, scene(tl, stage, 0, tEnd, { first: true, push: 0.025 }));
    endCard(tl, scene(tl, stage, tEnd, tEnd + 3.9, { last: true, push: 0.02 }), tEnd + 0.1, { W, H });
  });

  function station(tl, cam0) {
    const cam = at(cam0, { left: 0, top: 110, width: W, height: H });   // sit inside the phone-safe area
    at(cam, { left: 90, top: 150 }, '<span class="eyebrow" style="font-size:30px">The bridge, live</span>');
    const h = at(cam, { left: 90, top: 214, width: 900 }, 'The Translation Station', 'display');
    h.style.fontSize = '112px';
    const sub = at(cam, { left: 90, top: 470, width: 900 }, 'The same project, told two ways.', 'soft');
    Object.assign(sub.style, { fontSize: '44px', fontWeight: 500 });

    // toggle: a pill with a sliding thumb, as on the About page
    const tg = at(cam, { left: 90, top: 590, width: 660, height: 104 });
    Object.assign(tg.style, { borderRadius: '999px', background: 'var(--c-canvas)', boxShadow: 'inset 4px 6px 14px rgba(42,36,64,.12), inset -2px -2px 0 rgba(255,255,255,.9)' });
    const thumbH = at(tg, { left: 10, top: 10, width: 300, height: 84 });
    Object.assign(thumbH.style, { borderRadius: '999px', background: 'var(--c-paper)', boxShadow: '4px 8px 20px -8px rgba(42,36,64,.3)' });
    const thumbT = at(tg, { left: 10, top: 10, width: 300, height: 84 });
    Object.assign(thumbT.style, { borderRadius: '999px', background: 'var(--c-ink)' });
    const lab = (x, w, text) => { const n = at(tg, { left: x, top: 10, width: w, height: 84 }, text); Object.assign(n.style, { display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: '36px', whiteSpace: 'nowrap' }); return n; };
    const lH = lab(10, 300, 'Human speak'), lT = lab(320, 330, 'Engineer speak');
    const ring = at(tg, { left: 0, top: 0, width: 90, height: 90 });
    Object.assign(ring.style, { borderRadius: '50%', border: '6px solid var(--c-accent)', marginLeft: '-45px', marginTop: '7px' });
    gsap.set(ring, { opacity: 0, scale: 0.3 });

    const setMode = (tech, t, instant) => {
      const d = instant ? 0.001 : 0.4;
      tl.to([thumbH, thumbT], { x: tech ? 310 : 0, width: tech ? 330 : 300, duration: d, ease: 'power3.out' }, t)
        .to(thumbT, { opacity: tech ? 1 : 0, duration: d * 0.6 }, t)
        .to(lH, { color: tech ? '#585862' : '#25252B', duration: d * 0.6 }, t)
        .to(lT, { color: tech ? '#F4D97A' : '#585862', duration: d * 0.6 }, t);
      if (!instant) {
        // an ink ring taps the side being switched to, the pill gives a little
        tl.fromTo(ring, { x: tech ? 485 : 160, scale: 0.3, opacity: 0.9 }, { scale: 1.5, opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, t - 0.05)
          .to(tg, { scale: 0.97, duration: 0.09, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t - 0.02);
      }
    };
    gsap.set(thumbT, { opacity: 1 });
    gsap.set([thumbH, thumbT], { x: 310, width: 330 });
    gsap.set(lH, { color: '#585862' });
    gsap.set(lT, { color: '#F4D97A' });

    // one card per (project, mode); they swap with a quick squash
    const cards = [];
    PROJECTS.forEach((pr) => ['tech', 'human'].forEach((mode) => {
      const tech = mode === 'tech';
      const c = at(cam, { left: 90, top: 760, width: 900, height: 760 }, '', 'card');
      if (tech) c.style.background = 'var(--c-ink)';
      const t = at(c, { left: 56, top: 56, width: 790 }, pr.title, 'display');
      Object.assign(t.style, { fontSize: '58px', lineHeight: 1.08, letterSpacing: '-.02em', color: tech ? 'var(--c-butter)' : 'var(--c-ink)' });
      const p = at(c, { left: 56, top: 222, width: 790 }, pr[mode]);
      Object.assign(p.style, tech
        ? { fontFamily: 'var(--f-mono)', fontSize: '39px', lineHeight: 1.55, color: '#CFCCD8' }
        : { fontSize: '50px', lineHeight: 1.42, fontWeight: 500, letterSpacing: '-.01em', color: 'var(--c-ink)', textWrap: 'pretty' });
      const badge = at(c, { left: 56, top: 652 }, `<span class="tag" style="font-size:26px;${tech ? 'background:transparent;box-shadow:inset 0 0 0 2px #585862;color:#CFCCD8' : ''}">${tech ? 'Engineer speak' : 'Human speak'}</span>`);
      cards.push({ c, tech, inner: [t, p, badge] });
    }));

    cards.forEach((k, i) => {
      const s = T0 + i * HOLD;
      if (i === 0) {
        // on screen from the first frame (it is the thumbnail); it just settles
        tl.from(k.c, { y: 26, rotation: -1.2, duration: 0.7, ease: EASE.spring }, 0);
      } else {
        gsap.set(k.c, { autoAlpha: 0 });
        setMode(k.tech, s);
        const prev = cards[i - 1];
        const newProject = i === 2;
        tl.to(prev.c, newProject ? { x: -1100, rotation: -6, duration: 0.45, ease: 'power2.in' } : { scaleY: 0.9, opacity: 0, duration: 0.18, ease: 'power2.in' }, s)
          .set(prev.c, { autoAlpha: 0 }, s + (newProject ? 0.45 : 0.18))
          .set(k.c, { autoAlpha: 1 }, s + 0.18)
          .fromTo(k.c, newProject ? { x: 1100, rotation: 6 } : { scaleY: 0.9, opacity: 0 }, newProject ? { x: 0, rotation: 0, duration: 0.6, ease: EASE.spring, immediateRender: false } : { scaleY: 1, opacity: 1, duration: 0.4, ease: EASE.spring, immediateRender: false }, s + 0.18);
      }
      if (i > 0) tl.from(k.inner, { opacity: 0, y: 18, duration: 0.45, stagger: 0.07, ease: EASE.out }, s + 0.3);
    });
  }
})();
