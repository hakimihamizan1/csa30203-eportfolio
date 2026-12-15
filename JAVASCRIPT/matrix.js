/* Faint falling-code background, adapted from the template */
(function () {
  var canvas = document.getElementById('matrixCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = canvas.getContext('2d');
  var chars = '0123456789ABCDEF';
  var step = 20;
  var drops = [];
  var width = 0;
  var last = 0;

  function resize() {
    /* Phones fire resize while scrolling; only restart when the width changes */
    if (window.innerWidth === width && window.innerHeight <= canvas.height) return;
    width = canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drops = [];
    for (var i = 0; i < Math.ceil(width / step); i++) drops.push(Math.random() * canvas.height);
  }

  function draw(time) {
    requestAnimationFrame(draw);
    if (time - last < 70) return;
    last = time;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00b347';
    ctx.font = '13px monospace';
    drops.forEach(function (y, i) {
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * step, y);
      drops[i] = y > canvas.height && Math.random() > 0.975 ? 0 : y + step;
    });
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
})();
