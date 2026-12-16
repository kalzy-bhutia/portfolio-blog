/* "Hello" — the 16:9 site trailer. Hero (chaos -> bridge), What I do,
   Toolkit, closing card. All copy is taken word for word from index.html. */
const { gsap, EASE, el, at, hideInk, drawInk, film, scene, rise, pop, ART, PLAY, endCard } = Clay;
const W = 1920, H = 1080;

film({ width: W, height: H, duration: 31 }, (tl, stage) => {
  hero(tl, scene(tl, stage, 0, 8.3, { first: true }));
  jobs(tl, scene(tl, stage, 8.3, 19.7));
  toolkit(tl, scene(tl, stage, 19.7, 25.3));
  endCard(tl, scene(tl, stage, 25.3, 31, { last: true, push: 0.02 }), 25.4, { W, H, scale: 0.94 });
});

/* ---------- 1. Hero: scattered pieces become a bridge ---------- */
function hero(tl, cam) {
  const copy = at(cam, { left: 130, top: 0, width: 880, height: H });
  at(copy, { left: 0, top: 150 }, '<span class="pill" style="font-size:26px"><span class="dot"></span>Senior Product Manager · Microsoft</span>');
  const h1 = at(copy, { left: 0, top: 228, width: 900 },
    `<div>Hi, I'm</div><div><span style="position:relative;display:inline-block">Kalzang<svg style="position:absolute;left:-2%;width:104%;bottom:-.02em;height:.2em" viewBox="0 0 200 20" preserveAspectRatio="none"><path class="ink u" style="stroke-width:5" pathLength="1" d="M3 12C46 5 112 3 150 8c18 2.4 34 4.6 46 2"/></svg></span><svg style="display:inline-block;width:.36em;height:.36em;margin-left:.06em;vertical-align:top" viewBox="0 0 40 40"><path class="ink sp" style="stroke-width:4" pathLength="1" d="M20 3v12"/><path class="ink sp" style="stroke-width:4" pathLength="1" d="M20 25v12"/><path class="ink sp" style="stroke-width:4" pathLength="1" d="M3 20h12"/><path class="ink sp" style="stroke-width:4" pathLength="1" d="M25 20h12"/></svg></div>`, 'display');
  h1.style.fontSize = '190px';
  const tag = at(copy, { left: 0, top: 640, width: 800 }, 'I build the bridge between the people who write the code and the people who need it to work.');
  Object.assign(tag.style, { fontSize: '42px', fontWeight: 500, lineHeight: 1.35, letterSpacing: '-.01em' });
  const pills = at(copy, { left: 0, top: 850, width: 880 },
    `<span class="mpill">Based in Bengaluru</span><span class="mpill" style="--dot:var(--c-sage)">From Gangtok, Sikkim</span><span class="mpill" style="--dot:var(--c-butter)">Learning: AI product management</span>`);
  Object.assign(pills.style, { display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '23px' });

  const st = at(cam, { left: 1030, top: 196, width: 800, height: 688 });
  at(st, { left: 0, right: 0, bottom: '2%', height: '10%' }).style.background = 'radial-gradient(closest-side, rgba(42,36,64,.16), transparent)';
  const thread = el(st, `<svg class="abs" style="inset:0;width:100%;height:100%" viewBox="0 0 500 430" preserveAspectRatio="none"><path class="ink" style="stroke:#25252B;stroke-opacity:.45;stroke-width:2.5" pathLength="1" d="M120 210c60-80 150 40 90 90s-120-60-30-110 170 10 120 90-150 40-90-50 190-60 200 30"/></svg>`);
  const block = (g, vb = '0 0 120 100', h = 96, r = 22) => [vb, `<rect x="2" y="2" width="116" height="${h}" rx="${r}" fill="url(#g-${g})" filter="url(#clay-drop)"/><rect x="14" y="${h > 80 ? 10 : 9}" width="${h > 80 ? 54 : 50}" height="${h > 80 ? 10 : 9}" rx="5" fill="#fff" opacity=".42"/>`];
  const DEF = {
    l1: [4, 69.8, 24, ...block('lav')], l2: [4, 45.6, 24, ...block('sage')],
    r1: [72, 69.8, 24, ...block('blush')], r2: [72, 45.6, 24, ...block('lav')],
    dl: [28.4, 45.6, 18, ...block('butter', '0 0 120 80', 76, 20)], dr: [53.6, 45.6, 18, ...block('sage', '0 0 120 80', 76, 20)],
    key: [46, 44.6, 8, '0 0 60 100', '<rect x="2" y="2" width="56" height="96" rx="16" fill="url(#g-accent)" filter="url(#clay-drop)"/><rect x="10" y="9" width="22" height="9" rx="4.5" fill="#fff" opacity=".35"/>'],
    v1: [40.4, 26.6, 19.2, '0 0 120 100', '<rect x="6" y="28" width="108" height="70" rx="18" fill="url(#g-paper)" filter="url(#clay-drop)"/><rect x="2" y="12" width="116" height="28" rx="14" fill="url(#g-paper)" filter="url(#clay-drop)"/><rect x="53" y="12" width="14" height="86" rx="4" fill="#D2381F" opacity=".88"/><rect x="28" y="54" width="64" height="30" rx="9" fill="#FCFBF8" stroke="#25252B" stroke-width="2.5"/><text x="60" y="77" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="24" fill="#25252B">v1</text>'],
    note: [8, 26.4, 16, '0 0 100 100', '<path d="M8 4h70l18 18v66a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8z" fill="url(#g-butter)" filter="url(#clay-drop)"/><path d="M78 4v12a6 6 0 0 0 6 6h12z" fill="#D8B851"/><g stroke="#25252B" stroke-opacity=".42" stroke-width="5" stroke-linecap="round"><path d="M18 36h50M18 54h60M18 72h36"/></g>'],
    bubble: [74, 25.4, 20, '0 0 120 100', '<path d="M24 4h72a20 20 0 0 1 20 20v34a20 20 0 0 1-20 20H48L26 96l2-18h-4A20 20 0 0 1 4 58V24A20 20 0 0 1 24 4z" fill="url(#g-paper)" filter="url(#clay-drop)"/><g fill="#25252B" opacity=".55"><circle cx="38" cy="41" r="7"/><circle cx="60" cy="41" r="7"/><circle cx="82" cy="41" r="7"/></g>'],
    bug: [60, 76, 11, '0 0 80 70', '<g stroke="#25252B" stroke-width="4" stroke-linecap="round" fill="none"><path d="M18 30 6 24M16 44 4 46M20 56 10 64M62 30l12-6M64 44l12 2M60 56l10 8M32 14 26 4M48 14l6-10"/></g><ellipse cx="40" cy="40" rx="24" ry="26" fill="url(#g-ink)" filter="url(#clay-drop)"/><circle cx="32" cy="30" r="4" fill="#fff"/><circle cx="48" cy="30" r="4" fill="#fff"/>'],
  };
  const objs = {};
  for (const k in DEF) {
    const [x, y, w, vb, inner] = DEF[k];
    objs[k] = el(st, `<div class="abs" style="left:${x}%;top:${y}%;width:${w}%"><svg viewBox="${vb}" style="width:100%;height:auto">${inner}</svg></div>`);
  }
  const ticks = el(st, `<svg class="abs" style="inset:0;width:100%;height:100%" viewBox="0 0 500 430" preserveAspectRatio="none"><path class="ink" style="stroke-width:3.5" pathLength="1" d="M212 98l-14-16"/><path class="ink" style="stroke-width:3.5" pathLength="1" d="M250 88V64"/><path class="ink" style="stroke-width:3.5" pathLength="1" d="M288 98l14-16"/></svg>`);

  // where each piece starts (from js/scenes/hero-intro.js), in the 500px design space
  const CHAOS = {
    l1: [60, -210, 24], l2: [250, -40, -32], r1: [-230, -170, -18], r2: [-40, 30, 40],
    dl: [-100, -150, 50], dr: [80, 90, -60], key: [120, -170, 70], v1: [-150, 170, -24],
    note: [180, 190, 30], bubble: [-230, 150, -20], bug: [-120, -230, 0],
  };
  const u = 800 / 500;
  const under = h1.querySelectorAll('.u'), sparkle = h1.querySelectorAll('.sp');
  hideInk([...under, ...sparkle, ...ticks.querySelectorAll('path'), thread.querySelector('path')]);
  Object.entries(CHAOS).forEach(([k, [dx, dy, r]], i) => {
    gsap.set(objs[k], { x: dx * u, y: dy * u, rotation: r });
    // the mess fidgets before it gets sorted
    tl.to(objs[k], { rotation: r + (i % 2 ? 7 : -7), y: dy * u + (i % 2 ? -10 : 10), duration: 0.65, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.02 * i);
  });
  drawInk(tl, thread.querySelector('path'), 0.15, { duration: 1.0, ease: 'power1.inOut' });
  tl.to(thread, { opacity: 0, duration: 0.5 }, 1.5);
  rise(tl, tag, 0.7);

  ['l1', 'r1', 'l2', 'r2', 'dl', 'dr', 'note', 'bubble'].forEach((k, i) => {
    tl.to(objs[k], { x: 0, y: 0, rotation: k === 'note' ? -6 : 0, duration: 0.9, ease: EASE.spring }, 1.45 + i * 0.16);
  });
  tl.to(objs.bug, { x: 380 * u, y: 120 * u, rotation: 25, duration: 1.1, ease: 'power2.in' }, 1.9)
    .to(objs.bug, { opacity: 0, duration: 0.25 }, 2.8);
  tl.to(objs.key, { x: 0, y: -40 * u, rotation: 0, duration: 0.6, ease: EASE.out }, 2.95)
    .to(objs.key, { y: 0, duration: 0.28, ease: 'power2.in' }, 3.62)
    .to(objs.key, { scaleY: 0.86, scaleX: 1.08, transformOrigin: '50% 100%', duration: 0.09, yoyo: true, repeat: 1 }, 3.9);
  drawInk(tl, ticks.querySelectorAll('path'), 3.95, { duration: 0.3, stagger: 0.06 });
  tl.to(objs.v1, { x: 0, y: 0, rotation: 0, duration: 0.75, ease: EASE.spring }, 3.95);
  drawInk(tl, under, 4.8, { duration: 0.6 });
  drawInk(tl, sparkle, 5.35, { duration: 0.2, stagger: 0.07 });
  pop(tl, pills.children, 5.5, { stagger: 0.16, from: 0.6 });
  // resting state: the loose pieces keep a little life
  tl.to(objs.note, { rotation: -10, duration: 0.9, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 6.2)
    .to(objs.bubble, { y: -12, duration: 0.9, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 6.4);
}

/* ---------- 2. What I do: Translate / Align / Ship ---------- */
function jobs(tl, cam, s = 8.3) {
  const eb = at(cam, { left: 130, top: 84 }, '<span class="eyebrow" style="font-size:26px">What I do</span>');
  const h2 = at(cam, { left: 130, top: 134, width: 960 }, 'Three jobs in one title', 'display');
  Object.assign(h2.style, { fontSize: '84px', whiteSpace: 'nowrap' });
  const sub = at(cam, { left: 1090, top: 128, width: 700 }, "A product manager who sits between teams doesn't have one job — she has three, all at once.", 'soft');
  Object.assign(sub.style, { fontSize: '30px', lineHeight: 1.45 });
  rise(tl, [eb, h2, sub], s + 0.15, { stagger: 0.08 });

  const DATA = [
    ['translate', 'Translate', 'Turn a fuzzy ask from leadership or a client into a spec an engineer can actually build from — no guessing, no scope creep mid-sprint.'],
    ['align', 'Align', 'Turn a technical tradeoff into a decision a non-technical stakeholder can make confidently — without dumbing it down or sitting through a deck.'],
    ['ship', 'Ship', 'Run the unglamorous cadence — planning, standups, risk logs, retros — that turns "we should build that" into something that\'s actually live.'],
  ];
  DATA.forEach(([key, title, text], i) => {
    const card = at(cam, { left: 130 + i * 565, top: 310, width: 530, height: 690 }, '', 'card');
    const box = at(card, { left: 25, top: 25, width: 480, height: 300 }, `<svg viewBox="0 0 240 150" width="480" height="300">${ART[key]}</svg>`, 'inset');
    const h3 = at(card, { left: 42, top: 352 }, title, 'display');
    h3.style.fontSize = '62px';
    const p = at(card, { left: 42, top: 438, width: 450 }, text, 'soft');
    Object.assign(p.style, { fontSize: '26.5px', lineHeight: 1.45 });
    const t0 = s + 1.1 + i * 3.0;
    tl.from(card, { y: 80, opacity: 0, duration: 0.6, ease: EASE.spring }, s + 0.4 + i * 0.12);
    PLAY[key](tl, box, t0);
    tl.from(p, { opacity: 0, y: 14, duration: 0.5, ease: EASE.out }, t0 + 0.1)
      .to(card, { y: -18, duration: 0.4, ease: EASE.out }, t0)
      .to(card, { y: 0, duration: 0.5, ease: 'power2.inOut' }, t0 + 2.8);
  });
}

/* ---------- 3. Toolkit: twelve tools settle into four trays ---------- */
function toolkit(tl, cam, s = 19.7) {
  const eb = at(cam, { left: 130, top: 84 }, '<span class="eyebrow" style="font-size:26px">How I work</span>');
  const h2 = at(cam, { left: 130, top: 128, width: 900 }, 'The toolkit', 'display');
  h2.style.fontSize = '108px';
  const sub = at(cam, { left: 880, top: 150, width: 900 }, 'Less "skills list," more "what\'s actually open in my browser on a Tuesday."', 'soft');
  Object.assign(sub.style, { fontSize: '32px', lineHeight: 1.45 });
  rise(tl, [eb, h2, sub], s + 0.15, { stagger: 0.08 });

  const GROUPS = [
    ['Discover & clarify', [['lav', 'Spec writing'], ['sage', 'Figma (read-only superpowers)'], ['butter', 'Basic SQL']]],
    ['Plan & prioritize', [['blush', 'Roadmapping'], ['lav', 'Prioritization frameworks'], ['sage', 'Risk registers']]],
    ['Align & communicate', [['butter', 'Stakeholder management'], ['blush', 'Cross-functional comms'], ['lav', 'Notion']]],
    ['Execute & deliver', [['sage', 'Sprint facilitation'], ['butter', 'Jira / Linear'], ['blush', 'Retrospectives']]],
  ];
  // fixed scatter so the same time always gives the same frame
  const SC = [[-520, -300, -28], [460, -360, 22], [-300, 380, 34], [620, 240, -18], [-640, 120, 16], [240, -420, -36],
    [-180, -380, 40], [540, 360, 26], [-600, 300, -22], [380, -280, 30], [-420, -220, -14], [300, 400, -32]];
  let n = 0;
  GROUPS.forEach(([label, chips], i) => {
    const g = at(cam, { left: 130 + (i % 2) * 845, top: 375 + Math.floor(i / 2) * 285, width: 815, height: 255 }, '', 'card');
    const l = at(g, { left: 36, top: 30 }, label, 'soft');
    Object.assign(l.style, { fontFamily: 'var(--f-mono)', fontSize: '25px' });
    const row = at(g, { left: 36, top: 84, width: 760 });
    Object.assign(row.style, { display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '29px' });
    tl.from(g, { y: 60, opacity: 0, duration: 0.55, ease: EASE.out }, s + 0.4 + i * 0.08);
    chips.forEach(([c, text]) => {
      const chip = el(row, `<span class="chip g-${c}">${text}</span>`);
      const [dx, dy, r] = SC[n];
      tl.from(chip, { x: dx, y: dy, rotation: r, scale: 1.3, opacity: 0, duration: 0.7, ease: EASE.spring }, s + 0.95 + n * 0.12);
      n++;
    });
  });
}
