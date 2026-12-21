# Kairos Solar website

Home page for Kairos Solar Pvt. Ltd. (heat pump and solar water heaters, Kochi, Kerala).

This branch (`V2`) holds the light and dark Home page design as a single static page.

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

No build step. The only external request is Google Fonts (Inter Tight, JetBrains Mono).

## What is in the page

- Light and dark modes, switched from the navbar. Follows the system setting until the visitor picks one; the choice is stored in `localStorage` under `kairos-theme`.
- Hero with a 3D solar panel that turns on scroll and tilts with the pointer.
- Animated four-step demonstration of how a heat pump works.
- Domestic and Commercial cards, compare table, projects and client logos.
- "How it works" as a sticky frame: the sun makes one orbit of a solar panel while the four steps play, then the page scrolls on.
- Quote form (name, phone, site type).

All motion uses transforms and opacity only and is switched off under `prefers-reduced-motion`.

## Not production-ready yet

- The quote form does not submit anywhere; it shows a notice instead.
- Navigation and "Explore" links point to sections of this page, not to real pages.
- The hero headline, two FAQ answers and the heat pump step text are draft copy awaiting approval.
- WhatsApp and phone links are placeholders.
