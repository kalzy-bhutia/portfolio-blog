/* Shared film kit for the kalzang.com videos.
   Every film is one paused GSAP timeline; renderAt(t) seeks it, so each
   frame is a pure function of time (what the render tools need).
   Clay artwork below is copied from index.html so films match the site. */
(function () {
  const gsap = window.gsap;
  gsap.defaults({ lazy: false, overwrite: false });
  gsap.config({ force3D: false });

  const EASE = { out: 'power3.out', spring: 'back.out(1.4)', pop: 'back.out(2.2)' };

  const DEFS = `<svg class="clay-defs" aria-hidden="true"><defs>
    <radialGradient id="g-lav" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#EDEBFB"/><stop offset=".6" stop-color="#C9C4EC"/><stop offset="1" stop-color="#A49DD3"/></radialGradient>
    <radialGradient id="g-sage" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#E2F0E8"/><stop offset=".6" stop-color="#B5CFC0"/><stop offset="1" stop-color="#8FB09D"/></radialGradient>
    <radialGradient id="g-blush" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#FCE7EA"/><stop offset=".6" stop-color="#F1C9CF"/><stop offset="1" stop-color="#D9A3AC"/></radialGradient>
    <radialGradient id="g-butter" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#FFF3C8"/><stop offset=".6" stop-color="#F4D97A"/><stop offset="1" stop-color="#D8B851"/></radialGradient>
    <radialGradient id="g-accent" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#F27A62"/><stop offset=".6" stop-color="#D2381F"/><stop offset="1" stop-color="#A42814"/></radialGradient>
    <radialGradient id="g-paper" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F6F2EA"/><stop offset="1" stop-color="#DED6C8"/></radialGradient>
    <radialGradient id="g-ink" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#6A6A78"/><stop offset=".6" stop-color="#3A3A44"/><stop offset="1" stop-color="#202027"/></radialGradient>
    <filter id="clay-drop" x="-30%" y="-30%" width="170%" height="185%" color-interpolation-filters="sRGB"><feDropShadow dx="2.5" dy="6" stdDeviation="5" flood-color="#2A2440" flood-opacity=".26"/></filter>
    <filter id="clay-drop-s" x="-30%" y="-30%" width="170%" height="185%" color-interpolation-filters="sRGB"><feDropShadow dx="1.2" dy="3" stdDeviation="2.5" flood-color="#2A2440" flood-opacity=".26"/></filter>
  </defs></svg>`;

  /* ---------- tiny DOM helpers ---------- */
  function el(parent, html, css) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    const node = t.content.firstElementChild;
    if (css) Object.assign(node.style, css);
    parent.appendChild(node);
    return node;
  }
  const px = (o) => { const r = {}; for (const k in o) r[k] = typeof o[k] === 'number' ? o[k] + 'px' : o[k]; return r; };
  /* absolutely placed box: at(parent, {left, top, width...}, html, className) */
  function at(parent, pos, html = '', cls = '') {
    return el(parent, `<div class="abs ${cls}">${html}</div>`, px(pos));
  }
  function svg(parent, pos, viewBox, inner) {
    return el(parent, `<div class="abs"><svg viewBox="${viewBox}" width="100%" height="100%">${inner}</svg></div>`, px(pos));
  }

  /* ---------- ink: hand-drawn strokes that draw themselves ---------- */
  function hideInk(paths) { gsap.set(paths, { strokeDashoffset: 1, opacity: 0 }); }
  function drawInk(tl, paths, pos, o = {}) {
    tl.set(paths, { opacity: 1 }, pos);
    tl.to(paths, { strokeDashoffset: 0, duration: o.duration || 0.5, stagger: o.stagger || 0, ease: o.ease || 'power2.out' }, pos);
  }

  /* ---------- film + scenes ---------- */
  function film({ width, height, duration, fps = 30 }, build) {
    const q = new URLSearchParams(location.search);
    const stage = document.getElementById('stage');
    stage.style.width = width + 'px';
    stage.style.height = height + 'px';
    el(stage, DEFS);
    const tl = gsap.timeline({ paused: true });
    build(tl, stage);
    tl.set({}, {}, duration);
    const fonts = ['800 60px "Bricolage Grotesque"', '500 30px "Inter"', '600 30px "Inter"', '500 30px "JetBrains Mono"', '600 30px "Caveat"'];
    window.FILM = {
      width, height, duration, fps: +q.get('fps') || fps,
      ready: Promise.all(fonts.map((f) => document.fonts.load(f))).then(() => document.fonts.ready),
    };
    window.renderAt = (t) => { tl.time(Math.min(Math.max(t, 0.0001), duration)); };
    window.renderAt(0);
  }

  /* A scene fills the frame between start and end, with a slow push-in
     so no frame is ever frozen. Returns the inner "camera" layer. */
  function scene(tl, stage, start, end, { first = false, last = false, push = 0.03 } = {}) {
    const s = el(stage, '<div class="scene"><div class="cam"></div></div>');
    const cam = s.firstElementChild;
    if (!first) { gsap.set(s, { autoAlpha: 0 }); tl.set(s, { autoAlpha: 1 }, start); }
    tl.fromTo(cam, { scale: 1 }, { scale: 1 + push, duration: end - start, ease: 'none' }, start);
    if (!last) tl.to(s, { autoAlpha: 0, y: -40, duration: 0.35, ease: 'power2.in' }, end - 0.35);
    return cam;
  }

  /* quiet reveal used for text: fade up */
  function rise(tl, nodes, pos, o = {}) {
    tl.from(nodes, { y: o.y ?? 36, opacity: 0, duration: o.duration || 0.6, stagger: o.stagger || 0, ease: EASE.out }, pos);
  }
  function pop(tl, nodes, pos, o = {}) {
    tl.from(nodes, { scale: o.from ?? 0.4, opacity: 0, duration: o.duration || 0.5, stagger: o.stagger || 0, ease: o.ease || EASE.spring }, pos);
  }

  /* ---------- "What I do" scenes, ported from js/scenes/what-i-do.js ---------- */
  const ART = {
    translate: `<g class="st-bubble"><path d="M40 30h62a16 16 0 0 1 16 16v30a16 16 0 0 1-16 16H70l-18 16 2-16h-14a16 16 0 0 1-16-16V46a16 16 0 0 1 16-16z" fill="url(#g-lav)" filter="url(#clay-drop)"/>
      <path d="M40 62c8-10 14 10 22 0s14 10 22 0 12 8 18 2" fill="none" stroke="#25252B" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/></g>
      <path class="st-arrow ink" pathLength="1" d="M124 64c10-4 20-4 30 0m-8-8 8 8-8 7"/>
      <g class="st-card"><rect x="150" y="22" width="78" height="104" rx="14" fill="url(#g-paper)" filter="url(#clay-drop)"/>
      <g class="st-lines" stroke="#25252B" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"><path d="M166 42h46"/><path d="M182 66h30"/><path d="M182 88h30"/><path d="M182 110h22"/></g>
      <g fill="none" stroke="#25252B" stroke-width="2.5"><rect x="164" y="59" width="12" height="12" rx="3"/><rect x="164" y="81" width="12" height="12" rx="3"/><rect x="164" y="103" width="12" height="12" rx="3"/></g>
      <g class="st-ticks"><path class="ink" style="stroke-width:3.5" pathLength="1" d="M165 64l4 4 8-9"/><path class="ink" style="stroke-width:3.5" pathLength="1" d="M165 86l4 4 8-9"/><path class="ink" style="stroke-width:3.5" pathLength="1" d="M165 108l4 4 8-9"/></g></g>`,
    align: `<path d="M108 136h24l-12-34z" fill="url(#g-ink)" filter="url(#clay-drop)"/>
      <g class="sa-beam"><rect x="30" y="94" width="180" height="10" rx="5" fill="url(#g-ink)"/>
      <g class="sa-left"><rect x="44" y="56" width="50" height="38" rx="11" fill="url(#g-lav)" filter="url(#clay-drop)"/></g>
      <g class="sa-right"><rect x="146" y="56" width="50" height="38" rx="11" fill="url(#g-blush)" filter="url(#clay-drop)"/></g>
      <g class="sa-plan"><rect x="98" y="66" width="44" height="28" rx="9" fill="url(#g-butter)" filter="url(#clay-drop)"/></g></g>
      <path class="sa-tick ink" pathLength="1" d="M110 38l8 8 16-17"/>`,
    ship: `<g class="ss-lines" stroke-opacity=".4"><path class="ink" style="stroke:#25252B;stroke-width:3.5" pathLength="1" d="M98 132v12"/><path class="ink" style="stroke:#25252B;stroke-width:3.5" pathLength="1" d="M120 130v16"/><path class="ink" style="stroke:#25252B;stroke-width:3.5" pathLength="1" d="M142 132v12"/></g>
      <g class="ss-box"><g class="ss-items">
      <rect class="ss-item" x="92" y="76" width="22" height="22" rx="5" fill="url(#g-butter)" filter="url(#clay-drop)"/>
      <rect class="ss-item" x="122" y="80" width="30" height="18" rx="7" fill="url(#g-lav)" filter="url(#clay-drop)"/>
      <circle class="ss-item" cx="140" cy="96" r="9" fill="url(#g-sage)" filter="url(#clay-drop)"/></g>
      <rect x="78" y="62" width="84" height="62" rx="16" fill="url(#g-paper)" filter="url(#clay-drop)"/>
      <g class="ss-lid"><rect x="72" y="50" width="96" height="22" rx="11" fill="url(#g-paper)" filter="url(#clay-drop)"/></g>
      <rect class="ss-tape" x="114" y="50" width="12" height="74" rx="3" fill="#D2381F" opacity=".88"/>
      <g class="ss-stamp"><circle cx="120" cy="96" r="17" fill="#FCFBF8" stroke="#D2381F" stroke-width="3"/><text x="120" y="102" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="16" fill="#D2381F">v1</text></g></g>`,
  };

  /* Each player adds its moves to tl starting at `p` and takes about 2.4 s. */
  const PLAY = {
    translate(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk([...q('.st-arrow'), ...q('.st-ticks path')]);
      gsap.set(q('.st-bubble'), { x: 55, scale: 1.2, transformOrigin: '50% 50%' });
      tl.to(q('.st-bubble'), { keyframes: { rotation: [0, -6, 5, -3, 0] }, duration: 0.7, ease: 'none' }, p)
        .to(q('.st-bubble'), { x: 0, scale: 1, duration: 0.6, ease: EASE.out }, p + 0.7)
        .from(q('.st-card'), { x: -70, scale: 0.4, opacity: 0, transformOrigin: '20% 50%', duration: 0.75, ease: EASE.spring }, p + 0.9);
      drawInk(tl, q('.st-arrow'), p + 1.2, { duration: 0.4 });
      tl.from(q('.st-lines path'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.4, stagger: 0.08, ease: EASE.out }, p + 1.3);
      drawInk(tl, q('.st-ticks path'), p + 1.65, { duration: 0.25, stagger: 0.16 });
    },
    align(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk(q('.sa-tick'));
      gsap.set(q('.sa-beam'), { rotation: -14, svgOrigin: '120 99' });
      gsap.set(q('.sa-left'), { scale: 1.32, transformOrigin: '50% 100%' });
      gsap.set(q('.sa-right'), { scale: 0.7, transformOrigin: '50% 100%' });
      tl.to(q('.sa-beam'), { rotation: -10, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, p)
        .from(q('.sa-plan'), { y: -90, opacity: 0, duration: 0.5, ease: 'power2.in' }, p + 0.4)
        .to(q('.sa-left, .sa-right'), { scale: 1, duration: 0.7, ease: EASE.spring }, p + 0.95)
        .to(q('.sa-beam'), { rotation: 0, duration: 1.1, ease: 'elastic.out(1, 0.55)' }, p + 0.95);
      drawInk(tl, q('.sa-tick'), p + 1.8, { duration: 0.4 });
    },
    ship(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk(q('.ss-lines path'));
      gsap.set(q('.ss-box'), { y: 14 });
      gsap.set(q('.ss-lid'), { rotation: -38, svgOrigin: '74 61' });
      gsap.set(q('.ss-tape'), { scaleY: 0, svgOrigin: '120 50' });
      gsap.set(q('.ss-stamp'), { scale: 0, rotation: -40, svgOrigin: '120 96' });
      tl.from(q('.ss-item'), { y: -70, opacity: 0, duration: 0.45, ease: 'power2.in', stagger: 0.14 }, p + 0.1)
        .to(q('.ss-lid'), { rotation: 0, duration: 0.45, ease: EASE.spring }, p + 0.9)
        .to(q('.ss-tape'), { scaleY: 1, duration: 0.3, ease: EASE.out }, p + 1.3)
        .to(q('.ss-stamp'), { scale: 1, rotation: 0, duration: 0.45, ease: EASE.pop }, p + 1.6)
        .to(q('.ss-box'), { y: 0, duration: 0.5, ease: 'power2.out' }, p + 2.05);
      drawInk(tl, q('.ss-lines path'), p + 2.1, { duration: 0.35, stagger: 0.06 });
    },
  };

  /* ---------- shared closing card ----------
     Copy is the site's own contact heading and footer line. `k` scales
     the layout: the card is designed on a 1080-wide column. */
  function endCard(tl, cam, p, { W, H, scale = 1 }) {
    const cx = W / 2;
    const col = at(cam, { left: cx - 480, top: H * 0.5 - 520, width: 960, height: 1040 });
    gsap.set(col, { scale });
    const desk = at(col, { left: 300, top: 0, width: 360, height: 260 });
    const b = [
      at(desk, { left: 0, top: 132, width: 164, height: 128 }, '', 'block g-lav'),
      at(desk, { left: 196, top: 132, width: 164, height: 128 }, '', 'block g-blush'),
      at(desk, { left: 54, top: 44, width: 252, height: 80 }, '', 'block g-sage'),
      at(desk, { left: 142, top: 132, width: 76, height: 128 }, '', 'block g-accent'),
    ];
    const eb = at(col, { left: 0, top: 340, width: 960 }, '<span class="eyebrow" style="font-size:30px">Say hello</span>');
    eb.style.textAlign = 'center';
    const h = at(col, { left: 0, top: 410, width: 960 }, "Let's talk about your next build.", 'display');
    Object.assign(h.style, { fontSize: '104px', textAlign: 'center', textWrap: 'balance' });
    const cta = at(col, { left: 0, top: 690, width: 960 }, '<span class="btn" style="font-size:52px">kalzang.com</span>');
    cta.style.textAlign = 'center';
    const foot = at(col, { left: 0, top: 880, width: 960 },
      `<svg class="peaks" viewBox="0 0 220 40" width="220" height="40" style="margin:0 auto 18px"><path d="M2 38 52 8l22 16 30-22 42 30 20-12 52 18"/></svg>
       <div class="soft" style="font-family:var(--f-mono);font-size:26px;line-height:1.5">Kalzang · Senior Product Manager, Microsoft<br>Bengaluru · From Gangtok, Sikkim</div>`);
    foot.style.textAlign = 'center';
    // sparkle burst behind the button
    const burst = at(col, { left: 480, top: 735, width: 0, height: 0 });
    const cols = ['g-lav', 'g-sage', 'g-butter', 'g-blush', 'g-accent'];
    const dots = [];
    for (let i = 0; i < 14; i++) dots.push(at(burst, { left: -11, top: -11, width: 22, height: 22 }, '', 'block ' + cols[i % 5]));
    dots.forEach((d) => { d.style.borderRadius = '8px'; });

    tl.from(b[0], { y: -420, opacity: 0, rotation: -30, duration: 0.55, ease: 'bounce.out' }, p + 0.05)
      .from(b[1], { y: -420, opacity: 0, rotation: 24, duration: 0.55, ease: 'bounce.out' }, p + 0.2)
      .from(b[3], { y: -420, opacity: 0, duration: 0.55, ease: 'bounce.out' }, p + 0.38)
      .from(b[2], { y: -420, opacity: 0, rotation: 12, duration: 0.6, ease: 'bounce.out' }, p + 0.55);
    rise(tl, [eb, h], p + 0.5, { stagger: 0.1 });
    pop(tl, cta.firstElementChild, p + 1.25, { ease: EASE.pop });
    dots.forEach((d, i) => {
      const a = (i / dots.length) * Math.PI * 2 + 0.3;
      const r = 300 + (i % 3) * 70;
      tl.fromTo(d, { x: 0, y: 0, scale: 0.2, opacity: 0, rotation: 0 },
        { x: Math.cos(a) * r * 1.35, y: Math.sin(a) * r * 0.62, scale: 1, opacity: 1, rotation: 90 + i * 40, duration: 0.7, ease: 'power3.out' }, p + 1.3)
        .to(d, { opacity: 0, y: '+=50', duration: 0.5, ease: 'power1.in' }, p + 2.0);
    });
    rise(tl, foot, p + 1.6, { y: 20 });
    return { cta: p + 1.25 };
  }

  window.Clay = { gsap, EASE, el, at, svg, hideInk, drawInk, film, scene, rise, pop, ART, PLAY, endCard };
})();
