/* 마우스 효과 (PC 전용). React Bits 의 SpotlightCard, TiltedCard, GlareHover, Magnet,
   VariableProximity, DotGrid 를 가볍게 다시 쓴 것.
   - 렌즈: 어두운 구역([data-lens])에서 마우스 주변만 밝아진다
   - 기울기: [data-tilt] 카드가 마우스 쪽으로 기울고 반사광이 따라간다
   - 끌림: [data-magnet] 버튼이 마우스 쪽으로 끌려온다
   - 굵기: 첫 화면 제목에서 마우스에 가까운 글자가 굵어진다
   모든 계산은 마우스가 움직인 프레임에 한 번만 한다. */
(function (RD) {
  /* DotGrid (React Bits): 배경 점 격자. 마우스 가까운 점은 파랗게 커지며 밀려나고, 누르면 물결이 퍼진다.
     마우스가 구역 안에 있거나 점이 제자리로 돌아오는 동안만 그린다. 휴대폰은 CSS 점 무늬만 보인다. */
  function dotGrid(host) {
    var M = RD.motion, sec = host.parentNode;
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    host.appendChild(cv);
    host.classList.add('is-live');
    var dark = sec.classList.contains('is-dark');
    var base = dark ? [52, 51, 110] : [200, 202, 222], hot = dark ? [142, 193, 255] : [31, 123, 216];
    var GAP = 30, R = 140, dots = [], W = 0, H = 0, dpr = 1, mx = -1e4, my = -1e4, inside = false, running = false, waves = [];
    function build() {
      var r = host.getBoundingClientRect();
      W = r.width; H = r.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      dots = [];
      var ox = (W % GAP) / 2 + GAP / 2, oy = (H % GAP) / 2 + GAP / 2;
      for (var y = oy; y < H; y += GAP) for (var x = ox; x < W; x += GAP) dots.push({ x: x, y: y, dx: 0, dy: 0, h: 0 });
      draw();
    }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i], h = d.h;
        ctx.fillStyle = h > 0.01 ? 'rgb(' + Math.round(base[0] + (hot[0] - base[0]) * h) + ',' + Math.round(base[1] + (hot[1] - base[1]) * h) + ',' + Math.round(base[2] + (hot[2] - base[2]) * h) + ')' : 'rgb(' + base.join(',') + ')';
        ctx.beginPath();
        ctx.arc(d.x + d.dx, d.y + d.dy, 1.4 + h * 2.2, 0, 6.2832);
        ctx.fill();
      }
    }
    function step(dt, now) {
      var moving = false;
      for (var w = waves.length - 1; w >= 0; w--) { waves[w].r += 700 * dt; if (waves[w].r > Math.max(W, H)) waves.splice(w, 1); }
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i], tx = 0, ty = 0, th = 0;
        var vx = d.x - mx, vy = d.y - my, dist = Math.sqrt(vx * vx + vy * vy);
        if (inside && dist < R) { var f = 1 - dist / R; th = f; tx = vx / (dist || 1) * f * 16; ty = vy / (dist || 1) * f * 16; }
        for (var k = 0; k < waves.length; k++) {
          var wv = waves[k], wx = d.x - wv.x, wy = d.y - wv.y, wd = Math.sqrt(wx * wx + wy * wy), band = 1 - Math.abs(wd - wv.r) / 60;
          if (band > 0) { var fade = 1 - wv.r / Math.max(W, H); tx += wx / (wd || 1) * band * 14 * fade; ty += wy / (wd || 1) * band * 14 * fade; th = Math.max(th, band * fade); }
        }
        var k2 = Math.min(1, dt * 9);
        d.dx += (tx - d.dx) * k2; d.dy += (ty - d.dy) * k2; d.h += (th - d.h) * k2;
        if (Math.abs(d.dx) > 0.05 || Math.abs(d.dy) > 0.05 || d.h > 0.01) moving = true;
      }
      draw();
      if (!inside && !waves.length && !moving) { running = false; return false; }
    }
    function go() { if (!running) { running = true; M.add(step); } }
    sec.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = host.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top; inside = true; go();
    }, { passive: true });
    sec.addEventListener('pointerleave', function () { inside = false; go(); });
    sec.addEventListener('pointerdown', function (e) {
      var r = host.getBoundingClientRect();
      waves.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 0 });
      if (waves.length > 4) waves.shift();
      go();
    }, { passive: true });
    var rt = 0;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(build, 150); }).observe(host);
    build();
  }

  RD.initLens = function () {
    var M = RD.motion;
    if (!M.fine) return; // 마우스 반응은 "동작 줄이기" 설정에서도 켠다 (사용자가 직접 움직일 때만 반응)
    Array.prototype.forEach.call(document.querySelectorAll('.dots'), dotGrid);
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
