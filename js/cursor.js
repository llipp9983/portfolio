/* 데스크톱 전용 커서 — [data-cursor] 위에서 라벨을 보여준다 */
(function (RD) {
  function initCursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var c = document.getElementById('cursor');
    var label = c.querySelector('.cursor__label');
    var x = -100, y = -100, cx = x, cy = y;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var running = false;
    /* 마우스가 멈추면 루프도 쉰다 — 가만히 있을 때 매 프레임 그리지 않도록 */
    function loop() {
      var k = reduce ? 1 : 0.22;
      cx += (x - cx) * k; cy += (y - cy) * k;
      if (Math.abs(x - cx) < 0.1 && Math.abs(y - cy) < 0.1) { cx = x; cy = y; running = false; }
      c.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      if (running) requestAnimationFrame(loop);
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      c.classList.add('is-on');
      var t = e.target.closest ? e.target.closest('[data-cursor]') : null;
      if (t) { label.textContent = t.dataset.cursor; c.classList.add('has-label'); }
      else c.classList.remove('has-label');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { c.classList.remove('is-on'); });
  }
  RD.initCursor = initCursor;
})(window.RD = window.RD || {});
