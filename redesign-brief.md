# kalzang.com redesign: master brief

One brief for a motion-led redesign of Kalzang's portfolio. It merges three earlier drafts and settles the points where they disagreed. It is written so a designer, an engineer, or an AI coding agent can pick it up and work from it without any other context.

---

## 1. Context

- **Site:** https://kalzang.com, served by GitHub Pages from https://github.com/kalzy-bhutia/portfolio-blog. The custom domain comes from `CNAME`. Both pages also run a script that redirects `www` to the apex domain.
- **Owner:** Kalzang, a program manager in Gangtok, Sikkim. Her positioning line: *"I build the bridge between the people who write the code and the people who need it to work."*
- **Stack today:** plain static HTML, CSS and JS with no build step: `index.html`, `about.html`, `styles.css`, `script.js`. Fonts come from Google Fonts (Baloo 2, Inter, JetBrains Mono). There is no scroll or decorative animation.
- **Home page sections:** Hero → What I do (Translate / Align / Ship) → Selected work (two case studies in problem / action / outcome form) → Toolkit → Play (three mini-games: *Cross the bridge*, *Spec it!*, *Backlog Arcade*) → Notes → Contact.
- **About page:** story, four highlight cards, a "bridge" section, and the Play section again.
- **Gaps found in the current repo** (fix these or flag them; don't paper over them):
  - `assets/favicon.svg` is referenced, but there is no `assets/` folder.
  - The "Resume (PDF)" links point to `#`.
  - The contact email is a placeholder (`kalzang@example.com`).
  - Several elements use inline `style=` attributes, which should move into the stylesheet.

## 2. Goal

A hiring manager for a **program-manager role** should leave the site thinking two things:

1. *"She is unusually resourceful and organised."*
2. *"She is creative, with real taste."*

It should also make them smile. The site should feel like a polished product-launch page that is also **cute**. The order of priority is: **sophisticated first, playful second, cute in the details.**

### The core principle: motion is the evidence

Every significant animation should *show* something a PM does: turn chaos into order, vague ideas into specs, scattered pieces into a plan that ships, or separate people into an aligned group. Each big motion moment should back up a claim the copy already makes. Motion that is only decoration is the wrong kind, and so are things that float constantly, bounce for no reason, or fade in on every element.

---

## 3. Creative direction

### 3.1 Concept: "A tidy, delightful studio desk"

Kalzang's world is presented as a warm, well-organised workspace that rewards curiosity, where messy inputs keep turning into clean outcomes. It should feel like an interactive studio, not a static résumé.

### 3.2 Material and aesthetic

- **Primary material: soft clay.** Puffy, rounded, toy-like objects with soft studio lighting, gentle ambient occlusion and a matte clay or vinyl finish. Aim for premium designer toy, not childish.
- **Secondary accent: hand-drawn ink.** Use it sparingly: underlines that draw themselves, a circled word, a small arrow or margin note, a sparkle. It works like Kalzang's own handwriting on a tidy desk.
- **Recurring clay object set** (pick 5–7 and reuse them across the site): sticky note, checkbox, calendar block, kanban card, speech bubble, gear, small bug, "v1" box, building block.
- Paper grain or texture is fine as a subtle background, but **don't let the site become a scrapbook.**
- Keep **one lighting direction and one shadow system** for every clay object on the site.

### 3.3 Identity

- **This is a fresh visual identity.** Drop the literal prayer-flag and rope-bridge illustrations.
- **Keep the bridge as an idea, not a picture.** The tagline already says "bridge". Motion can show it: blocks that join two sides, separate objects that connect, a gap that gets closed. If a stronger signature motif comes up during exploration, use it.
- Sikkim stays in the copy and the footer. It doesn't have to drive the visuals. A quiet Himalayan nod (a mountain silhouette in the footer, for example) is optional.

### 3.4 Palette

Warm and light, made of soft pastels with **one confident accent**:

- Warm ivory: canvas
- Soft blush and muted lavender: expressive accents
- Sage: calm, grounding elements
- Butter yellow: highlights
- Warm charcoal ink: text
- Coral or vermilion: the single high-energy accent (CTAs, key moments)

**Check AA contrast for every text-on-pastel pair.** Pastels fail contrast easily. Avoid rainbow palettes, heavy gradients, and the generic purple-to-blue AI-portfolio look.

### 3.5 Typography

- One **characterful, legible display face** at big, confident launch-page sizes (variable weight if available), paired with a **clean, highly readable sans** for body text.
- Monospace for small metadata such as status pills, dates and labels.
- An optional handwritten face, used only for the occasional annotation.
- Self-host the fonts where practical, subset them, and use `font-display: swap`.

### 3.6 Cuteness rules

- Cute means **rounded, soft, warm and a little witty.** Never sugary, babyish, overly pink, or cluttered.
- The cuteness comes from **form, colour and motion**, plus small rewards for curiosity.
- **No persistent mascot or companion character.** It competes with the content and makes it harder for a hiring manager to take her seriously. One small, pokeable clay object as an easter egg is welcome (see 5.4).

---

## 4. Experience architecture

Restructure the layout freely, but keep all current content (see section 8).

| # | Section | What it has to prove | Signature treatment |
|---|---------|----------------------|---------------------|
| 1 | **Hero** | Who she is, instantly | Chaos → clarity intro (5.1) |
| 2 | **What I do** | Translate / Align / Ship | Three transformations (5.2) |
| 3 | **Selected work** | How she thinks | Case study as a short film (5.2) |
| 4 | **Toolkit / How I work** | Organised operating system | Tools assemble into a desk or tray (5.2) |
| 5 | **Play** | Creativity and humour | The three games, restyled in clay |
| 6 | **Notes** | Curiosity, clear writing | Editorial reading experience |
| 7 | **Contact** | Easy to reach, warm | Closing moment plus CTA pop |
| — | **About page** | The person | Expressive composition, not a wall of text |

### Section notes

- **Hero:** big headline, the status pill (`● Program Manager · Gangtok, Sikkim`), a main route into the work ("See the work →"), and a second route to About. It must be readable and usable at once, even while the intro is still playing.
- **Selected work:** present the existing problem → action → outcome beats as a sequence. A richer structure (context, challenge, approach, execution, outcome, learning) is welcome **only where real content exists.** Where it doesn't, use clearly marked editorial placeholders in the source, not on the live page. Don't invent metrics, clients or outcomes.
- **Toolkit:** show it as a coherent working system rather than a list of badges. Grouping the existing tools under headings such as *Discover & clarify · Plan & prioritise · Align & communicate · Execute & deliver* is allowed, as long as each tool stays and no new tools are added.
- **Play:** don't change the gameplay. Restyle the games in the clay language and confirm they work with keyboard and touch. The games mustn't take over the professional story.
- **Notes:** comfortable line length (about 60–75 characters), editorial type and generous spacing. If a note ever gets its own page, add a thin reading-progress bar with a small dot at its leading edge. If notes gain tags, animate the filtering with shared-layout transitions; don't build tag filtering before the tags exist.
- **About page:** combine a portrait slot with illustrated clay elements, short personal observations, a compact bio, and what she's curious about. **Leave a tasteful slot for a real photo.** Never generate or insert a fictional photo of her.
- **Resource library (optional, later):** a section of PM templates, checklists and reading would strengthen the "resourceful" message. Build it only as an easy-to-extend structure (for example, a data file plus a template). **Don't ship it with invented resources.** If nothing real exists yet, leave it out.

---

## 5. Motion system

### 5.1 Cinematic hero intro

- **Concept: chaos → clarity.** A messy cluster of clay objects (scattered notes, tangled threads, a stray bug) gets pulled into a clean, aligned structure, such as a roadmap, a bridge of blocks, or a sealed "v1" box. The headline reveals in masked lines or words with a slight lift. Right after the text settles, a hand-drawn underline or sparkle draws itself onto one key word.
- **Timing:** about 2.5–3.5 s in total. The headline and CTA must be **readable and clickable within about 1 s.** The intro plays **once per session**, can be skipped (click, scroll or key press), and never blocks interaction.
- After the intro, the hero sits in an interactive resting state: gentle parallax or hover-wiggle on the objects (desktop only), plus two or three small status or "maker" pills such as *Available*, current focus, or role.

### 5.2 Scroll-driven storytelling (one signature scene per section)

- **What I do:**
  - *Translate:* a vague speech bubble reshapes into a spec card.
  - *Align:* two lopsided blocks balance on a scale.
  - *Ship:* a box gets sealed and launched.
- **Selected work:** problem → action → outcome reveal in sequence as you scroll, like a mini case-study film (a timeline, a before/after, or a small workflow diagram).
- **Toolkit:** the tools fly in and settle into an organised clay desk or tray.
- **Contact:** a short closing beat, for example the earlier objects coming to rest, then the CTA.
- **Rules:**
  - Pinned or scrubbed scenes must be short.
  - Never hijack scrolling or create long dead zones. Normal scrolling always works.
  - Reveals run once and don't re-hide when you scroll back up.
  - Everywhere outside these signature scenes, headings and content blocks get only a quiet, consistent reveal. **Restraint beats spectacle:** one great moment per section is better than five average ones.

### 5.3 Micro-interactions

- Buttons and CTAs press down with a tactile squish (`scale ≈ 0.96`) and spring back on hover. A slight magnetic pull is optional on the primary CTA.
- Cards tilt or lift with softer, deeper shadows. A "Read case study →" pill slides into view on hover, and tag chips animate in.
- Nav and inline links use hand-drawn underlines that draw on hover.
- The contact CTA ends in a confetti or sparkle pop.
- An optional custom cursor accent, **on desktop with a fine pointer only.**

### 5.4 One easter egg

Add one small, unobtrusive surprise. Options: a pokeable clay object in the hero or footer that squishes and reacts, a sparkle burst when you click her name, or a draggable sticker. It should reward curiosity without ever blocking content.

### 5.5 Feel and tokens

- **Feel:** the precision of Linear, Vercel or Raycast, made softer and rounder. Use crisp easing, quick orchestrated reveals, staggered entrances and exact alignment. Light squash-and-stretch is fine on small objects. No wobbly or floaty jank.
- **Define motion tokens once and reuse them everywhere.** Starting points to tune:
  - Durations: `--dur-xs 120ms`, `--dur-sm 200ms`, `--dur-md 360ms`, `--dur-lg 600ms`, `--dur-xl 900ms`
  - Easing: `--ease-out cubic-bezier(.2,.8,.2,1)`, `--ease-in-out cubic-bezier(.6,0,.2,1)`, `--ease-spring` (low bounce, for example GSAP `back.out(1.4)` or a spring with stiffness 260 and damping 20)
  - Stagger: 40–80 ms between siblings
- Also tokenise colour, spacing, radii, borders and shadows (including the clay shadow recipe).

---

## 6. Technical approach

- **Progressive enhancement first.** The current static HTML/CSS/JS setup is the default. Add a build step (Vite or Astro) only if it clearly makes the result or its upkeep better. Justify the choice in one paragraph either way.
- **Deployment stays on GitHub Pages.** If a build step is added, deploy with a GitHub Actions workflow. `CNAME` and the `www` → apex redirect must keep working.
- **Motion:** GSAP with ScrollTrigger for the choreographed scenes, and CSS transitions or the Web Animations API for micro-interactions. Use Lenis only if it doesn't hurt accessibility or native scroll. Use Lottie or Rive only if their weight is justified.
- **3D:** faux-3D clay (layered CSS/SVG gradients and shadows) is the default. A single real-3D hero scene (Three.js) is allowed only if it stays within the performance budget, loads lazily, and uses compressed assets (Draco or meshopt, KTX2 or WebP). Explain the choice.
- **Code quality:**
  - Separate modules, centralised tokens, semantic HTML, and no inline styles.
  - Reusable motion helpers so future posts can use them, for example `Reveal`, `SpringCard`, `AnimatedUnderline`, `FloatingBadge`, `ScrollScene`. Write them as plain-JS modules or components, whichever matches the stack.
  - No duplicate animation logic, no monolithic JS file, no dead buttons, and no fake interactions.
- **Animate only compositor-friendly properties:** `transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset`. Never animate `width`, `height`, `top`, `left` or `margin`.
- **Assets:** use original SVG or clay illustrations. No stock imagery, no hotlinked images, no copyrighted characters. Use optimised WebP or AVIF.

## 7. Quality bar

### Performance (measure it, don't claim it)

- Lighthouse on mobile: Performance ≥ 90; Accessibility, Best Practices and SEO ≥ 95.
- LCP < 2.5 s and CLS < 0.05.
- A steady 60 fps on a mid-range Android phone.
- Lazy-load anything heavy below the fold, keep JS small, and avoid continuously running GPU-heavy loops.

### Accessibility

- Fully respect `prefers-reduced-motion`. Every scene needs a **calm static or crossfade version, not a broken one.** Turn off parallax, constant floating and spring reveals.
- All content must be reachable and readable without JS animation.
- Semantic structure, keyboard navigation, visible focus states, AA contrast, alt text and ARIA labels where needed, and accessible mobile navigation.

### Responsive

- Design mobile-first. **Rework the scroll scenes for mobile, don't just shrink them.**
- Turn off hover-dependent effects on touch devices, and make touch targets comfortable.
- No horizontal overflow (use `overflow-x: clip`).

### Polish

- No flash of unstyled content.
- A favicon and Open Graph image in the new style.
- Correct meta tags.
- No console errors and no broken links.

---

## 8. Content integrity

### Must keep

- **All current copy, word for word:** tagline, section text, case studies, toolkit list, notes entries, contact details and links. The layout can be restructured around it.
- **The three mini-games, with gameplay unchanged.**
- **The About page and the résumé PDF link.** The link currently points to `#`, so ask for the real file.

### Copy changes

- If a scene needs micro-labels, or if a copy improvement seems worthwhile (for example a stronger hero line such as *"Making sense of the messy middle."*), **list the proposed text for approval.** Don't ship invented copy.

### Never invent

Qualifications, employers, achievements, metrics, personal stories, testimonials, resources, or photos. Wherever information is missing, leave a clearly marked editorial placeholder in the source.

---

## 9. Process

1. **Audit.** Summarise the repo, stack, content inventory, assets, deployment and current UX weak spots in a few bullets. Confirm the gaps listed in section 1.
2. **Creative proposal: the single approval checkpoint.** Present 2–3 distinct directions within this brief. For each, give the palette, type pairing, hero concept, one example scroll scene, the 3D approach, and rough mockups or storyboard frames. **Wait for a pick.**
3. **Build autonomously after the pick.**
   - Work on a new branch (for example `redesign/motion`) and commit in logical steps.
   - Never push to the deploy branch.
   - Keep the site working after every step.
   - Make detailed decisions yourself; don't ask for approval on every colour or easing.
4. **Motion refinement.** Review the whole site as one production. Tune timing and transitions between sections, and **remove** anything that adds noise.
5. **Self-review and testing.**
   - Screenshot or record the hero intro and each scroll scene on desktop and mobile, for example with Playwright.
   - Run Lighthouse.
   - Test with reduced motion on.
   - Test keyboard-only navigation.
   - Play all three games on keyboard and touch.
   - Check every link and the About page.
   - Verify the GitHub Pages build and custom domain.
   - Look at what actually rendered, and fix what you find.
6. **Hand-off.** Open a PR with:
   - before/after screenshots or GIFs
   - Lighthouse scores
   - the stack and 3D justification
   - a short "motion system" note covering the tokens and conventions, and how to retime or turn off any effect
   - the list of proposed copy or micro-labels
   - open questions and anything you're unsure about

## 10. Taste guardrails

- **Restraint beats spectacle.**
- Avoid AI-portfolio clichés: purple-to-blue gradients, floating random blobs, glassmorphism everywhere, typewriter effects on every line.
- The site should have about **three memorable moments** that people would mention afterwards: the hero intro, the case-study film, and the easter egg or the CTA pop.
- The motion should feel *planned*, like a well-run sprint. That is the whole point: the site's craft is evidence of how she works.

## 11. Definition of done

- [ ] The new identity is coherent across the home page, the About page and the games
- [ ] The hero intro runs, can be skipped, plays once per session, and the hero is usable within about 1 s
- [ ] One signature scroll scene each for What I do, Selected work and Toolkit, each with a reduced-motion version
- [ ] Micro-interactions and one easter egg are working
- [ ] All copy is kept word for word, and proposed changes are listed separately
- [ ] All three games work on keyboard and touch, with gameplay unchanged
- [ ] Lighthouse targets are met and the measurements are recorded
- [ ] Mobile is intentionally designed, not just shrunk
- [ ] The favicon, OG image and meta tags are in place; there are no console errors or broken links
- [ ] The GitHub Pages deploy works, and `CNAME` and the `www` redirect are intact
- [ ] The PR is open with screenshots, scores, the motion-system note and open questions
