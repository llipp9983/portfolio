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
    return 'matrix3d(' + m.join(',') + ')';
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
        card._shown = true;
        box.appendChild(card);
        cards.push(card);
      });
    }

    var PITCH = 196, SPEED = 50;
    var L = cards.length * PITCH;
    var offset = 0, vel = 0, dragging = false, moved = 0, downTarget = null, pid = null;
    var startX = 0, startOffset = 0, pointerX = 0, samples = [];
    var W = 0, u = 1, R = 706, H = 0, BW = 1, BH = 1, visible = true;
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
      /* 모든 카드는 가운데 카드 크기 하나로 한 번만 배치하고, 이후엔 transform 으로만 휘게 한다
         (매 프레임 크기를 바꾸면 안의 글자가 다시 줄바꿈되며 떨리고 늘어난다) */
      var g0 = RD.arcCard(0, R);
      BW = g0.w * u; BH = g0.hl * u;
      for (var i = 0; i < cards.length; i++) {
        cards[i].style.width = BW + 'px';
        cards[i].style.height = BH + 'px';
      }
    }

    function layout() {
      for (var i = 0; i < cards.length; i++) {
        var raw = i * PITCH - offset;
        var t = ((raw % L) + L) % L - L / 2;
        var g = RD.arcCard(t, R);
        var w = g.w * u, hl = g.hl * u, hr = g.hr * u;
        var x = W / 2 + g.x * u - w / 2;
        var cy = H / 2 + g.cy * u;
        var c = cards[i];
        var inView = !(x > W + 40 || x + w < -40);
        if (inView !== c._shown) {
          c._shown = inView;
          c.style.visibility = inView ? '' : 'hidden';
          if (c._video) { if (inView) RD.playPreview(c._video); else c._video.pause(); }
        }
        if (!inView) continue;
        c.style.transform = quadMatrix(BW, BH, x, cy - hl / 2, x + w, cy - hr / 2, x + w, cy + hr / 2, x, cy + hl / 2);
      }
    }

    var prev = performance.now();
    function tick(now) {
      var dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (dragging) {
        offset = startOffset - (pointerX - startX) / u; // 손가락 위치를 그대로 따른다 (프레임마다 한 번)
      } else if (visible) {
        if (Math.abs(vel) > 1) {
          offset += vel * dt;
          vel *= Math.pow(0.05, dt);
        } else {
          vel = 0;
          if (!reduce) offset += SPEED * dt;
        }
      }
      if (visible || dragging) layout();
      requestAnimationFrame(tick);
    }

    /* 끌기: 포인터 위치만 기록하고 그리기는 화면 프레임에 맞춰 한 번만 한다 */
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
    box.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.pointerType === 'mouse') e.preventDefault(); // 글자 선택·이미지 끌기 방지
      dragging = true; moved = 0; vel = 0; pid = e.pointerId;
      startX = pointerX = e.clientX; startOffset = offset;
      samples = [{ x: e.clientX, t: performance.now() }];
      downTarget = e.target.closest('.arc__card');
      try { box.setPointerCapture(pid); } catch (err) { /* 일부 브라우저 */ }
      box.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging || e.pointerId !== pid) return;
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      pointerX = e.clientX;
      var now = performance.now();
      samples.push({ x: pointerX, t: now });
      while (samples.length > 2 && now - samples[0].t > 120) samples.shift();
    });
    function release(e) {
      if (!dragging || (e && e.pointerId !== pid)) return;
      dragging = false; pid = null;
      box.classList.remove('is-dragging');
      offset = startOffset - (pointerX - startX) / u;
      /* 놓는 순간의 속도: 최근 0.1초 남짓의 평균 (이벤트 한 번의 튐을 막는다) */
      var now = performance.now(), first = samples[0];
      if (first && now - samples[samples.length - 1].t < 80 && now - first.t > 16) {
        vel = -((pointerX - first.x) / u) / ((now - first.t) / 1000);
        vel = Math.max(-2500, Math.min(2500, vel));
      } else vel = 0;
      if (e && e.type === 'pointerup' && moved < 6 && downTarget) onOpen(downTarget.dataset.full, downTarget.dataset.title, downTarget);
      downTarget = null;
    }
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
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
    var rz = 0;
    window.addEventListener('resize', function () {
      cancelAnimationFrame(rz);
      rz = requestAnimationFrame(function () { measure(); layout(); });
    });
    requestAnimationFrame(tick);
  }

  RD.initArc = initArc;
})(window.RD = window.RD || {});
