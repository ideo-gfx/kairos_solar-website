/* Kairos Solar — scroll engine: reveal-on-scroll, semi-parallax, header state, mobile menu. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document.documentElement;
  doc.classList.add("js");

  /* Desktop: render the 1920px Figma layout scaled to the window width, so the page
     looks the same as the design on every desktop screen. Phones/tablets keep the
     responsive layout. */
  var DESIGN_W = 1920, SCALE_FROM = 1025;
  function fitToDesign() {
    doc.style.zoom = "";            /* measure the real window width, unzoomed */
    var w = doc.clientWidth;
    if (w >= SCALE_FROM) {
      doc.classList.add("is-scaled");
      doc.style.zoom = String(w / DESIGN_W);
    } else {
      doc.classList.remove("is-scaled");
      doc.style.zoom = "";
    }
  }
  fitToDesign();
  window.addEventListener("resize", fitToDesign);

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* Header: solid after the hero starts scrolling, hides on scroll down, returns on scroll up */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    header.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Semi-parallax: elements with data-speed move against the scroll.
     Offset is measured from the point where the element's section is centred in view,
     so layers line up exactly as designed at rest. */
  var items = [].slice.call(document.querySelectorAll("[data-speed]")).map(function (el) {
    return { el: el, speed: parseFloat(el.getAttribute("data-speed")) || 0, host: el.closest("section, header, footer") || el };
  });
  var lastY = window.scrollY, ticking = false;
  var small = window.matchMedia("(max-width: 640px)");

  function frame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    if (header) {
      header.classList.toggle("is-scrolled", y > 40);
      header.classList.toggle("is-hidden", y > lastY && y > vh * 0.6 && !header.classList.contains("menu-open"));
    }
    lastY = y;
    if (reduce) return;
    var scale = (small.matches ? 0.5 : 1) / (parseFloat(doc.style.zoom) || 1); /* px measured on screen -> page px */
    items.forEach(function (it) {
      var r = it.host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var isHero = it.host.classList.contains("hero");
      var delta = isHero ? -r.top : (r.top + r.height / 2) - vh / 2;
      var shift = isHero ? delta * it.speed : -delta * it.speed;
      it.el.style.transform = "translate3d(0," + (shift * scale).toFixed(1) + "px,0)";
    });
    var heroContent = document.querySelector(".hero-content");
    if (heroContent) heroContent.style.opacity = String(Math.max(0, 1 - y / (vh * 0.7)));
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  frame();
})();
