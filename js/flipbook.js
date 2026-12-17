/* 기획서 넘겨 보기: 표지를 누르면 책처럼 한 장씩 넘긴다.
   - 모든 기기: StPageFlip(js/vendor/page-flip.browser.js, MIT)으로 종이가 말리며 넘어가는 효과.
     표지와 마지막 장은 단단한 표지처럼, 안쪽 장은 모서리부터 휘어 넘어간다.
     라이브러리는 책을 처음 열 때만 불러온다.
   - 휴대폰·좁은 화면: 같은 효과를 가볍게 (넘김 시간 짧게, 그림자 옅게, 모서리 미리보기 없음)
   - 움직임 줄이기 설정이거나 라이브러리를 못 불러오면 가볍게 옆으로 바뀐다.
   - 다음/이전 버튼, ← → 키, Esc, 컴퓨터는 페이지를 누르거나 모서리를 끌어서, 휴대폰은 옆으로 밀어서. */
(function (RD) {
  var LIB = 'js/vendor/page-flip.browser.js';
  var box, stage, count, cap, prevBtn, nextBtn, closeBtn;
  var pages = [], at = 0, opts = {}, returnFocus = null;
  var mode = 'light';           // 'flip' (컴퓨터) | 'light' (휴대폰, 움직임 줄이기)
  var pf = null, base = null, busy = false, libPromise = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var light = window.matchMedia && window.matchMedia('(max-width: 899px), (pointer: coarse)');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function loadLib() {
    if (window.St && window.St.PageFlip) return Promise.resolve();
    if (!libPromise) {
      libPromise = new Promise(function (ok, fail) {
        var s = document.createElement('script');
        s.src = LIB; s.async = true;
        s.onload = ok;
        s.onerror = function () { libPromise = null; fail(); };
        document.head.appendChild(s);
      });
    }
    return libPromise;
  }

  function build() {
    box = el('div', 'book');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.hidden = true;
    stage = el('div', 'book__stage');
    box.appendChild(stage);
    var bar = el('div', 'viewer__bar');
    count = el('span', 'viewer__count');
    cap = el('span', 'viewer__cap');
    bar.appendChild(count); bar.appendChild(cap);
    box.appendChild(bar);
    prevBtn = el('button', 'viewer__nav viewer__nav--prev'); prevBtn.type = 'button'; prevBtn.setAttribute('aria-label', '이전 장');
    nextBtn = el('button', 'viewer__nav viewer__nav--next'); nextBtn.type = 'button'; nextBtn.setAttribute('aria-label', '다음 장');
    closeBtn = el('button', 'viewer__close', '닫기'); closeBtn.type = 'button';
    box.appendChild(prevBtn); box.appendChild(nextBtn); box.appendChild(closeBtn);
    document.body.appendChild(box);

    prevBtn.addEventListener('click', function () { go(-1); });
    nextBtn.addEventListener('click', function () { go(1); });
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (e) {
      if (e.target === box) { close(); return; }
      /* 휴대폰 방식: 오른쪽 절반은 다음, 왼쪽 절반은 이전 (컴퓨터는 라이브러리가 처리) */
      if (mode !== 'light' || !stage.contains(e.target)) return;
      var r = stage.getBoundingClientRect();
      go(e.clientX - r.left > r.width / 2 ? 1 : -1);
    });
    var sx = 0, sy = 0;
    stage.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (mode !== 'light') return;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); go(dx < 0 ? 1 : -1); }
    });
  }

  function label() {
    count.textContent = (at + 1) + ' / ' + pages.length;
    cap.textContent = opts.title || '';
    prevBtn.disabled = at === 0;
    nextBtn.disabled = at === pages.length - 1;
  }
  function preload(i) { if (pages[i]) { var im = new Image(); im.src = pages[i]; } }
  function go(d) {
    if (mode === 'flip' && pf) {
      if (d > 0) pf.flipNext('bottom'); else pf.flipPrev('bottom');
    } else turnLight(d);
  }

  /* ---------- 컴퓨터: StPageFlip ---------- */
  function sheet(src, i) {
    var s = el('div', 'book__sheet');
    if (i === 0 || i === pages.length - 1) s.setAttribute('data-density', 'hard');
    var im = el('img');
    im.src = src; im.alt = (opts.title || '기획서') + ' ' + (i + 1) + '쪽';
    im.decoding = 'async'; im.draggable = false;
    if (i > 2) im.loading = 'lazy';
    s.appendChild(im);
    return s;
  }
  function startFlip() {
    var root = el('div', 'book__flip');
    stage.appendChild(root);
    var w = opts.w || 1536, h = opts.h || 864;
    var small = light && light.matches; // 휴대폰·좁은 화면은 가볍게
    pf = new window.St.PageFlip(root, {
      width: w, height: h,
      size: 'stretch', autoSize: false,
      minWidth: 4000, maxWidth: 4800,   // 넓은 화면에서도 두 쪽 펼침 대신 한 쪽씩 (16:9 장표). 최소 너비 칸은 CSS 에서 푼다
      minHeight: 100, maxHeight: 3000,
      usePortrait: true,
      showCover: false,
      drawShadow: true,
      maxShadowOpacity: small ? 0.25 : 0.45,
      flippingTime: small ? 620 : 820,
      showPageCorners: !small,
      mobileScrollSupport: false,
      swipeDistance: 30
    });
    pf.loadFromHTML(pages.map(sheet));
    pf.on('flip', function (e) { at = e.data; label(); preload(at + 1); preload(at + 2); });
  }

  /* ---------- 휴대폰: 가벼운 밀기 ---------- */
  function pageEl(src, cls) {
    var pg = el('div', 'book__page' + (cls ? ' ' + cls : ''));
    var im = el('img');
    im.src = src; im.alt = ''; im.decoding = 'async'; im.draggable = false;
    pg.appendChild(im);
    return pg;
  }
  function setBase(i) {
    var nb = pageEl(pages[i]);
    if (base && base.parentNode) stage.replaceChild(nb, base); else stage.appendChild(nb);
    base = nb;
  }
  function turnLight(d) {
    var to = at + d;
    if (busy || to < 0 || to >= pages.length) return;
    at = to; label(); preload(to + d);
    if (reduce && reduce.matches) { setBase(to); return; }
    busy = true;
    var incoming = pageEl(pages[to], 'is-top');
    stage.appendChild(incoming);
    var done = false;
    var end = function () {
      if (done) return; done = true;
      if (incoming.parentNode) stage.removeChild(incoming);
      setBase(to); busy = false;
    };
    var a = incoming.animate([
      { transform: 'translateX(' + (d > 0 ? 18 : -18) + '%)', opacity: 0 },
      { transform: 'none', opacity: 1 }
    ], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' });
    a.onfinish = end;
    setTimeout(end, 460); // 다른 탭으로 가서 애니메이션이 멈춰도 넘어가게
  }

  function startLight() {
    setBase(0);
  }

  function open(list, o) {
    if (!box) build();
    pages = list || []; opts = o || {}; at = 0; busy = false;
    if (!pages.length) return;
    box.setAttribute('aria-label', (opts.title || '기획서') + ' 넘겨 보기');
    teardown();
    stage.style.setProperty('--ratio', (opts.w || 16) + ' / ' + (opts.h || 9));
    mode = reduce && reduce.matches ? 'light' : 'flip';
    box.classList.toggle('is-flip', mode === 'flip');
    label(); preload(1);
    returnFocus = opts.opener || document.activeElement;
    box.hidden = false;
    document.body.classList.add('is-viewing');
    nextBtn.focus();
    if (mode === 'flip') {
      box.classList.add('is-loading');
      loadLib().then(function () {
        box.classList.remove('is-loading');
        if (!box.hidden && !pf) startFlip();
      }, function () {
        /* 불러오지 못하면 가벼운 방식으로 */
        box.classList.remove('is-loading', 'is-flip');
        mode = 'light'; startLight();
      });
    } else startLight();
  }
  function teardown() {
    if (pf) { try { pf.destroy(); } catch (e) {} pf = null; }
    stage.innerHTML = ''; base = null;
  }
  function close() {
    if (!box || box.hidden) return;
    box.hidden = true;
    teardown();
    document.body.classList.remove('is-viewing');
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (!box || box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1);
    else if (e.key === 'Tab') {
      var f = [prevBtn, nextBtn, closeBtn].filter(function (b) { return !b.disabled; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    } else return;
    e.stopPropagation();
  }, true);

  RD.openBook = open;
})(window.RD = window.RD || {});
