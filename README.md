# Kairos Solar · Thermal Solutions — website (V1)

Animated, semi-parallax home page built from the Figma frame **"Kairos Solar · Homepage"** (Kairos Website file, node 65:94). Dark night theme, illustrated scenes, Space Grotesk.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Matches the Figma frame on every desktop

On windows wider than 1024 px the page renders the 1920 px Figma layout scaled to the window width (`zoom`, set in `index.html` and `js/main.js`), so it looks the same as the design on any laptop or monitor. Below that width it switches to a responsive tablet/phone layout.

## Structure

- `index.html` — the whole page: header, hero, 13 sections, footer
- `css/base.css` — colour, type and spacing tokens, buttons, reveal and parallax helpers
- `css/layout.css` — header, hero scene, footer
- `css/<section>.css` — one file per section (need, why, solutions, compare, stats, projects, clients, work, steps, service, partners, faq, cta)
- `js/main.js` — scroll reveal, parallax (`data-speed`), header behaviour, mobile menu
- `js/stats.js` — count-up numbers; `js/faq.js` — smooth FAQ accordion
- `assets/` — illustrations and logos exported from Figma

## Motion

- Hero: six illustration layers move at different speeds on scroll; palms sway, stars twinkle, windows glow, headline rises in.
- Heat pump diagram: fan spins, heat and return pipes flow, air arrows pulse.
- Cards, tables, steps and logos reveal as they scroll into view; stats count up; FAQ opens smoothly.
- Closing call to action has its own three-layer parallax palm scene.
- Everything is switched off when the visitor's device asks for reduced motion.

## Not production-ready yet

- "Get Free Quote" and most text links point to sections of this page, not real pages.
- Solution links (`#heat-pumps`, `#solar-water-heaters`, `#pumps`) have no destination yet.
- Privacy policy and Terms of use links are placeholders.
