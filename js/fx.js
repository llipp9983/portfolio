/* 효과 두 가지 — React Bits Tools(reactbits.dev)의 Background Studio(Topography)와 Texture Lab(Halftone)을
   참고해 2D 캔버스로 가볍게 다시 만든 것. 화면에 보일 때만 움직이고, '동작 줄이기' 설정이면 멈춘다. */
(function (RD) {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---- Topography (React Bits Background Studio): 등고선 지형이 천천히 흐르고,
     PC 에서는 마우스 아래 땅이 솟고 누르면 물결이 퍼진다. WebGL 없이 2D 캔버스로 가볍게 그린다 ---- */
  function topo(box) {
    if (!box || !box.getContext) return;
    var ctx = box.getContext('2d');
    var host = box.parentNode;
    var mobile = !fine || window.innerWidth < 768;
    var COLS = mobile ? 46 : 84, ROWS = mobile ? 34 : 54, LEVELS = 13;
    var FPS = mobile ? 24 : 40, HORIZON = 0.30;
    var W = 0, H = 0, dpr = 1, t = 0, field = new Float32Array((COLS + 1) * (ROWS + 1));
    var mouse = { x: 0, z: 0, on: 0, tx: 0, tz: 0, target: 0 }, pulses = [];

    // 값 노이즈 (부드러운 보간) — 같은 시드면 항상 같은 지형
    var P = new Uint8Array(512);
    (function () { var s = 7, p = []; for (var i = 0; i < 256; i++) p[i] = i; for (i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; var j = s % (i + 1), k = p[i]; p[i] = p[j]; p[j] = k; } for (i = 0; i < 512; i++) P[i] = p[i & 255]; })();
    function vn(x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      xi &= 255; yi &= 255;
      var a = P[P[xi] + yi] / 255, b = P[P[xi + 1] + yi] / 255, c = P[P[xi] + yi + 1] / 255, d = P[P[xi + 1] + yi + 1] / 255;
      var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }
    // 화면 깊이(z: 0 먼 곳 ~ 1 가까운 곳) → 화면 좌표
    function sy(z) { return H * (HORIZON + (1 - HORIZON) * Math.pow(z, 1.5)); }
    function sc(z) { return 0.5 + 0.9 * z; }
    function sx(x, z) { return W / 2 + (x - 0.5) * W * sc(z); }

    function sample() {
      var drift = t * 0.06, i = 0;
      for (var r = 0; r <= ROWS; r++) {
        var z = r / ROWS, wz = z * 3.2 - drift;
        for (var c = 0; c <= COLS; c++, i++) {
          var x = c / COLS, wx = (x - 0.5) * 4.2 * sc(z) + 2.1;
          var h = vn(wx, wz) * 0.62 + vn(wx * 2.1 + 5.3, wz * 2.1 + 1.7) * 0.28 + vn(wx * 4.3 + 9.1, wz * 4.3) * 0.1;
          if (mouse.on > 0.01) {
            var dx = (x - mouse.x) * 1.6, dz = z - mouse.z;
            h += Math.exp(-(dx * dx + dz * dz) / 0.012) * 0.32 * mouse.on;
          }
          for (var p = 0; p < pulses.length; p++) {
            var q = pulses[p], pd = Math.sqrt(Math.pow((x - q.x) * 1.6, 2) + Math.pow(z - q.z, 2)) - q.r;
            h += Math.exp(-pd * pd / 0.0025) * 0.16 * q.a;
          }
          field[i] = h;
        }
      }
    }

    var grads = [];
    function size() {
      var r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      W = r.width; H = r.height;
      box.width = Math.round(W * dpr); box.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var g1 = ctx.createLinearGradient(0, H * HORIZON, 0, H);
      g1.addColorStop(0, 'rgba(237,237,233,0)'); g1.addColorStop(0.55, 'rgba(237,237,233,.10)'); g1.addColorStop(1, 'rgba(237,237,233,.22)');
      var g2 = ctx.createLinearGradient(0, H * HORIZON, 0, H);
      g2.addColorStop(0, 'rgba(225,38,28,0)'); g2.addColorStop(0.5, 'rgba(225,38,28,.35)'); g2.addColorStop(1, 'rgba(225,38,28,.7)');
      grads = [g1, g2];
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var lift = H * 0.16;
      for (var L = 0; L < LEVELS; L++) {
        var iso = 0.18 + L * 0.052, major = L % 4 === 2;
        ctx.strokeStyle = grads[major ? 1 : 0];
        ctx.lineWidth = major ? 1.3 : 1;
        ctx.beginPath();
        for (var r = 0; r < ROWS; r++) {
          for (var c = 0; c < COLS; c++) {
            var i0 = r * (COLS + 1) + c, a = field[i0], b = field[i0 + 1], d = field[i0 + COLS + 1], e = field[i0 + COLS + 2];
            var k = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (e > iso ? 2 : 0) | (d > iso ? 1 : 0);
            if (k === 0 || k === 15) continue;
            // 네 변에서 등고선이 지나는 점 (위, 오른쪽, 아래, 왼쪽)
            var x0 = c / COLS, x1 = (c + 1) / COLS, z0 = r / ROWS, z1 = (r + 1) / ROWS;
            var pts = [
              [x0 + (iso - a) / (b - a) * (x1 - x0), z0],
              [x1, z0 + (iso - b) / (e - b) * (z1 - z0)],
              [x0 + (iso - d) / (e - d) * (x1 - x0), z1],
              [x0, z0 + (iso - a) / (d - a) * (z1 - z0)]
            ];
            var segs = SEG[k];
            for (var s = 0; s < segs.length; s += 2) {
              var p1 = pts[segs[s]], p2 = pts[segs[s + 1]];
              ctx.moveTo(sx(p1[0], p1[1]), sy(p1[1]) - iso * lift * sc(p1[1]));
              ctx.lineTo(sx(p2[0], p2[1]), sy(p2[1]) - iso * lift * sc(p2[1]));
            }
          }
        }
        ctx.stroke();
      }
    }
    // 칸 모양(16가지)마다 이을 변 번호
    var SEG = [[], [2, 3], [1, 2], [1, 3], [0, 1], [0, 3, 1, 2], [0, 2], [0, 3], [0, 3], [0, 2], [0, 1, 2, 3], [0, 1], [1, 3], [1, 2], [2, 3], []];

    function frame(dt) {
      t += dt;
      mouse.on += (mouse.target - mouse.on) * Math.min(1, dt * 4);
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 6);
      mouse.z += (mouse.tz - mouse.z) * Math.min(1, dt * 6);
      for (var p = pulses.length - 1; p >= 0; p--) {
        pulses[p].r += dt * 0.5; pulses[p].a -= dt * 0.7;
        if (pulses[p].a <= 0) pulses.splice(p, 1);
      }
      sample(); draw();
    }

    size();
    frame(0);
    if (reduce) { window.addEventListener('resize', function () { size(); frame(0); }); return; }

    // 화면 좌표 → 지형 좌표 (sy, sx 의 역산)
    function toWorld(e) {
      var r = host.getBoundingClientRect(), y = (e.clientY - r.top) / H;
      var z = Math.pow(Math.max(0, (y - HORIZON) / (1 - HORIZON)), 1 / 1.5);
      return { x: ((e.clientX - r.left) - W / 2) / (W * sc(z)) + 0.5, z: z, ok: y > HORIZON };
    }
    if (fine) {
      host.addEventListener('pointermove', function (e) { var w = toWorld(e); mouse.tx = w.x; mouse.tz = w.z; mouse.target = w.ok ? 1 : 0; });
      host.addEventListener('pointerleave', function () { mouse.target = 0; });
      host.addEventListener('pointerdown', function (e) {
        if (e.target.closest('a, button')) return;
        var w = toWorld(e); if (!w.ok) return;
        if (pulses.length > 3) pulses.shift();
        pulses.push({ x: w.x, z: w.z, r: 0, a: 1 });
      });
    }

    var visible = false, running = false, last = 0, acc = 0, step = 1 / FPS;
    function loop(now) {
      if (!visible || document.hidden) { running = false; return; }
      var dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now; acc += dt;
      if (acc >= step) { frame(acc); acc = 0; }
      requestAnimationFrame(loop);
    }
    function start() { if (visible && !running && !document.hidden) { running = true; last = 0; requestAnimationFrame(loop); } }
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; start(); }, { rootMargin: '100px' }).observe(host);
    document.addEventListener('visibilitychange', start);
    var rz = 0, lastW = window.innerWidth;
    window.addEventListener('resize', function () {
      cancelAnimationFrame(rz);
      rz = requestAnimationFrame(function () {
        // 모바일 주소창이 접힐 때(높이만 바뀜)는 다시 그리지 않아 깜빡임을 막는다
        if (mobile && window.innerWidth === lastW && Math.abs(host.getBoundingClientRect().height - H) < 140) return;
        lastW = window.innerWidth; size(); frame(0);
      });
    });
  }

  /* ---- Halftone (React Bits Texture Lab): 사진을 망점 인쇄처럼 바꿔 보여준다.
     PC 는 마우스 둘레만 원본이 보이는 돋보기, 모바일은 스크롤하면 아래부터 원본이 드러난다 ---- */
  function halftone(fig) {
    var img = fig && fig.querySelector('img');
    if (!img || reduce) return;
    var cv = document.createElement('canvas');
    cv.className = 'ht'; cv.setAttribute('aria-hidden', 'true');
    img.insertAdjacentElement('afterend', cv);
    var off = document.createElement('canvas'), octx = off.getContext('2d', { willReadFrequently: true });
    var drawnW = 0;
    function draw() {
      var w = img.clientWidth, h = img.clientHeight;
      if (!w || !h || !img.naturalWidth || Math.abs(w - drawnW) < 2) return;
      drawnW = w;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      var ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // object-fit: cover 와 같은 부분만 잘라 작은 캔버스에 담고 밝기를 읽는다
      var sw = Math.round(w / 2), sh = Math.round(h / 2);
      off.width = sw; off.height = sh;
      var ir = img.naturalWidth / img.naturalHeight, br = w / h, cw = img.naturalWidth, ch = img.naturalHeight, cx = 0, cy = 0;
      if (ir > br) { cw = ch * br; cx = (img.naturalWidth - cw) / 2; } else { ch = cw / br; cy = (img.naturalHeight - ch) / 2; }
      octx.drawImage(img, cx, cy, cw, ch, 0, 0, sw, sh);
      var px = octx.getImageData(0, 0, sw, sh).data;
      var lo = 255, hi = 0, sum = 0, n = 0, i;
      for (i = 0; i < px.length; i += 16) { var l = px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11; if (l < lo) lo = l; if (l > hi) hi = l; sum += l; n++; }
      var span = Math.max(1, hi - lo), mean = (sum / n - lo) / span;
      // 어두운 사진은 검은 바탕에 밝은 점, 밝은 사진은 종이 바탕에 검은 점 — 망점이 화면을 뒤덮지 않게
      var inv = mean < 0.5;
      ctx.fillStyle = inv ? '#000' : '#F7F7F5'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = inv ? '#EDEDE9' : '#111';
      var cell = Math.max(6, Math.round(w / 52)), a = Math.PI / 6, ca = Math.cos(a), sa = Math.sin(a);
      var R = Math.ceil(Math.hypot(w, h) / cell) + 1, mx = w / 2, my = h / 2;
      ctx.beginPath();
      for (var gi = -R; gi <= R; gi++) {
        for (var gj = -R; gj <= R; gj++) {
          var x = mx + (gi * ca - gj * sa) * cell, y = my + (gi * sa + gj * ca) * cell;
          if (x < -cell || y < -cell || x > w + cell || y > h + cell) continue;
          var ix = Math.min(sw - 1, Math.max(0, x / 2 | 0)), iy = Math.min(sh - 1, Math.max(0, y / 2 | 0)), k = (iy * sw + ix) * 4;
          var v = ((px[k] * 0.3 + px[k + 1] * 0.59 + px[k + 2] * 0.11) - lo) / span;
          var r = cell * 0.58 * Math.pow(Math.max(0, inv ? v : 1 - v), 0.8);
          if (r < 0.4) continue;
          ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      fig.classList.add('has-ht');
    }
    if (img.complete) draw(); else img.addEventListener('load', draw);
    var rz = 0;
    window.addEventListener('resize', function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(draw); });

    if (fine) {
      // 돋보기: 들어오면 원이 커지고, 나가면 줄어든다
      var r = 0, goal = 0, mx = 0, my = 0, raf = 0;
      function tick() {
        r += (goal - r) * 0.2;
        cv.style.setProperty('--r2', r.toFixed(1) + 'px');
        cv.style.setProperty('--mx', mx + 'px'); cv.style.setProperty('--my', my + 'px');
        raf = Math.abs(goal - r) > 0.5 ? requestAnimationFrame(tick) : 0;
      }
      fig.addEventListener('pointermove', function (e) {
        var b = cv.getBoundingClientRect();
        mx = e.clientX - b.left; my = e.clientY - b.top; goal = Math.max(90, b.width * 0.28);
        if (!raf) raf = requestAnimationFrame(tick);
      });
      fig.addEventListener('pointerleave', function () { goal = 0; if (!raf) raf = requestAnimationFrame(tick); });
    } else {
      // 터치 화면: 사진을 누를 때마다 망점과 원본이 바뀐다
      fig.classList.add('ht-tap');
      fig.setAttribute('role', 'button');
      fig.setAttribute('tabindex', '0');
      fig.setAttribute('aria-pressed', 'false');
      fig.setAttribute('aria-label', '원본 사진 보기');
      function flip() {
        var on = fig.classList.toggle('is-original');
        fig.setAttribute('aria-pressed', String(on));
        fig.setAttribute('aria-label', on ? '망점 사진 보기' : '원본 사진 보기');
      }
      fig.addEventListener('click', flip);
      fig.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
    }
  }

  RD.initFx = function () {
    halftone(document.getElementById('about-photo'));
    topo(document.getElementById('contact-topo'));
  };
})(window.RD = window.RD || {});
