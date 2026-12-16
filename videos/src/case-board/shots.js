/* Case study 2: Explaining a technical tradeoff to a non-technical board */
(function () {
  const { gsap, EASE, hideInk, drawInk, ART, PLAY } = Clay;

  const ask = {
    label: 'The ask',
    text: "Engineering wanted time for tech debt; the board wanted visible feature progress. Neither side was speaking the other's language.",
    icon: '<rect x="4" y="24" width="24" height="24" rx="7" fill="url(#g-lav)" filter="url(#clay-drop-s)" transform="rotate(-10 16 36)"/><rect x="32" y="20" width="24" height="24" rx="7" fill="url(#g-blush)" filter="url(#clay-drop-s)" transform="rotate(12 44 32)"/>',
    art: `<g class="side l"><g class="tilt"><rect x="36" y="82" width="62" height="62" rx="16" fill="url(#g-lav)" filter="url(#clay-drop)"/></g>
        <g class="say"><path d="M46 14h44a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12H68l-11 10 1-10H46a12 12 0 0 1-12-12V26a12 12 0 0 1 12-12z" fill="url(#g-paper)" filter="url(#clay-drop)"/>
        <path class="ink talk" style="stroke:#25252B;stroke-opacity:.55;stroke-width:3.5" pathLength="1" d="M46 36c5-8 9 8 14 0s9 8 14 0 9 7 14 1"/></g></g>
      <g class="side r"><g class="tilt"><rect x="142" y="82" width="62" height="62" rx="16" fill="url(#g-blush)" filter="url(#clay-drop)"/></g>
        <g class="say"><path d="M150 14h44a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-12l1 10-11-10h-22a12 12 0 0 1-12-12V26a12 12 0 0 1 12-12z" fill="url(#g-paper)" filter="url(#clay-drop)"/>
        <path class="ink talk" style="stroke:#25252B;stroke-opacity:.55;stroke-width:3.5" pathLength="1" d="M150 42l7-12 7 12 7-12 7 12 7-12 7 12"/></g></g>
      <path class="ink clash" style="stroke-width:3.5" pathLength="1" d="M120 92V76"/><path class="ink clash" style="stroke-width:3.5" pathLength="1" d="M112 96l-8-10"/><path class="ink clash" style="stroke-width:3.5" pathLength="1" d="M128 96l8-10"/>`,
    play(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk([...q('.talk'), ...q('.clash')]);
      gsap.set(q('.l .tilt'), { rotation: -10, svgOrigin: '67 113' });
      gsap.set(q('.r .tilt'), { rotation: 12, svgOrigin: '173 113' });
      tl.from(q('.l'), { x: -130, opacity: 0, duration: 0.6, ease: EASE.spring }, p)
        .from(q('.r'), { x: 130, opacity: 0, duration: 0.6, ease: EASE.spring }, p + 0.12)
        .from(q('.say'), { scale: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.45, ease: EASE.pop, stagger: 0.25 }, p + 0.6);
      drawInk(tl, q('.l .talk'), p + 0.9, { duration: 0.6 });
      drawInk(tl, q('.r .talk'), p + 1.2, { duration: 0.6 });
      // they keep bumping into each other without getting anywhere
      [2.1, 3.5, 4.9].forEach((t, i) => {
        tl.to(q('.l'), { x: 14, duration: 0.22, ease: 'power2.in', yoyo: true, repeat: 1 }, p + t)
          .to(q('.r'), { x: -14, duration: 0.22, ease: 'power2.in', yoyo: true, repeat: 1 }, p + t);
        if (i === 0) drawInk(tl, q('.clash'), p + t + 0.2, { duration: 0.2, stagger: 0.04 });
        else tl.fromTo(q('.clash'), { opacity: 0.2 }, { opacity: 1, duration: 0.12, yoyo: true, repeat: 1, repeatDelay: 0.2, immediateRender: false }, p + t + 0.2);
        tl.to(q('.say'), { y: -5, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, p + t + 0.22);
      });
      tl.to(q('.clash'), { opacity: 0.2, duration: 0.3 }, p + 2.8);
    },
  };

  const did = {
    label: 'What I did',
    text: 'Translated the tradeoff into a risk timeline the board could act on, without engineering jargon.',
    icon: '<rect x="4" y="38" width="52" height="8" rx="4" fill="url(#g-ink)"/><rect x="8" y="24" width="14" height="14" rx="4" fill="url(#g-sage)" filter="url(#clay-drop-s)"/><rect x="24" y="16" width="14" height="22" rx="4" fill="url(#g-butter)" filter="url(#clay-drop-s)"/><rect x="40" y="8" width="14" height="30" rx="4" fill="url(#g-blush)" filter="url(#clay-drop-s)"/>',
    art: `<rect class="base" x="28" y="130" width="184" height="10" rx="5" fill="url(#g-ink)"/>
      <rect class="bar" x="44" y="96" width="40" height="34" rx="10" fill="url(#g-sage)" filter="url(#clay-drop)"/>
      <rect class="bar" x="100" y="68" width="40" height="62" rx="10" fill="url(#g-butter)" filter="url(#clay-drop)"/>
      <rect class="bar" x="156" y="38" width="40" height="92" rx="10" fill="url(#g-blush)" filter="url(#clay-drop)"/>
      <path class="ink trend" pathLength="1" d="M40 84C84 76 132 48 202 18"/><path class="ink head" pathLength="1" d="M188 16l14 2-5 13"/>
      <circle class="dot" cx="64" cy="96" r="6" fill="#FCFBF8" stroke="#25252B" stroke-width="2.5"/><circle class="dot" cx="120" cy="68" r="6" fill="#FCFBF8" stroke="#25252B" stroke-width="2.5"/><circle class="dot" cx="176" cy="38" r="6" fill="#FCFBF8" stroke="#25252B" stroke-width="2.5"/>`,
    play(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk([...q('.trend'), ...q('.head')]);
      tl.from(q('.base'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.6, ease: EASE.out }, p)
        .from(q('.bar'), { scaleY: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.7, ease: EASE.spring, stagger: 0.45 }, p + 0.5)
        .from(q('.dot'), { scale: 0, transformOrigin: '50% 50%', duration: 0.35, ease: EASE.pop, stagger: 0.45 }, p + 0.95);
      drawInk(tl, q('.trend'), p + 2.3, { duration: 0.9, ease: 'power1.inOut' });
      drawInk(tl, q('.head'), p + 3.1, { duration: 0.25 });
      tl.to(q('.bar'), { scaleY: 1.05, transformOrigin: '50% 100%', duration: 0.3, yoyo: true, repeat: 1, stagger: 0.18, ease: 'sine.inOut' }, p + 3.8);
    },
  };

  const shipped = {
    label: 'What shipped',
    text: 'A phased plan the board approved, that protected both the roadmap and system stability.',
    icon: '<path d="M22 52h16l-8-18z" fill="url(#g-ink)"/><rect x="4" y="28" width="52" height="7" rx="3.5" fill="url(#g-ink)"/><rect x="8" y="12" width="18" height="16" rx="5" fill="url(#g-lav)" filter="url(#clay-drop-s)"/><rect x="34" y="12" width="18" height="16" rx="5" fill="url(#g-blush)" filter="url(#clay-drop-s)"/>',
    art: `<g transform="translate(0 10)">${ART.align}</g>`,
    play(tl, root, p) {
      const q = gsap.utils.selector(root);
      PLAY.align(tl, root, p + 0.2);
      tl.to(q('.sa-beam'), { rotation: 1.5, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, p + 2.6);
    },
  };

  Clay.caseFilm({
    tags: ['STAKEHOLDER MGMT', 'CROSS-FUNCTIONAL'],
    title: 'Explaining a technical tradeoff to a non-technical board',
    beats: [ask, did, shipped],
  });
})();
