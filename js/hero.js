/* 첫 화면 — 편집 프로그램처럼 생긴 모니터와 타임라인.
   빨간 재생 막대를 끌거나(마우스·손가락) 방향키로 움직이면 모니터 장면과 작업 단계가 바뀐다.
   화면에 보이는 동안 처음 한 번 천천히 재생되고, 직접 만지면 그 자리에서 멈춘다. */
(function (RD) {
  function initHero(c) {
    var tl = document.getElementById('timeline-hero');
    var screen = document.getElementById('monitor-screen');
    if (!tl || !screen) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var head = document.getElementById('tl-head');
    var stageOut = document.getElementById('monitor-stage');
    var stagesBox = document.getElementById('tl-stages');
    var framesBox = document.getElementById('tl-frames');
    var marksBox = document.getElementById('tl-marks');

    var frames = RD.list(c.reelBanner && c.reelBanner.frames);
    var stages = RD.list(c.ticker);
    if (!frames.length && !stages.length) { tl.hidden = true; return; }

    /* 모니터 장면 */
    var shots = frames.map(function (src, i) {
      var im = document.createElement('img');
      im.alt = ''; im.decoding = 'async'; im.draggable = false;
      im.className = 'monitor__shot' + (i === 0 ? ' is-on' : '');
      im.dataset.src = src;
      if (i === 0) im.src = src;
      screen.appendChild(im);
      return im;
    });
    // 첫 장면이 뜬 뒤 나머지를 미리 받아 둔다 (끌 때 빈 화면이 보이지 않게)
    function warm() { shots.forEach(function (im) { if (!im.src) im.src = im.dataset.src; }); }
    if (shots[0]) { if (shots[0].complete) setTimeout(warm, 300); else shots[0].addEventListener('load', function () { setTimeout(warm, 300); }, { once: true }); }

    /* V1: 작업 단계 클립 — 글자 길이만큼 길게 */
    var clips = stages.map(function (w) {
      var s = document.createElement('span');
      s.className = 'tl__clip';
      s.style.flexGrow = String(w.length + 2);
      s.textContent = w;
      stagesBox.appendChild(s);
      return s;
    });
    if (!clips.length) stagesBox.hidden = true;

    /* V2: 장면 썸네일 */
    frames.forEach(function (src) {
      var s = document.createElement('span');
      s.className = 'tl__frame';
      s.style.backgroundImage = 'url("' + src + '")';
      framesBox.appendChild(s);
    });
    if (!frames.length) framesBox.hidden = true;

    /* 마커: 손글씨 메모 두 개를 편집 마커 코멘트로 */
    var marks = [
      { at: 0.03, text: c.hero && c.hero.noteLeft },
      { at: 0.46, text: c.hero && c.hero.noteRight }
    ].filter(function (m) { return RD.isFilled(m.text); }).map(function (m) {
      var s = document.createElement('span');
      s.className = 'tl__mark';
      s.style.left = (m.at * 100) + '%';
      s.textContent = String(m.text).replace(/\n/g, ' ');
      s.dataset.at = m.at;
      marksBox.appendChild(s);
      return s;
    });

    var p = 0, curShot = 0, curClip = -1;
    function lane() {
      var r = stagesBox.getBoundingClientRect();
      if (!r.width) r = framesBox.getBoundingClientRect();
      return r;
    }
    function set(v) {
      p = Math.max(0, Math.min(1, v));
      tl.style.setProperty('--p', p.toFixed(4));
      head.setAttribute('aria-valuenow', String(Math.round(p * 100)));
      if (shots.length) {
        var si = Math.min(shots.length - 1, Math.floor(p * shots.length));
        if (si !== curShot) {
          if (!shots[si].src) shots[si].src = shots[si].dataset.src;
          shots[curShot].classList.remove('is-on');
          shots[si].classList.add('is-on');
          curShot = si;
        }
      }
      if (clips.length) {
        var L = lane(), x = L.left + p * L.width, ci = clips.length - 1;
        for (var i = 0; i < clips.length; i++) { var b = clips[i].getBoundingClientRect(); if (x < b.right) { ci = i; break; } }
        if (ci !== curClip) {
          clips.forEach(function (k) { k.classList.remove('is-on'); });
          clips[ci].classList.add('is-on');
          curClip = ci;
          stageOut.textContent = stages[ci];
          head.setAttribute('aria-valuetext', stages[ci]);
        }
      }
      marks.forEach(function (m) { m.classList.toggle('is-on', Math.abs(p - Number(m.dataset.at) - 0.06) < 0.09); });
    }

    /* 자동 재생: 보이는 동안, 사용자가 만지기 전까지 */
    var playing = !reduce, visible = false, raf = 0, last = 0, SPEED = 1 / 18;
    function loop(now) {
      raf = 0;
      if (!playing || !visible) return;
      var dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      var n = p + dt * SPEED;
      set(n >= 1 ? 0 : n);
      raf = requestAnimationFrame(loop);
    }
    function kick() { if (playing && visible && !raf) { last = 0; raf = requestAnimationFrame(loop); } }
    function stop() { playing = false; tl.classList.add('is-touched'); }
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; kick(); }).observe(tl);

    /* 끌기 */
    var dragging = false;
    function fromEvent(e) { var L = lane(); return (e.clientX - L.left) / L.width; }
    tl.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      stop();
      dragging = true;
      tl.classList.add('is-dragging');
      tl.setPointerCapture(e.pointerId);
      set(fromEvent(e));
      head.focus({ preventScroll: true });
    });
    tl.addEventListener('pointermove', function (e) { if (dragging) set(fromEvent(e)); });
    function end() { dragging = false; tl.classList.remove('is-dragging'); }
    tl.addEventListener('pointerup', end);
    tl.addEventListener('pointercancel', end);

    /* 키보드: 단계 하나씩 */
    head.addEventListener('keydown', function (e) {
      var step = clips.length ? 1 / clips.length : 0.1, n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n = p + step;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n = p - step;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = 1;
      if (n === null) return;
      e.preventDefault(); stop(); set(n);
    });

    set(0);
    var rz = 0;
    window.addEventListener('resize', function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(function () { curClip = -1; set(p); }); });
  }
  RD.initHero = initHero;
})(window.RD = window.RD || {});
