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

  /* 첫 화면 3D 카드 띠: 원통 면에 붙은 카드들이 천천히 흐르고, 끌거나 밀어서 돌린다.
     카드를 누르면 그 영상이 열린다. 화면에 보일 때만 움직인다. */
  function initArc(c, onOpen) {
    var band = document.getElementById('band');
    var box = document.getElementById('band-stage');
    if (!box) return;
    var M = RD.motion;
    var reelUrl = c.hero && c.hero.reel && c.hero.reel.full;
    var items = RD.bandItems(c.videos, c.reelBanner && c.reelBanner.frames, reelUrl, 12);
    if (!items.length) { band.hidden = true; return; }

    var PITCH = 196, SPEED = 42;
    var L = items.length * PITCH;
    // 가운데 카드 (HTML 에서 미리 불러오는 이미지와 같다. scripts/stamp.cjs)
    function startT(i) { return ((i * PITCH) % L + L) % L - L / 2; }
    var center = 0;
    items.forEach(function (it, i) { if (Math.abs(startT(i)) < Math.abs(startT(center))) center = i; });
    // 글자가 그려진 카드 이미지(예: 브랜드 홍보영상)와 같은 모양을 덧입힌다: 모서리 표시, 장면 번호, 분류, 제목, 밑줄
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function overlay(it) {
      var o = document.createElement('span');
      o.className = 'band__ov';
      o.setAttribute('aria-hidden', 'true');
      var top = '<span class="band__tc"><i></i>' + (it.scene ? 'SCENE ' + pad(it.scene) : 'VIDEO') + '</span>' +
        (it.label ? '<span class="band__badge">' + it.label + '</span>' : '');
      var words = it.title.split(' ');
      var title = words.length > 1 ? words.slice(0, -1).join(' ') + '<br>' + words[words.length - 1] : it.title;
      o.innerHTML = '<span class="band__corners"></span><span class="band__top">' + top + '</span>' +
        '<span class="band__cap">' + (it.scene ? '<small>모던위생복 영상 장면</small>' : '') + '<b>' + title + '</b><em></em></span>';
      return o;
    }
    var cards = items.map(function (it, i) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'band__card';
      card.dataset.full = it.full;
      card.dataset.title = it.title;
      card.tabIndex = -1; // 키보드는 띠 전체(화살표)와 아래 영상 작업 목록으로 쓴다
      card.setAttribute('aria-label', it.title + (it.full ? ' 영상 재생' : ''));
      var im = document.createElement('img');
      im.alt = ''; im.decoding = 'async'; im.draggable = false;
      im.width = 360; im.height = 600;
      if (i === center) im.fetchPriority = 'high';
      card._src = it.src; // 화면에 보이게 될 때 layout() 에서 불러온다 (처음 화면에 보이는 카드는 곧바로)
      card.appendChild(im);
      if (!it.designed) card.appendChild(overlay(it));
      var dim = document.createElement('i'); // 가장자리 카드를 어둡게 하는 막 (opacity 만 바꿔 다시 그리지 않게 한다)
      dim.className = 'band__dim';
      card.appendChild(dim);
      card._dim = dim; card._dv = -1;
      card._shown = true;
      box.appendChild(card);
      return card;
    });

    var offset = 0, vel = 0, dragging = false, moved = 0, downTarget = null, pid = null;
    var startX = 0, startOffset = 0, pointerX = 0, samples = [];
    var W = 0, u = 1, R = 706, H = 0, BW = 1, BH = 1, visible = false;

    function measure() {
      W = box.clientWidth;
      var mobile = W < 820;
      u = mobile ? W / 640 : W / 1440;
      R = mobile ? 330 : 706;
      H = Math.round((mobile ? 390 : 420) * u);
      box.style.height = H + 'px';
      // 모든 카드는 가운데 카드 크기로 한 번만 배치하고 이후엔 transform 으로만 휜다 (떨림 방지)
      var g0 = RD.arcCard(0, R);
      BW = g0.w * u; BH = g0.hl * u;
      box.style.setProperty('--cw', BW.toFixed(1) + 'px'); // 카드 안 글자 크기 기준
      for (var i = 0; i < cards.length; i++) { cards[i].style.width = BW + 'px'; cards[i].style.height = BH + 'px'; }
    }

    function layout() {
      for (var i = 0; i < cards.length; i++) {
        var raw = i * PITCH - offset;
        var t = ((raw % L) + L) % L - L / 2;
        var g = RD.arcCard(t, R);
        var w = g.w * u, hl = g.hl * u, hr = g.hr * u;
        var x = W / 2 + g.x * u - w / 2;
        var cy = H / 2 + g.cy * u;
        var card = cards[i];
        var show = !(x > W + 40 || x + w < -40);
        if (show !== card._shown) { card._shown = show; card.style.visibility = show ? '' : 'hidden'; }
        if (!show) continue;
        if (card._src) { card.firstChild.src = card._src; card._src = null; }
        card.style.transform = quadMatrix(BW, BH, x, cy - hl / 2, x + w, cy - hr / 2, x + w, cy + hr / 2, x, cy + hl / 2);
        // 가운데에 가까울수록 밝게 (렌즈 초점)
        var dv = Math.round(Math.min(Math.abs(t) / R, 1) * 55) / 100;
        if (dv !== card._dv) { card._dv = dv; card._dim.style.opacity = dv; }
      }
    }

    function step(dt) {
      if (!visible && !dragging) return false; // 안 보이면 루프에서 빠진다
      if (dragging) offset = startOffset - (pointerX - startX) / u;
      else if (Math.abs(vel) > 1) { offset += vel * dt; vel *= Math.pow(0.05, dt); }
      else { vel = 0; if (!M.reduce) offset += SPEED * dt; else if (!dragging) { layout(); return false; } }
      layout();
    }
    function run() { M.add(step); }

    /* 끌기 (휴대폰은 가로로 밀 때만: CSS touch-action: pan-y 로 세로는 페이지 스크롤) */
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
    box.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.pointerType === 'mouse') e.preventDefault();
      dragging = true; moved = 0; vel = 0; pid = e.pointerId;
      startX = pointerX = e.clientX; startOffset = offset;
      samples = [{ x: e.clientX, t: performance.now() }];
      downTarget = e.target.closest('.band__card');
      try { box.setPointerCapture(pid); } catch (err) { /* 일부 브라우저 */ }
      band.classList.add('is-dragging', 'is-touched');
      run();
    });
    box.addEventListener('pointermove', function (e) {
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
      band.classList.remove('is-dragging');
      offset = startOffset - (pointerX - startX) / u;
      var now = performance.now(), first = samples[0];
      if (first && now - samples[samples.length - 1].t < 80 && now - first.t > 16) {
        vel = Math.max(-2500, Math.min(2500, -((pointerX - first.x) / u) / ((now - first.t) / 1000)));
      } else vel = 0;
      if (e && e.type === 'pointerup' && moved < 6 && downTarget && RD.isFilled(downTarget.dataset.full)) {
        onOpen(downTarget.dataset.full, downTarget.dataset.title, downTarget);
      }
      downTarget = null;
      run();
    }
    box.addEventListener('pointerup', release);
    box.addEventListener('pointercancel', release);
    box.addEventListener('lostpointercapture', release);

    /* 키보드: 띠에 포커스 후 좌우 화살표 */
    box.tabIndex = 0;
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { vel = 900; e.preventDefault(); run(); }
      if (e.key === 'ArrowLeft') { vel = -900; e.preventDefault(); run(); }
    });

    M.inView(box, function (on) { visible = on; if (on) run(); });
    measure(); layout();
    var rz = 0;
    window.addEventListener('resize', function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(function () { measure(); layout(); }); });
  }

  RD.initArc = initArc;
})(window.RD = window.RD || {});
