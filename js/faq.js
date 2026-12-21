/* FAQ accordion: smooth height animation for <details> items in #faq.
   Native <details>/<summary> stays fully accessible; without JS (or with
   reduced motion) items simply open and close instantly. */
(function () {
  var items = document.querySelectorAll('#faq .faq-item');
  if (!items.length || typeof Element.prototype.animate !== 'function') return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  items.forEach(function (item) {
    var summary = item.querySelector('summary');
    if (!summary) return;
    var anim = null;

    function finish(open) {
      item.open = open;
      item.classList.remove('is-closing');
      item.style.height = item.style.overflow = '';
      anim = null;
    }

    summary.addEventListener('click', function (e) {
      if (reduce && reduce.matches) return; // native toggle
      e.preventDefault();
      if (anim) anim.cancel();
      var start = item.offsetHeight;
      var opening = !item.open || item.classList.contains('is-closing');
      var end;
      item.style.overflow = 'hidden';
      if (opening) {
        item.classList.remove('is-closing');
        item.style.height = start + 'px';
        item.open = true;
        item.style.height = '';
        end = item.offsetHeight;
      } else {
        item.classList.add('is-closing');
        end = summary.offsetHeight + parseFloat(getComputedStyle(item).paddingTop) +
          parseFloat(getComputedStyle(item).paddingBottom) +
          parseFloat(getComputedStyle(item).borderTopWidth) * 2;
      }
      anim = item.animate({ height: [start + 'px', end + 'px'] },
        { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' });
      anim.onfinish = function () { finish(opening); };
      anim.oncancel = function () { anim = null; };
    });
  });
})();
