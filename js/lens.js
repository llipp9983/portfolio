/* 마우스 효과 (PC 전용). React Bits 의 SpotlightCard, TiltedCard, GlareHover, Magnet,
   VariableProximity 를 가볍게 다시 쓴 것.
   - 렌즈: 어두운 구역([data-lens])에서 마우스 주변만 밝아진다
   - 기울기: [data-tilt] 카드가 마우스 쪽으로 기울고 반사광이 따라간다
   - 끌림: [data-magnet] 버튼이 마우스 쪽으로 끌려온다
   - 굵기: 첫 화면 제목에서 마우스에 가까운 글자가 굵어진다
   모든 계산은 마우스가 움직인 프레임에 한 번만 한다. */
(function (RD) {
  RD.initLens = function () {
    var M = RD.motion;
    if (!M.fine || M.reduce) return;
    var mx = -1e4, my = -1e4, dirty = false;

    /* 렌즈 */
    var lenses = Array.prototype.slice.call(document.querySelectorAll('[data-lens]'));
    /* 기울기 */
    var active = null;
    function tiltTarget(card) { return card.querySelector('.clip__thumb, .card__img, .media') || card; }
    function resetTilt(card) {
      var t = tiltTarget(card);
      t.style.transform = '';
      card.classList.remove('is-tilting');
    }
    /* 끌림 */
    var magnets = Array.prototype.slice.call(document.querySelectorAll('[data-magnet]'));
    /* 굵기 (VariableProximity) */
    var title = document.getElementById('hero-title');
    var chars = title ? Array.prototype.slice.call(title.querySelectorAll('.ch')) : [];
    var charPos = [], heroOn = false;
    function measureChars() {
      charPos = chars.map(function (c) { var r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 + window.scrollY }; });
    }
    if (chars.length) {
      // 등장 효과가 끝난 뒤에 위치를 잰다
      setTimeout(function () { measureChars(); title.classList.add('is-proximity'); }, 1600);
      window.addEventListener('resize', function () { setTimeout(measureChars, 100); }, { passive: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(measureChars, 1700); });
      M.inView(title, function (on) { heroOn = on; });
    }

    function frame() {
      dirty = false;
      // 렌즈
      for (var i = 0; i < lenses.length; i++) {
        var r = lenses[i].getBoundingClientRect();
        if (my < r.top || my > r.bottom) { lenses[i].classList.remove('is-lit'); continue; }
        lenses[i].style.setProperty('--mx', (mx - r.left).toFixed(0) + 'px');
        lenses[i].style.setProperty('--my', (my - r.top).toFixed(0) + 'px');
        lenses[i].classList.add('is-lit');
      }
      // 기울기
      if (active) {
        var b = active.getBoundingClientRect();
        var px = (mx - b.left) / b.width, py = (my - b.top) / b.height;
        if (px < 0 || px > 1 || py < 0 || py > 1) { resetTilt(active); active = null; }
        else {
          var t = tiltTarget(active);
          t.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * 10).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 12).toFixed(2) + 'deg) scale(1.02)';
          active.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
          active.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
        }
      }
      // 끌림 (버튼 둘레 60px 안에서)
      for (var k = 0; k < magnets.length; k++) {
        var m = magnets[k];
        if (!m.offsetParent) continue;
        var mr = m.getBoundingClientRect();
        var cx = mr.left + mr.width / 2 - (m._dx || 0), cy = mr.top + mr.height / 2 - (m._dy || 0);
        var dx = mx - cx, dy = my - cy, pad = 60;
        var inside = Math.abs(dx) < mr.width / 2 + pad && Math.abs(dy) < mr.height / 2 + pad;
        var tx = inside ? dx * 0.28 : 0, ty = inside ? dy * 0.34 : 0;
        if (tx !== (m._dx || 0) || ty !== (m._dy || 0)) {
          m._dx = tx; m._dy = ty;
          m.style.transform = inside ? 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0)' : '';
          m.classList.toggle('is-pulled', inside);
        }
      }
      // 굵기
      if (heroOn && charPos.length) {
        var sy = window.scrollY;
        for (var j = 0; j < chars.length; j++) {
          var d = Math.hypot(mx - charPos[j].x, my + sy - charPos[j].y);
          var f = Math.max(0, 1 - d / 170);
          chars[j].style.setProperty('--w', Math.round(f * f * 300));
        }
      }
      return false; // 한 번 그리고 루프에서 빠진다 (다음 마우스 움직임에 다시)
    }

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (!dirty) { dirty = true; M.add(frame); }
    }, { passive: true });
    window.addEventListener('scroll', function () { if (!dirty && mx > -1e4) { dirty = true; M.add(frame); } }, { passive: true });

    // 다시 그려지는 목록(작업 전체 페이지)에서도 동작하도록 문서 전체에서 받는다
    document.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      var card = e.target.closest && e.target.closest('[data-tilt]');
      if (card === active) return;
      if (active) resetTilt(active);
      active = card;
      if (card) card.classList.add('is-tilting');
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () {
      mx = my = -1e4;
      if (!dirty) { dirty = true; M.add(frame); }
    });
  };
})(window.RD = window.RD || {});
