/* Case study 1: Turning a vague "build something with AI" into a shipped v1 */
(function () {
  const { gsap, EASE, hideInk, drawInk, ART, PLAY } = Clay;

  const ask = {
    label: 'The ask',
    text: 'Leadership wanted "something with AI" — no spec, no defined scope, a hard deadline.',
    icon: '<path d="M14 8h32a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10H28l-10 9 1-9h-5A10 10 0 0 1 4 34V18A10 10 0 0 1 14 8z" fill="url(#g-lav)" filter="url(#clay-drop-s)"/><path d="M16 27c4-6 7 6 11 0s7 6 11 0 6 5 8 1" fill="none" stroke="#25252B" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>',
    art: `<g class="bub"><path d="M70 28h100a24 24 0 0 1 24 24v44a24 24 0 0 1-24 24H112l-26 22 3-22H70a24 24 0 0 1-24-24V52a24 24 0 0 1 24-24z" fill="url(#g-lav)" filter="url(#clay-drop)"/>
      <path class="ink sq" style="stroke:#25252B;stroke-opacity:.5;stroke-width:5" pathLength="1" d="M70 74c12-16 20 16 32 0s20 16 32 0 20 14 34 2"/></g>
      <rect class="bit" x="14" y="112" width="30" height="30" rx="8" fill="url(#g-butter)" filter="url(#clay-drop)" transform="rotate(-18 29 127)"/>
      <rect class="bit" x="198" y="14" width="26" height="26" rx="7" fill="url(#g-sage)" filter="url(#clay-drop)" transform="rotate(14 211 27)"/>
      <rect class="bit" x="192" y="120" width="34" height="26" rx="8" fill="url(#g-blush)" filter="url(#clay-drop)" transform="rotate(24 209 133)"/>
      <rect class="bit" x="16" y="20" width="22" height="22" rx="6" fill="url(#g-paper)" filter="url(#clay-drop)" transform="rotate(30 27 31)"/>`,
    play(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk(q('.sq'));
      tl.from(q('.bub'), { scale: 0.3, opacity: 0, transformOrigin: '50% 60%', duration: 0.6, ease: EASE.spring }, p);
      drawInk(tl, q('.sq'), p + 0.5, { duration: 0.9, ease: 'power1.inOut' });
      tl.from(q('.bit'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: EASE.pop, stagger: 0.14 }, p + 0.9);
      // the vague ask wobbles; the loose bits drift with nowhere to go
      tl.to(q('.bub'), { keyframes: { rotation: [0, -5, 4, -3, 0] }, transformOrigin: '50% 50%', duration: 0.9, ease: 'none', repeat: 1, repeatDelay: 1.2 }, p + 1.7);
      q('.bit').forEach((b, i) => {
        tl.to(b, { y: i % 2 ? 7 : -7, x: i % 2 ? -4 : 5, duration: 1.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, p + 1.2 + i * 0.1);
      });
    },
  };

  const did = {
    label: 'What I did',
    text: 'Ran structured discovery with engineering and stakeholders, wrote the spec, and negotiated the scope cuts engineering could actually hit in six weeks.',
    icon: '<rect x="6" y="30" width="22" height="22" rx="6" fill="url(#g-sage)" filter="url(#clay-drop-s)"/><rect x="32" y="30" width="22" height="22" rx="6" fill="url(#g-blush)" filter="url(#clay-drop-s)"/><rect x="19" y="6" width="22" height="22" rx="6" fill="url(#g-butter)" filter="url(#clay-drop-s)"/>',
    art: `<rect class="b b1" x="22" y="100" width="42" height="42" rx="11" fill="url(#g-sage)" filter="url(#clay-drop)"/>
      <rect class="b b2" x="68" y="100" width="42" height="42" rx="11" fill="url(#g-blush)" filter="url(#clay-drop)"/>
      <rect class="b b3" x="45" y="56" width="42" height="42" rx="11" fill="url(#g-butter)" filter="url(#clay-drop)"/>
      <rect class="cut" x="52" y="24" width="28" height="28" rx="8" fill="url(#g-lav)" filter="url(#clay-drop)"/>
      <path class="ink arrow" pathLength="1" d="M120 88c10-4 20-4 30 0m-8-8 8 8-8 7"/>
      <g class="card" transform="translate(0 22)"><rect x="150" y="22" width="78" height="104" rx="14" fill="url(#g-paper)" filter="url(#clay-drop)"/>
      <g class="lines" stroke="#25252B" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"><path d="M166 42h46"/><path d="M182 66h30"/><path d="M182 88h30"/><path d="M182 110h22"/></g>
      <g fill="none" stroke="#25252B" stroke-width="2.5"><rect x="164" y="59" width="12" height="12" rx="3"/><rect x="164" y="81" width="12" height="12" rx="3"/><rect x="164" y="103" width="12" height="12" rx="3"/></g>
      <path class="ink tick" style="stroke-width:3.5" pathLength="1" d="M165 64l4 4 8-9"/><path class="ink tick" style="stroke-width:3.5" pathLength="1" d="M165 86l4 4 8-9"/><path class="ink tick" style="stroke-width:3.5" pathLength="1" d="M165 108l4 4 8-9"/></g>`,
    play(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk([...q('.arrow'), ...q('.tick')]);
      const from = [[-10, -70, -30], [40, -90, 26], [70, -40, -40], [-60, -10, 50]];
      ['.b1', '.b2', '.b3', '.cut'].forEach((s, i) => {
        gsap.set(q(s), { x: from[i][0], y: from[i][1], rotation: from[i][2], transformOrigin: '50% 50%' });
        tl.from(q(s), { opacity: 0, scale: 0.5, duration: 0.3, ease: EASE.out }, p + i * 0.06)
          .to(q(s), { x: 0, y: 0, rotation: 0, duration: 0.7, ease: EASE.spring }, p + 0.55 + i * 0.2);
      });
      drawInk(tl, q('.arrow'), p + 1.7, { duration: 0.4 });
      tl.from(q('.card'), { opacity: 0, scale: 0.4, x: -60, transformOrigin: '20% 50%', duration: 0.7, ease: EASE.spring }, p + 1.8)
        .from(q('.lines path'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.4, stagger: 0.08, ease: EASE.out }, p + 2.2);
      drawInk(tl, q('.tick'), p + 2.7, { duration: 0.25, stagger: 0.2 });
      // the scope cut: the piece that does not fit the six weeks comes off the pile
      tl.to(q('.cut'), { rotation: -8, duration: 0.15, yoyo: true, repeat: 3, ease: 'sine.inOut' }, p + 3.5)
        .to(q('.cut'), { x: -70, y: -50, rotation: -80, opacity: 0, duration: 0.6, ease: 'power2.in' }, p + 4.1)
        .to(q('.b3'), { y: 3, scaleY: 0.94, transformOrigin: '50% 100%', duration: 0.12, yoyo: true, repeat: 1 }, p + 4.2);
    },
  };

  const shipped = {
    label: 'What shipped',
    text: 'A working v1, signed off by both the technical team and the business side, on the original deadline.',
    icon: '<rect x="8" y="20" width="44" height="34" rx="10" fill="url(#g-butter)" filter="url(#clay-drop-s)"/><rect x="5" y="12" width="50" height="14" rx="7" fill="url(#g-butter)" filter="url(#clay-drop-s)"/><rect x="26" y="12" width="8" height="42" rx="2" fill="#D2381F" opacity=".9"/>',
    art: `<g transform="translate(0 10)">${ART.ship}
      <path class="ink spark" style="stroke-width:3.5" pathLength="1" d="M96 40l-9-11"/><path class="ink spark" style="stroke-width:3.5" pathLength="1" d="M120 34V18"/><path class="ink spark" style="stroke-width:3.5" pathLength="1" d="M144 40l9-11"/></g>`,
    play(tl, root, p) {
      const q = gsap.utils.selector(root);
      hideInk(q('.spark'));
      PLAY.ship(tl, root, p + 0.2);
      drawInk(tl, q('.spark'), p + 2.9, { duration: 0.3, stagger: 0.07 });
      tl.to(q('.ss-box'), { y: -5, duration: 0.9, yoyo: true, repeat: 1, ease: 'sine.inOut' }, p + 3.6);
    },
  };

  Clay.caseFilm({
    tags: ['0→1 PRODUCT', '6 WEEKS'],
    title: 'Turning a vague "build something with AI" into a shipped v1',
    beats: [ask, did, shipped],
  });
})();
