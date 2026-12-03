/* 효과 모음 — React Bits(reactbits.dev)의 Count Up, Scroll Velocity, Scroll Reveal, Magnet, Spotlight Card 를
   이 사이트에 맞게 가볍게 다시 만든 것. 모두 화면에 보일 때만 움직이고, '동작 줄이기' 설정이면 멈춘다.
   마우스가 필요한 효과(Magnet, Spotlight)는 PC 에서만 켠다. */
(function (RD) {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---- Count Up: 숫자가 화면에 들어오면 0부터 올라간다 ---- */
  function parseNum(text) {
    var m = text.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m) return null;
    return { pre: m[1], num: parseFloat(m[2].replace(/,/g, '')), dec: (m[2].split('.')[1] || '').length, comma: m[2].indexOf(',') >= 0, post: m[3], text: text };
  }
  function fmt(f, v) {
    var s = f.comma
      ? v.toLocaleString('en-US', { minimumFractionDigits: f.dec, maximumFractionDigits: f.dec })
      : v.toFixed(f.dec);
    return f.pre + s + f.post;
  }
  function countUp(selector) {
    if (reduce || !('IntersectionObserver' in window)) return;
    var nodes = Array.prototype.slice.call(document.querySelectorAll(selector));
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var n = en.target, f = n._count, t0 = performance.now(), D = 1400;
        (function step(now) {
          var p = Math.min((now - t0) / D, 1), e = 1 - Math.pow(1 - p, 3);
          n.textContent = p < 1 ? fmt(f, f.num * e) : f.text;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) {
      var f = parseNum(n.textContent.trim());
      if (!f) return;
      n._count = f;
      n.style.minWidth = n.getBoundingClientRect().width + 'px'; // 숫자가 늘며 옆 글자가 밀리지 않게
      n.style.display = n.style.display || (getComputedStyle(n).display === 'inline' ? 'inline-block' : '');
      n.textContent = fmt(f, 0);
      io.observe(n);
    });
  }

  /* ---- Scroll Velocity: 흐르는 글자 띠. 스크롤 속도만큼 빨라지고, 위로 올리면 반대로 흐른다 ---- */
  function ticker(words) {
    var box = document.getElementById('ticker'), track = document.getElementById('ticker-track');
    if (!box) return;
    words = RD.list(words);
    if (!words.length) { box.hidden = true; return; }
    var group = document.createElement('div');
    group.className = 'ticker__group';
    words.forEach(function (w) {
      var s = document.createElement('span'); s.className = 'ticker__word'; s.textContent = w;
      var d = document.createElement('i'); d.className = 'ticker__dot';
      group.appendChild(s); group.appendChild(d);
    });
    track.appendChild(group);
    var gw = 1;
    function fill() {
      gw = group.getBoundingClientRect().width || 1;
      while (track.children.length < 2 || (track.children.length - 1) * gw < box.clientWidth) track.appendChild(group.cloneNode(true));
    }
    fill();
    if (reduce) return;
    var x = 0, boost = 0, last = 0, lastY = window.scrollY, visible = false, running = false;
    function loop(now) {
      if (!visible) { running = false; return; }
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      var y = window.scrollY, dy = y - lastY;
      lastY = y;
      var v = dt > 0 ? Math.max(-4000, Math.min(4000, dy / dt)) : 0;
      boost += (v * 0.12 - boost) * Math.min(1, dt * 5);
      x -= (55 + boost) * dt;
      x = x % gw; if (x > 0) x -= gw;
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
      requestAnimationFrame(loop);
    }
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !running) { running = true; last = 0; lastY = window.scrollY; requestAnimationFrame(loop); }
    }).observe(box);
    var rz = 0;
    window.addEventListener('resize', function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(fill); });
  }

  /* ---- Scroll Reveal: 문단이 스크롤에 따라 한 단어씩 진해진다 ---- */
  function scrollReveal(el) {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    if (!el || !gsap || !ST || reduce) return;
    var parts = el.textContent.split(/(\s+)/);
    el.textContent = '';
    parts.forEach(function (w) {
      if (!w) return;
      if (/^\s+$/.test(w)) { el.appendChild(document.createTextNode(w)); return; }
      var s = document.createElement('span'); s.className = 'rv'; s.textContent = w;
      el.appendChild(s);
    });
    gsap.fromTo(el.querySelectorAll('.rv'), { opacity: 0.14 }, {
      opacity: 1, ease: 'none', stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true }
    });
  }

  /* ---- Magnet: 버튼이 마우스 쪽으로 살짝 끌려온다 (PC) ---- */
  function magnet(selector) {
    if (!fine || reduce) return;
    document.querySelectorAll(selector).forEach(function (b) {
      var raf = 0, tx = 0, ty = 0;
      b.classList.add('is-magnet');
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        ty = (e.clientY - (r.top + r.height / 2)) * 0.32;
        if (!raf) raf = requestAnimationFrame(function () { raf = 0; b.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)'; });
      });
      b.addEventListener('pointerleave', function () { cancelAnimationFrame(raf); raf = 0; b.style.transform = ''; });
    });
  }

  /* ---- Spotlight: 썸네일 위에서 마우스를 따라 빛이 비친다 (PC) ---- */
  function spotlight(selector) {
    if (!fine) return;
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add('spot');
      var raf = 0, mx = 0, my = 0;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        mx = e.clientX - r.left; my = e.clientY - r.top;
        if (!raf) raf = requestAnimationFrame(function () { raf = 0; el.style.setProperty('--mx', mx + 'px'); el.style.setProperty('--my', my + 'px'); });
      });
    });
  }

  /* ---- 쇼릴 배너: 직접 만든 영상 장면이 차례로 바뀌고, 누르면 쇼릴 재생 ---- */
  function reelBanner(c, open) {
    var btn = document.getElementById('reel-banner');
    if (!btn) return;
    var r = c.reelBanner, full = c.hero && c.hero.reel && c.hero.reel.full;
    var frames = r ? RD.list(r.frames) : [];
    if (!frames.length || !RD.isFilled(full)) { btn.hidden = true; return; }
    btn.hidden = false;
    btn.setAttribute('aria-label', '쇼릴 재생 — ' + (r.title || '영상 작업 장면 모음'));
    var imgs = frames.map(function (src, i) {
      var im = document.createElement('img');
      im.className = 'reel__frame' + (i === 0 ? ' is-on' : '');
      im.alt = ''; im.decoding = 'async'; im.loading = i === 0 ? 'lazy' : 'lazy';
      im.dataset.src = src;
      if (i === 0) im.src = src;
      btn.appendChild(im);
      return im;
    });
    var body = document.createElement('span'); body.className = 'reel__body';
    var txt = document.createElement('span');
    var flag = document.createElement('span'); flag.className = 'reel__flag'; flag.textContent = '쇼릴';
    var title = document.createElement('span'); title.className = 'reel__title'; title.textContent = r.title || '영상 작업 장면 모음';
    txt.appendChild(flag); txt.appendChild(title);
    var play = document.createElement('span'); play.className = 'reel__play';
    play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>';
    body.appendChild(txt); body.appendChild(play);
    var count = document.createElement('span'); count.className = 'reel__count';
    btn.appendChild(body); btn.appendChild(count);
    var cur = 0;
    function show(i) {
      var im = imgs[i];
      if (!im.src) im.src = im.dataset.src;
      imgs[cur].classList.remove('is-on');
      im.classList.add('is-on');
      cur = i;
      count.textContent = RD.pad2(i + 1) + ' / ' + RD.pad2(imgs.length);
    }
    show(0);
    btn.addEventListener('click', function () { open(full, '쇼릴', btn); });
    if (reduce || imgs.length < 2) return;
    var timer = 0;
    new IntersectionObserver(function (e) {
      clearInterval(timer);
      if (!e[0].isIntersecting) return;
      if (!imgs[1].src) imgs[1].src = imgs[1].dataset.src; // 다음 장면 미리 받기
      timer = setInterval(function () {
        var n = (cur + 1) % imgs.length;
        var after = imgs[(n + 1) % imgs.length];
        if (!after.src) after.src = after.dataset.src;
        show(n);
      }, 2600);
    }, { threshold: 0.25 }).observe(btn);
  }

  RD.initFx = function (c, open) {
    ticker(c.ticker);
    reelBanner(c, open);
    countUp('.case__metric dd, .strength__metric b');
    scrollReveal(document.querySelector('.about__intro'));
    magnet('.hero__cta .btn, .case__more .btn, #contact-actions .btn');
    spotlight('#work .project .media');
  };
})(window.RD = window.RD || {});
