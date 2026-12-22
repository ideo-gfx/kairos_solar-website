# Kairos Solar website

Home page for Kairos Solar Pvt. Ltd. (heat pump and solar water heaters, Kochi, Kerala).

This branch (`V3`) holds the Home page as a single static page: real HTML and CSS on one frosted white background over an animated sky.

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

No build step. The only external request is Google Fonts (Inter).

## What is in the page

- A fixed sky behind the page that shifts from morning to dusk as you scroll, with a sun that travels across it. One translucent, blurred white layer sits over the sky, so the sun shows as a soft moving glow behind the content.
- Hero sized to the viewport height, with a Racold heat pump photo and an animated scroll-down arrow.
- Sticky navbar with a Solutions dropdown (Domestic, Commercial) and a burger menu below 1100px.
- Sections: Find your solution, Heat pumps for every scale, More ways to manage water, Heat pump or solar (comparison table), Kairos in numbers, See our installations, Trusted across sectors, From first call to hot water, Support after installation, Authorized distributor, Good to know (FAQ, one open at a time) and the quote form.
- One spacing scale and one set of corner radii, set as CSS variables at the top of `index.html`. Corners use `corner-shape` smoothing where the browser supports it (Chrome and Edge 139+); other browsers get plain rounded corners.
- Responsive from phone to desktop. Motion is switched off under `prefers-reduced-motion`.

## Not production-ready yet

- The quote form does not submit anywhere; it shows a notice instead.
- Navigation and "Explore" links point to sections of this page, not to real pages.
- Photos, product shots and client logos in `img/` are cut from design renders and are lower resolution than the originals. The Pressure boosters and Commercial drainage images are placeholder illustrations.
- Draft copy awaiting approval: three FAQ answers and the Racold and ESPA descriptions.
- To confirm with the client: whether ESPA is still a current partner, the "1,000+ installations" figure, and the WhatsApp number (+91 70125 30688).
- Tested in Chrome only.
