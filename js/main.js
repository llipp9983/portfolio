/* 시작점 — 그리고, 연결하고, 움직인다 */
(function (RD) {
  var C = window.CONTENT;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var toastTimer;
  RD.toast = function (msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
  };

  /* 미리보기 영상: 필요할 때 처음 불러온다 */
  RD.playPreview = function (v) {
    if (!v.src && v.dataset.src) { v.src = v.dataset.src; }
    var p = v.play();
    if (p && p.then) p.then(function () { v.parentNode.classList.add('is-previewing'); }).catch(function () { /* 자동재생 거부 */ });
  };

  function initPreviews() {
    var boxes = document.querySelectorAll('.work [data-has-preview]');
    if (fine) {
      boxes.forEach(function (box) {
        var v = box.querySelector('video.preview');
        if (!v) return;
        var hit = box.closest('.clip') || box;
        hit.addEventListener('mouseenter', function () { RD.playPreview(v); });
        hit.addEventListener('mouseleave', function () { v.pause(); box.classList.remove('is-previewing'); });
      });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var v = en.target.querySelector('video.preview');
          if (!v) return;
          if (en.isIntersecting) RD.playPreview(v); else v.pause();
        });
      }, { threshold: 0.6 });
      boxes.forEach(function (b) { io.observe(b); });
    }
  }

  function initMenu() {
    var btn = document.getElementById('menu-btn');
    var menu = document.getElementById('menu');
    function set(open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      menu.hidden = !open;
      document.body.classList.toggle('is-locked', open);
      document.getElementById('nav').classList.toggle('is-menu', open);
    }
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
  }

  /* 스크롤에 따라 내비 배경과 현재 위치 표시 */
  function initNavState() {
    var nav = document.getElementById('nav');
    var darks = Array.prototype.slice.call(document.querySelectorAll('.is-dark'));
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      var probe = nav.offsetHeight / 2;
      nav.classList.toggle('is-solid', y > 24);
      nav.classList.toggle('is-on-dark', darks.some(function (d) { var r = d.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; }));
      var mid = window.innerHeight * 0.4, cur = -1;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= mid) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle('is-current', i === cur); });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  function initCopy() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]');
      if (!b) return;
      var text = b.dataset.copy;
      var done = function () { RD.toast(b.dataset.copyMsg || '복사했습니다.'); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { RD.toast(text); });
      else {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) { RD.toast(text); }
        ta.remove();
      }
    });
  }

  /* 편집·웹디자인 분야 탭 */
  function initDesignTabs() {
    var box = document.getElementById('design-tabs');
    var grid = document.getElementById('design-track');
    if (!box || !grid) return;
    var pieces = Array.prototype.slice.call(grid.children);
    var tabs = Array.prototype.slice.call(box.querySelectorAll('.tab'));
    tabs.forEach(function (t) {
      var n = t.dataset.type === 'all' ? pieces.length : pieces.filter(function (p) { return p.dataset.type === t.dataset.type; }).length;
      if (!n) { t.hidden = true; return; }
      var c = document.createElement('span'); c.className = 'tab__n'; c.textContent = n;
      t.appendChild(c);
    });
    if (tabs.filter(function (t) { return !t.hidden; }).length < 3) box.hidden = true;
    box.addEventListener('click', function (e) {
      var t = e.target.closest('.tab');
      if (!t || t.getAttribute('aria-pressed') === 'true') return;
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
      var type = t.dataset.type;
      function apply() {
        pieces.forEach(function (p) { p.hidden = !(type === 'all' || p.dataset.type === type); });
        grid.classList.remove('is-switching');
      }
      if (RD.motion.reduce) { apply(); return; }
      grid.classList.add('is-switching');
      setTimeout(apply, 180);
    });
  }

  /* 페이지 안 링크: 부드럽게 이동하고 그 구역으로 포커스를 옮긴다 */
  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      var target = id === '#' ? null : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: RD.motion.reduce ? 'auto' : 'smooth' });
      if (id !== '#top') { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
      history.replaceState(null, '', id);
    });
  }

  /* 이력서 파일이 아직 없으면 버튼을 숨긴다 (서버에 올렸을 때만 확인 가능) */
  function checkResume() {
    if (!/^https?:$/.test(location.protocol) || !C.contact || !RD.isFilled(C.contact.resume)) return;
    fetch(C.contact.resume, { method: 'HEAD' }).then(function (r) {
      if (!r.ok) document.querySelectorAll('[data-resume]').forEach(function (n) { n.hidden = true; });
    }).catch(function () { /* 네트워크 오류는 무시 */ });
  }

  /* content.js 를 고치다 실수하면 화면 위에 알려준다 */
  function showError(msg) {
    var bar = document.createElement('div');
    bar.setAttribute('role', 'alert');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:200;background:#E1261C;color:#fff;padding:14px 20px;font:600 15px/1.5 sans-serif';
    bar.textContent = msg;
    document.body.appendChild(bar);
  }

  /* 아직 영상이 없는 항목은 공개 화면에서 숨긴다 (빈 칸은 미완성처럼 보이므로).
     주소에 ?sample 을 붙이면 임시 사진(content.js 의 sample)으로 채운 완성 모습을 볼 수 있다 */
  function applySamples() {
    var preview = /[?&]sample(=|&|$)/.test(location.search);
    C.videos = RD.list(C.videos).filter(function (v) {
      if (RD.isFilled(v.poster) || RD.isFilled(v.full)) return true;
      if (preview && v.sample) { v.poster = v.sample.poster; v.card = v.sample.card; return true; }
      return false;
    });
  }

  function start() {
    applySamples();
    RD.initArc(C, function (u, t, b) { RD.openLightbox(u, t, b); }); // 첫 화면 카드 띠를 가장 먼저
    RD.renderAll(C);
    checkResume();
    RD.initLightbox();
    RD.sound.init(document.getElementById('sound-toggle'));
    initDesignTabs();
    initAnchors();
    // 영상 작업 카드: 누르면 재생
    document.getElementById('work-grid').addEventListener('click', function (e) {
      var b = e.target.closest('.clip__thumb, .clip__play');
      if (b && !b.disabled && RD.isFilled(b.dataset.full)) RD.openLightbox(b.dataset.full, b.dataset.title, b);
    });

    var reel = document.getElementById('reel-btn');
    reel.addEventListener('click', function () { RD.openLightbox(reel.dataset.full, '쇼릴', reel); });

    initPreviews();
    initMenu();
    initNavState();
    initCopy();
    RD.initEffects();
    RD.initLens();
  }

  if (!C) {
    showError('content.js 를 읽지 못했습니다. 마지막으로 고친 부분의 따옴표나 쉼표(,)가 빠지지 않았는지 확인하세요.');
    return;
  }
  var started = false;
  function safeStart() {
    if (started) return;
    started = true;
    try { start(); }
    catch (err) {
      showError('content.js 내용에 문제가 있습니다: ' + err.message);
      if (window.console) console.error(err);
    }
  }
  // HTML 에 미리 들어 있는 첫 화면 글자를 먼저 그리고, 그다음 프레임에 나머지를 만든다 (첫 화면이 빨리 보이게)
  // (백그라운드 탭에서는 프레임이 멈추므로 시간으로도 한 번 더 부른다)
  requestAnimationFrame(function () { setTimeout(safeStart, 0); });
  setTimeout(safeStart, 400);
})(window.RD = window.RD || {});
