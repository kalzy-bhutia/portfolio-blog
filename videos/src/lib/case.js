/* Vertical case-study film: title card -> The ask -> What I did -> What shipped -> closing card.
   Copy comes word for word from the "Selected work" section of index.html. */
(function () {
  const { gsap, EASE, el, at, hideInk, drawInk, film, scene, rise, pop, endCard } = Clay;
  const W = 1080, H = 1920;
  const BEAT = 6.1, T0 = 3.9;

  Clay.caseFilm = function ({ tags, title, beats }) {
    const tEnd = T0 + BEAT * 3;
    film({ width: W, height: H, duration: tEnd + 3.9 }, (tl, stage) => {
      titleCard(tl, scene(tl, stage, 0, T0, { first: true }));
      beatScene(tl, scene(tl, stage, T0, tEnd, { push: 0.02 }));
      endCard(tl, scene(tl, stage, tEnd, tEnd + 3.9, { last: true, push: 0.02 }), tEnd + 0.1, { W, H });
    });

    function tagRow(parent, pos, size) {
      const row = at(parent, pos, tags.map((t) => `<span class="tag">${t}</span>`).join(''));
      Object.assign(row.style, { display: 'flex', gap: '14px', fontSize: size + 'px' });
      return row;
    }

    function titleCard(tl, cam) {
      at(cam, { left: 90, top: 400 }, '<span class="eyebrow" style="font-size:30px">Selected work</span>');
      tagRow(cam, { left: 90, top: 474 }, 28);
      const h = at(cam, { left: 90, top: 566, width: 900 }, title, 'display');
      Object.assign(h.style, { fontSize: '86px', lineHeight: 1.03, textWrap: 'balance' });
      // the film's three beats, previewed as the site's own little icons
      const row = at(cam, { left: 90, top: 1190, width: 900, height: 320 });
      const track = at(row, { left: 110, top: 108, width: 680, height: 6 });
      track.style.background = 'repeating-linear-gradient(90deg, var(--c-line) 0 16px, transparent 16px 28px)';
      const fill = at(track, { left: 0, top: 0, width: 680, height: 6 });
      Object.assign(fill.style, { background: 'var(--c-accent)', borderRadius: '3px', transformOrigin: 'left center' });
      tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: 'power1.inOut' }, 0.7);
      beats.forEach((b, i) => {
        const cell = at(row, { left: i * 340, top: 0, width: 220, height: 320 },
          `<div class="card" style="width:220px;height:220px;border-radius:50px;display:grid;place-items:center"><svg viewBox="0 0 60 60" width="150" height="150">${b.icon}</svg></div>
           <div class="soft" style="font-family:var(--f-mono);font-size:27px;margin-top:26px;text-align:center;white-space:nowrap">${b.label}</div>`);
        pop(tl, cell, 0.5 + i * 0.65, { from: 0.5 });
      });
    }

    function beatScene(tl, cam0) {
      const cam = at(cam0, { left: 0, top: 100, width: W, height: H });   // sit inside the phone-safe area
      const head = at(cam, { left: 0, top: 0, width: W, height: 380 });
      tagRow(head, { left: 90, top: 120 }, 24);
      const h = at(head, { left: 90, top: 186, width: 900 }, title, 'display');
      Object.assign(h.style, { fontSize: '44px', lineHeight: 1.1, letterSpacing: '-.02em', textWrap: 'balance' });
      const track = at(cam, { left: 90, top: 376, width: 900, height: 6 });
      track.style.background = 'repeating-linear-gradient(90deg, var(--c-line) 0 16px, transparent 16px 28px)';
      const fill = at(track, { left: 0, top: 0, width: 900, height: 6 });
      Object.assign(fill.style, { background: 'var(--c-accent)', borderRadius: '3px', transformOrigin: 'left center' });
      tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: BEAT * 3, ease: 'none' }, T0);
      const box = at(cam, { left: 90, top: 420, width: 900, height: 640 }, '', 'inset');
      rise(tl, [head, track, box], T0 + 0.05, { stagger: 0.06, y: 24, duration: 0.45 });

      beats.forEach((b, i) => {
        const s = T0 + i * BEAT, e = s + BEAT;
        const art = el(box, `<svg class="abs" style="left:0;top:0" viewBox="0 0 240 170" width="900" height="638">${b.art}</svg>`);
        const h4 = at(cam, { left: 90, top: 1100, width: 900 }, b.label, 'display');
        h4.style.fontSize = '96px';
        const p = at(cam, { left: 90, top: 1232, width: 900 }, b.text);
        Object.assign(p.style, { fontSize: '45px', lineHeight: 1.4, fontWeight: 500, letterSpacing: '-.01em', textWrap: 'pretty' });
        gsap.set(art, { autoAlpha: 0 });
        tl.set(art, { autoAlpha: 1 }, s + 0.2);
        b.play(tl, art, s + 0.3);
        rise(tl, [h4, p], s + 0.25, { stagger: 0.1 });
        if (i < 2) {
          tl.to([h4, p], { opacity: 0, y: -24, duration: 0.3, ease: 'power2.in' }, e - 0.3)
            .to(art, { autoAlpha: 0, duration: 0.25 }, e - 0.25);
        }
      });
    }
  };
})();
