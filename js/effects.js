/* 스크롤과 화면 등장 효과. React Bits(github.com/DavidHDev/react-bits)의
   BlurText, ScrollFloat, CountUp, ScrollReveal, ScrollVelocity, ScrollStack, AnimatedContent,
   LogoLoop, CircularText, ClickSpark 를 이 사이트에 맞게 가볍게 다시 쓴 것.
   모두 js/engine.js 의 공용 루프를 쓰고, 화면에 보일 때만 움직인다.
   '동작 줄이기' 설정이면 처음부터 마지막 모습으로 보인다. */
(function (RD) {
  var M, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  /* AnimatedContent: 블록이 화면에 들어오면 한 번 떠오른다 (CSS 가 .is-in 을 보고 움직인다) */
  function reveal() {
    var auto = '.strength, .clip, .piece, .case__metric, .case__fig, .career li, .series li, .facts, .channel__side > div, .about__photo, .contact__actions, .skills__key';
    $$(auto).forEach(function (n) { n.setAttribute('data-reveal', ''); });
    $$('[data-reveal]').forEach(function (n) {
      // 같은 줄의 형제끼리 조금씩 늦게
      var sib = n.parentNode ? Array.prototype.indexOf.call(n.parentNode.children, n) : 0;
      n.style.setProperty('--d', Math.min(sib, 6) * 70 + 'ms');
      if (M.reduce) { n.classList.add('is-in'); return; }
      M.inView(n, function (on) { if (on) n.classList.add('is-in'); }, '0px 0px -8% 0px');
    });
  }

  /* ScrollFloat: 구역 제목을 글자로 나눠 아래에서 차례로 떠오르게 */
  function splitChars(el) {
    var label = el.textContent.replace(/\s+/g, ' ').trim();
    var nodes = Array.prototype.slice.call(el.childNodes), n = 0;
    el.textContent = '';
    nodes.forEach(function (node) {
      if (node.nodeName === 'BR') { el.appendChild(document.createElement('br')); return; }
      // 단어 단위로 묶어서 줄이 단어 중간에서 끊기지 않게 한다
      node.textContent.split(/(\n| )/).forEach(function (part) {
        if (part === '\n') { el.appendChild(document.createElement('br')); return; }
        if (part === ' ') { el.appendChild(document.createTextNode(' ')); return; }
        if (!part) return;
        var word = document.createElement('span');
        word.className = 'fw';
        word.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(part, function (ch) {
          var s = document.createElement('span');
          s.className = 'fc';
          s.textContent = ch;
          s.style.setProperty('--i', n++);
          word.appendChild(s);
        });
        el.appendChild(word);
      });
    });
    el.setAttribute('aria-label', label);
  }
  function floatTitles() {
    $$('[data-fill]').forEach(function (el) {
      splitChars(el);
      if (M.reduce) { el.classList.add('is-in'); return; }
      M.inView(el, function (on) { if (on) el.classList.add('is-in'); }, '0px 0px -10% 0px');
    });
  }

  /* CountUp: 숫자가 화면에 들어오면 0부터 올라간다 */
  function countUp() {
    $$('[data-count]').forEach(function (el) {
      var p = RD.parseCount(el.textContent.trim());
      if (!p || M.reduce) return;
      var done = false;
      el.textContent = RD.formatCount(p, 0);
      M.inView(el, function (on) {
        if (!on || done) return;
        done = true;
        var t0 = performance.now(), D = 1600; // 프레임이 밀려도 정해진 시간 안에 끝나게 실제 시간으로 잰다
        M.add(function () {
          var k = clamp((performance.now() - t0) / D, 0, 1);
          el.textContent = RD.formatCount(p, easeOut(k));
          if (k >= 1) { el.classList.add('is-counted'); return false; }
        });
      });
    });
  }

  /* ScrollReveal: 문단이 스크롤에 맞춰 한 단어씩 흐린 색에서 진한 색으로 */
  function scrollWords() {
    $$('[data-words]').forEach(function (el) {
      var words = el.textContent.split(/(\s+)/);
      el.textContent = '';
      var spans = [];
      words.forEach(function (w) {
        if (/^\s+$/.test(w)) { el.appendChild(document.createTextNode(w)); return; }
        if (!w) return;
        var s = document.createElement('span');
        s.className = 'w';
        s.textContent = w;
        el.appendChild(s);
        spans.push(s);
      });
      if (M.reduce) { el.classList.add('is-read'); return; }
      var on = false, lastP = -1;
      function update() {
        if (!on) return;
        var r = el.getBoundingClientRect(), vh = window.innerHeight;
        // 문단 윗부분이 화면 아래 90% 에 닿으면 시작, 문단 아래가 화면 55% 에 오면 끝
        var p = clamp((vh * 0.9 - r.top) / (vh * 0.35 + r.height), 0, 1);
        if (Math.abs(p - lastP) < 0.004) return;
        lastP = p;
        for (var i = 0; i < spans.length; i++) spans[i].style.setProperty('--o', RD.wordLevel(i, spans.length, p));
      }
      M.inView(el, function (v) { on = v; update(); }, '10% 0px 10% 0px');
      M.onScroll(update);
    });
  }

  /* 흐르는 띠 (React Bits 의 ScrollVelocity, LogoLoop): 항상 왼쪽으로 천천히 흐른다.
     같은 내용이 두 벌 들어 있어서, 한 벌만큼 가면 처음 자리로 돌아가 끊김 없이 이어진다.
     - boost: 스크롤을 빨리 하면 잠깐 빨라진다 (키워드 띠)
     - slowOnHover: 마우스를 올리면 느려진다 (프로그램 아이콘, 인스타 게시물)
     기기의 '동작 줄이기'(윈도우의 '애니메이션 효과' 끔)가 켜져 있어도 아주 천천히는 흐른다 (빨라지는 효과만 끈다). */
  function flow(box, track, speed, opt) {
    if (!box || !track || box.hidden) return;
    opt = opt || {};
    if (M.reduce) { speed *= 0.6; opt.boost = false; }
    var x = 0, half = 0, visible = false, boost = 0, mult = 1, target = 1, lastY = window.scrollY;
    function measure() {
      var kids = track.children, n = kids.length;
      half = n > 1 ? kids[n / 2 | 0].offsetLeft - kids[0].offsetLeft : track.scrollWidth / 2;
    }
    measure();
    window.addEventListener('resize', measure, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener('load', measure);
    if (opt.boost) M.onScroll(function () {
      var y = window.scrollY, d = Math.abs(y - lastY);
      lastY = y;
      if (d > 1) boost = Math.min(boost + d * 0.9, 1400);
    });
    if (opt.slowOnHover && M.fine) {
      box.addEventListener('pointerenter', function () { target = 0.18; });
      box.addEventListener('pointerleave', function () { target = 1; });
    }
    function step(dt) {
      if (!visible) return false;
      mult += (target - mult) * Math.min(1, dt * 4);
      x -= (speed * mult + boost) * dt;
      boost *= Math.pow(0.08, dt);
      if (half > 0) while (x <= -half) x += half;
      // 키워드 띠는 빨라질수록 글자가 앞으로 기운다
      track.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)' + (opt.boost ? ' skewX(' + (-Math.min(boost / 160, 8)).toFixed(2) + 'deg)' : '');
    }
    M.inView(box, function (on) { visible = on; if (on) M.add(step); });
  }
  function flows() {
    flow(document.getElementById('marquee'), document.getElementById('marquee-track'), 55, { boost: true });
    $$('.logo-loop').forEach(function (b) { flow(b, b.querySelector('.logo-loop__track'), 32, { slowOnHover: true }); });
    $$('.feed').forEach(function (b) { flow(b, b.querySelector('.feed__track'), 30, { slowOnHover: true }); });
  }

  /* ScrollStack: 성과 사례 단계 카드가 위에 붙으며 쌓이고, 뒤로 밀린 카드는 작아진다 (PC) */
  function scrollStack() {
    var list = document.getElementById('case-steps');
    if (!list) return;
    var cards = $$('.case__step', list);
    cards.forEach(function (cd, i) { cd.style.setProperty('--n', i); });
    if (M.reduce || window.matchMedia('(max-width: 767px)').matches) { cards.forEach(function (c) { c.setAttribute('data-reveal', ''); }); return; }
    list.classList.add('is-stack');
    var on = false;
    function update() {
      if (!on) return;
      for (var i = 0; i < cards.length; i++) {
        var next = cards[i + 1];
        var covered = 0;
        if (next) {
          var a = cards[i].getBoundingClientRect(), b = next.getBoundingClientRect();
          covered = clamp((a.bottom - b.top) / a.height, 0, 1);
        }
        cards[i].style.setProperty('--cover', covered.toFixed(3));
      }
    }
    M.inView(list, function (v) { on = v; update(); }, '20% 0px 20% 0px');
    M.onScroll(update);
  }

  /* 프로그램 막대: 묶음이 화면에 들어오면 차례로 차오른다 (CSS) */
  function meters() {
    $$('.skill-group').forEach(function (g) {
      $$('.skill', g).forEach(function (row, i) { row.style.setProperty('--row', i); });
    });
  }

  /* CircularText: 카드 띠 옆에 도는 원형 글자 */
  function circularHint() {
    var hint = document.querySelector('.band__hint');
    if (!hint) return;
    var text = hint.textContent.trim();
    var id = 'circle-path';
    hint.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="' + id + '" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>' +
      '<text><textPath href="#' + id + '">' + text + ' · ' + text + ' · </textPath></text></svg>';
  }

  /* ClickSpark: 누른 자리에 작은 불꽃 (눈동자 파랑) */
  function clickSpark() {
    if (M.reduce) return;
    var cv = document.createElement('canvas');
    cv.className = 'spark';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), dpr = 1, bursts = [];
    function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
    size();
    window.addEventListener('resize', size, { passive: true });
    function step(dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (var b = bursts.length - 1; b >= 0; b--) {
        var s = bursts[b];
        s.t += dt / 0.45;
        if (s.t >= 1) { bursts.splice(b, 1); continue; }
        var e = easeOut(s.t), r0 = 8 + 26 * e, len = 10 * (1 - e);
        ctx.strokeStyle = s.color; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath();
        for (var i = 0; i < 8; i++) {
          var a = (Math.PI * 2 * i) / 8 + s.rot;
          ctx.moveTo(s.x + Math.cos(a) * r0, s.y + Math.sin(a) * r0);
          ctx.lineTo(s.x + Math.cos(a) * (r0 + len), s.y + Math.sin(a) * (r0 + len));
        }
        ctx.stroke();
      }
      if (!bursts.length) { ctx.clearRect(0, 0, innerWidth, innerHeight); return false; }
    }
    document.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      var dark = e.target.closest && e.target.closest('.is-dark');
      if (bursts.length > 12) bursts.shift();
      bursts.push({ x: e.clientX, y: e.clientY, t: 0, rot: Math.random(), color: dark ? '#8EC1FF' : '#1F7BD8' });
      M.add(step);
    }, { passive: true });
  }

  /* 그림 마우스 효과를 붙인다: 빛 줄기(.sweep)를 넣고, 기울기([data-tilt])가 없는 곳엔 마우스 위치를 받도록 붙인다.
     작업 전체 페이지는 js/works.js 가 카드마다 부른다 */
  function imgHover(root) {
    $$('.piece .media, .proj__media, .case__fig, .about__photo img, .card__img', root).forEach(function (n) {
      var box = n;
      if (n.tagName === 'IMG') { // 소개 사진: 그림만 감싼다 (설명 글은 밖에)
        if (n.parentNode.classList.contains('imgfx')) return;
        box = document.createElement('span');
        box.className = 'imgfx about__frame';
        n.parentNode.insertBefore(box, n);
        box.appendChild(n);
      }
      if (box.classList.contains('imgfx') && box.querySelector('.sweep')) return;
      box.classList.add('imgfx');
      var s = document.createElement('span');
      s.className = 'sweep';
      s.setAttribute('aria-hidden', 'true');
      box.appendChild(s);
      if (!box.closest('[data-tilt]')) (n.tagName === 'IMG' ? box : n).setAttribute('data-tilt', '');
    });
  }
  RD.imgHover = imgHover;

  RD.initEffects = function () {
    M = RD.motion;
    if (!M.reduce) document.documentElement.classList.add('fx');
    circularHint();
    floatTitles();
    scrollWords();
    reveal();
    countUp();
    flows();
    imgHover(document);
    scrollStack();
    meters();
    clickSpark();
  };
})(window.RD = window.RD || {});
