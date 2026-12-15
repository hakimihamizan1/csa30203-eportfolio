/* Typing effect in the hero. Edit the phrases below. */
(function () {
  var phrases = ['Secure Software Development', 'Access Control & APIs', 'Network Security', 'IoT Security'];
  var el = document.getElementById('typed');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var p = 0;
  var n = phrases[0].length;
  var deleting = true;

  function tick() {
    n += deleting ? -1 : 1;
    el.textContent = phrases[p].slice(0, n);
    var wait = deleting ? 40 : 80;
    if (!deleting && n === phrases[p].length) {
      deleting = true;
      wait = 1600;
    } else if (deleting && n === 0) {
      deleting = false;
      p = (p + 1) % phrases.length;
      wait = 300;
    }
    setTimeout(tick, wait);
  }
  setTimeout(tick, 1800);
})();
