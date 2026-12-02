/* 데스크톱 전용 커서 — [data-cursor] 위에서 라벨을 보여준다 */
(function (RD) {
  function initCursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var c = document.getElementById('cursor');
    var label = c.querySelector('.cursor__label');
    var x = -100, y = -100, cx = x, cy = y;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      c.classList.add('is-on');
      var t = e.target.closest ? e.target.closest('[data-cursor]') : null;
      if (t) { label.textContent = t.dataset.cursor; c.classList.add('has-label'); }
      else c.classList.remove('has-label');
    });
    document.addEventListener('pointerleave', function () { c.classList.remove('is-on'); });

    (function loop() {
      var k = reduce ? 1 : 0.22;
      cx += (x - cx) * k; cy += (y - cy) * k;
      c.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }
  RD.initCursor = initCursor;
})(window.RD = window.RD || {});
