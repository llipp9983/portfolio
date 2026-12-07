/* 움직임 엔진: 모든 효과가 하나의 requestAnimationFrame 루프를 같이 쓴다.
   - 등록된 효과가 없거나 탭이 숨겨지면 루프를 멈춘다.
   - inView: 화면에 들어오고 나갈 때 알려 준다 (보일 때만 움직이기 위해).
   - onScroll: 스크롤 계산을 한 프레임에 한 번으로 묶는다. */
(function (RD) {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var jobs = [], raf = 0, last = 0;

  function tick(now) {
    raf = 0;
    var dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    for (var i = jobs.length - 1; i >= 0; i--) {
      if (jobs[i](dt, now) === false) jobs.splice(i, 1); // false 를 돌려주면 스스로 빠진다
    }
    if (jobs.length && !document.hidden) raf = requestAnimationFrame(tick);
    else last = 0;
  }
  function wake() { if (!raf && jobs.length && !document.hidden) raf = requestAnimationFrame(tick); }
  function add(fn) { if (jobs.indexOf(fn) < 0) jobs.push(fn); wake(); }
  function remove(fn) { var i = jobs.indexOf(fn); if (i >= 0) jobs.splice(i, 1); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { last = 0; wake(); } });

  var io = null, watchers = new Map();
  function inView(el, cb, margin) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    var key = margin || '0px';
    if (!watchers.has(key)) {
      watchers.set(key, new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { var f = en.target.__inView; if (f) f.forEach(function (g) { g(en.isIntersecting, en); }); });
      }, { rootMargin: key, threshold: [0, 0.2] }));
    }
    (el.__inView = el.__inView || []).push(cb);
    watchers.get(key).observe(el);
  }

  var scrollFns = [], ticking = false;
  function runScroll() { ticking = false; for (var i = 0; i < scrollFns.length; i++) scrollFns[i](); }
  function onScroll(fn) {
    scrollFns.push(fn);
    if (scrollFns.length === 1) {
      var go = function () { if (!ticking) { ticking = true; requestAnimationFrame(runScroll); } };
      window.addEventListener('scroll', go, { passive: true });
      window.addEventListener('resize', go, { passive: true });
    }
    fn();
  }

  RD.motion = { reduce: reduce, fine: fine, add: add, remove: remove, inView: inView, onScroll: onScroll };
})(window.RD = window.RD || {});
