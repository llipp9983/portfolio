/* 히어로의 곡면 영상 카드 띠 — 천천히 흐르고, 끌어서 넘길 수 있다 */
(function (RD) {
  /* 폭 W·높이 H 직사각형의 네 모서리를 (x0,y0)좌상 (x1,y1)우상 (x2,y2)우하 (x3,y3)좌하 로 옮기는 matrix3d */
  function quadMatrix(W, H, x0, y0, x1, y1, x2, y2, x3, y3) {
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
    var dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    var den = dx1 * dy2 - dx2 * dy1;
    var g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den;
    var a = x1 - x0 + g * x1, b = x3 - x0 + h * x3;
    var d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
    var m = [a / W, d / W, 0, g / W, b / H, e / H, 0, h / H, 0, 0, 1, 0, x0, y0, 0, 1];
    return 'matrix3d(' + m.map(function (n) { return +n.toFixed(6); }).join(',') + ')';
  }

  function initArc(content, onOpen) {
    var box = document.getElementById('arc');
    if (!box) return;
    var videos = Array.isArray(content.videos) ? content.videos : [];
    var copies = RD.arcCopies(videos.length);
    if (!copies) {
      box.hidden = true;
      var hint = document.querySelector('.arc__hint');
      if (hint) hint.hidden = true;
      return;
    }
    var phone = box.clientWidth < 820;
    var cards = [];
    for (var k = 0; k < copies; k++) {
      videos.forEach(function (v, i) {
        var card = document.createElement('div');
        card.className = 'arc__card';
        card.dataset.full = v.full || '';
        card.dataset.title = v.title;
        card.dataset.cursor = RD.isFilled(v.full) ? '재생' : '끌기';
        /* 휴대폰에서는 데이터를 아끼려고 띠에는 대표 이미지만 쓴다 */
        var m = RD.buildMedia({ poster: v.card || v.poster, preview: phone ? '' : v.preview, title: v.title, meta: v.category, kind: 'video', index: i + 1 });
        /* 정사각형 대표 이미지가 세로 카드에서 잘리지 않도록: 흐린 배경 + 전체 보이기 */
        var pimg = m.querySelector('img');
        if (pimg && !RD.isFilled(v.card)) {
          var bg = pimg.cloneNode(false);
          bg.className = 'media__bg'; bg.alt = ''; bg.setAttribute('aria-hidden', 'true');
          m.insertBefore(bg, pimg);
          m.classList.add('media--fit');
        }
        card.appendChild(m);
        card._video = card.querySelector('video.preview');
        card._shown = false;
        box.appendChild(card);
        cards.push(card);
      });
    }

    var PITCH = 196, SPEED = 50;
    var L = cards.length * PITCH;
    var offset = 0, vel = 0, dragging = false, moved = 0, lastX = 0, lastT = 0, downTarget = null;
    var W = 0, u = 1, R = 706, H = 0, visible = true;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function measure() {
      W = box.clientWidth;
      var mobile = W < 820;
      u = mobile ? W / 640 : W / 1440;
      R = mobile ? 330 : 706;
      if (!mobile) {
        /* 첫 화면 안에 카드 띠가 다 들어오도록 높이에 맞춰 줄인다 */
        var top = box.getBoundingClientRect().top + (window.scrollY || 0);
        var avail = window.innerHeight - top - 56;
        u = Math.min(u, Math.max(0.62, avail / 400));
      }
      H = Math.round((mobile ? 390 : 400) * u);
      box.style.height = H + 'px';
    }

    function layout() {
      for (var i = 0; i < cards.length; i++) {
        var raw = i * PITCH - offset;
        var t = ((raw % L) + L) % L - L / 2;
        var g = RD.arcCard(t, R);
        var w = g.w * u, hl = g.hl * u, hr = g.hr * u, ch = Math.max(hl, hr);
        var x = W / 2 + g.x * u - w / 2;
        var y = H / 2 + g.cy * u - ch / 2;
        var c = cards[i];
        var inView = !(x > W + 40 || x + w < -40);
        if (inView !== c._shown) {
          c._shown = inView;
          if (c._video) { if (inView) RD.playPreview(c._video); else c._video.pause(); }
        }
        if (!inView) { c.style.visibility = 'hidden'; continue; }
        c.style.visibility = '';
        c.style.width = w.toFixed(1) + 'px';
        c.style.height = ch.toFixed(1) + 'px';
        /* 직사각형 카드를 휘어진 사다리꼴에 그대로 투영한다 — 안의 글자·테두리도 같은 각도로 좁아진다 */
        c.style.transform = quadMatrix(w, ch, x, y + (ch - hl) / 2, x + w, y + (ch - hr) / 2, x + w, y + (ch + hr) / 2, x, y + (ch + hl) / 2);
      }
    }

    var prev = performance.now();
    function tick(now) {
      var dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (visible && !dragging) {
        if (Math.abs(vel) > 1) {
          offset += vel * dt;
          vel *= Math.pow(0.05, dt);
        } else {
          vel = 0;
          if (!reduce) offset += SPEED * dt;
        }
      }
      if (visible) layout();
      requestAnimationFrame(tick);
    }

    /* 끌기: 포인터를 띠에 붙잡아 두어, 커서가 띠 밖으로 나가도 끝까지 따라온다 */
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
    var pid = null;
    box.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.pointerType === 'mouse') e.preventDefault(); // 글자 선택·이미지 끌기 방지
      dragging = true; moved = 0; vel = 0; pid = e.pointerId;
      lastX = e.clientX; lastT = performance.now();
      downTarget = e.target.closest('.arc__card');
      try { box.setPointerCapture(pid); } catch (err) { /* 일부 브라우저 */ }
      box.classList.add('is-dragging');
    });
    function onMove(e) {
      if (!dragging || e.pointerId !== pid) return;
      var dx = e.clientX - lastX, now = performance.now();
      if (dx !== 0) {
        moved += Math.abs(dx);
        offset -= dx / u;
        var dtt = Math.max((now - lastT) / 1000, 0.008);
        vel = (-dx / u) / dtt;
        lastX = e.clientX; lastT = now;
        layout(); // 손을 따라 바로 그린다
      }
    }
    function release(e) {
      if (!dragging || (e && e.pointerId !== pid)) return;
      dragging = false; pid = null;
      box.classList.remove('is-dragging');
      if (performance.now() - lastT > 80) vel = 0;
      vel = Math.max(-2500, Math.min(2500, vel));
      if (e && e.type === 'pointerup' && moved < 6 && downTarget) onOpen(downTarget.dataset.full, downTarget.dataset.title, downTarget);
      downTarget = null;
    }
    box.addEventListener('pointermove', onMove);
    window.addEventListener('pointermove', onMove);
    box.addEventListener('pointerup', release);
    window.addEventListener('pointerup', release);
    box.addEventListener('pointercancel', release);
    box.addEventListener('lostpointercapture', release);

    /* 키보드: 카드 띠에 포커스 후 좌우 화살표 */
    box.tabIndex = 0;
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { vel = 900; e.preventDefault(); }
      if (e.key === 'ArrowLeft') { vel = -900; e.preventDefault(); }
    });

    /* 화면 밖이면 멈추고, 보이면 미리보기 재생 */
    var io = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      cards.forEach(function (c) {
        if (!c._video) return;
        if (visible && c._shown) RD.playPreview(c._video); else c._video.pause();
      });
    });
    io.observe(box);

    measure();
    layout();
    window.addEventListener('resize', function () { measure(); layout(); });
    requestAnimationFrame(tick);
  }

  RD.initArc = initArc;
})(window.RD = window.RD || {});
