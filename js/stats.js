/* Stats strip: count 02/03/04 up from 00 when scrolled into view.
   Final values live in the HTML, so no-JS and reduced-motion show them as-is. */
(function () {
  var section = document.getElementById('stats');
  if (!section) return;
  var nums = section.querySelectorAll('.stats-num[data-count]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!nums.length || reduce || !('IntersectionObserver' in window)) {
    section.classList.add('is-in');
    return;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function run(el, delay) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var duration = 900 + target * 150;
    var start = null;
    el.textContent = '00';
    setTimeout(function () {
      requestAnimationFrame(function step(t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = pad(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(step);
      });
    }, delay);
  }

  // Show 00 until the strip is reached (only when JS + motion are available).
  nums.forEach(function (el) { el.textContent = '00'; });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      io.disconnect();
      section.classList.add('is-in');
      nums.forEach(function (el, i) { run(el, 150 + i * 120); });
    });
  }, { threshold: 0.35 });
  io.observe(section);
})();
