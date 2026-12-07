/* 화면 조작 — 영상 작업 미리보기 모니터, 디자인 분야 탭, 페이지 안 이동 */
(function (RD) {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 영상 작업: PC 에서는 왼쪽 큰 모니터가 마우스를 올리거나 키보드로 고른 작업을 보여준다 */
  function initWorkMonitor(c, open) {
    var mon = document.getElementById('work-monitor');
    var list = document.getElementById('work-grid');
    if (!mon || !list) return;
    var items = Array.prototype.slice.call(list.querySelectorAll('.clip'));
    if (!items.length) { mon.hidden = true; return; }
    var videos = RD.list(c.videos);
    var shots = items.map(function (it, i) {
      var v = videos[i] || {};
      var box = document.createElement('div');
      box.className = 'work__shot' + (i === 0 ? ' is-on' : '');
      if (RD.isFilled(v.poster)) {
        var im = document.createElement('img');
        im.src = v.poster; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
        box.appendChild(im);
      }
      mon.appendChild(box);
      return box;
    });
    var cur = 0;
    function pick(i) {
      if (i === cur) return;
      shots[cur].classList.remove('is-on'); items[cur].classList.remove('is-active');
      shots[i].classList.add('is-on'); items[i].classList.add('is-active');
      cur = i;
    }
    items[0].classList.add('is-active');
    items.forEach(function (it, i) {
      it.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pick(i); });
      it.addEventListener('focusin', function () { pick(i); });
    });
    mon.addEventListener('click', function () {
      var b = items[cur].querySelector('.clip__play');
      if (b && !b.disabled) open(b.dataset.full, b.dataset.title, b);
    });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.clip__thumb, .clip__play');
      if (b) open(b.dataset.full, b.dataset.title, b);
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
    if (tabs.filter(function (t) { return !t.hidden; }).length < 3) box.hidden = true; // 한 분야뿐이면 탭이 필요 없다
    box.addEventListener('click', function (e) {
      var t = e.target.closest('.tab');
      if (!t || t.getAttribute('aria-pressed') === 'true') return;
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
      var type = t.dataset.type;
      function apply() {
        pieces.forEach(function (p) { p.hidden = !(type === 'all' || p.dataset.type === type); });
        grid.classList.remove('is-switching');
      }
      if (reduce) { apply(); return; }
      grid.classList.add('is-switching');
      setTimeout(apply, 150);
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
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      if (id !== '#top') { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
      history.replaceState(null, '', id);
    });
  }

  RD.initUI = function (c, open) {
    initWorkMonitor(c, open);
    initDesignTabs();
    initAnchors();
    // 첫 화면 등장은 한 번만 (CSS 가 .is-ready 를 보고 움직인다)
    requestAnimationFrame(function () { document.documentElement.classList.add('is-ready'); });
  };
})(window.RD = window.RD || {});
