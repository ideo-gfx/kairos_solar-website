# Kairos Solar website

Home page for Kairos Solar Pvt. Ltd. (heat pump and solar water heaters, Kochi, Kerala).

This branch (`V3`) holds the semi-parallax, sun-themed Home page as a scroll animation preview. It shows the motion and the new sky background of the Figma design ("Kairos Solar / Homepage — Semi-parallax (sun)").

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

No build step and no external requests.

## What is in the page

- Hero: the sun rises from behind a solar panel (the logo) on load and keeps rising as you scroll. Background photo, sun, panel and content move at different speeds.
- A fixed sky behind the page that crossfades from morning through midday, golden hour and dusk to night as you scroll, with the sun travelling across it and setting behind the footer.
- Clouds drifting at different depths.
- Sections rise into view; the three deep-blue panels scale into place.
- All motion is switched off under `prefers-reduced-motion`.

## Not production-ready

- Every section below the hero, and the hero's text, product and navigation, are image renders exported from Figma (`img/*.webp`). Text is not selectable, links and the quote form do not work, and the layout is desktop-only (it scales down on narrow screens instead of reflowing).
- Only the animated background, sun, solar panel and scroll logic are real code (`index.html`).
- To build the production page, replace each image with real markup and keep the sky, sun and scroll script.
