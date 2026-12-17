/* 기획서 넘겨 보기: 표지를 누르면 책처럼 한 장씩 넘긴다.
   - 모든 기기: StPageFlip(js/vendor/page-flip.browser.js, MIT)으로 종이가 말리며 넘어가는 효과.
     표지와 마지막 장은 단단한 표지처럼, 안쪽 장은 모서리부터 휘어 넘어간다.
     라이브러리는 책을 처음 열 때만 불러온다.
   - 모든 기기에서 한 번에 한 쪽씩 본다.
   - 휴대폰·좁은 화면: 같은 효과를 가볍게 (넘김 시간 짧게, 그림자 옅게, 모서리 미리보기 없음)
   - 라이브러리를 못 불러올 때만 가볍게 옆으로 바뀐다.
   - 다음/이전 버튼, ← → 키, Esc, 컴퓨터는 페이지를 누르거나 모서리를 끌어서, 휴대폰은 옆으로 밀어서. */
(function (RD) {
  var LIB = 'js/vendor/page-flip.browser.js';
  var box, stage, count, cap, hint, prevBtn, nextBtn, closeBtn, thumbs, spread = false;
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
    /* 위: 제목과 닫기 / 가운데: 책 / 아래: 이전 · 쪽수 · 다음, 넘기는 방법 한 줄 */
    var top = el('div', 'book__top');
    cap = el('span', 'book__title');
    closeBtn = el('button', 'book__x'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', '닫기');
    top.appendChild(cap); top.appendChild(closeBtn);
    box.appendChild(top);
    /* 위: 각 쪽으로 바로 가는 작은 그림 줄 */
    thumbs = el('nav', 'book__thumbs');
    thumbs.setAttribute('aria-label', '쪽 바로 가기');
    thumbs.addEventListener('click', function (e) {
      var b = e.target.closest('.book__thumb');
      if (b) jump(+b.dataset.i);
    });
    box.appendChild(thumbs);
    stage = el('div', 'book__stage');
    box.appendChild(stage);
    var ctrl = el('div', 'book__ctrl');
    prevBtn = el('button', 'book__arrow book__arrow--prev'); prevBtn.type = 'button'; prevBtn.setAttribute('aria-label', '이전 장');
    count = el('span', 'book__count');
    nextBtn = el('button', 'book__arrow book__arrow--next'); nextBtn.type = 'button'; nextBtn.setAttribute('aria-label', '다음 장');
    ctrl.appendChild(prevBtn); ctrl.appendChild(count); ctrl.appendChild(nextBtn);
    box.appendChild(ctrl);
    hint = el('p', 'book__hint');
    box.appendChild(hint);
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
    var n = pages.length, last = n - 1;
    /* 펼친 책: 표지(1쪽)는 혼자, 그다음부터 두 쪽씩 */
    var left = at, right = spread && at > 0 ? Math.min(at + 1, last) : at;
    if (spread && at > 0 && at % 2 === 0) { left = at - 1; right = at; }
    count.textContent = (left === right ? (left + 1) : (left + 1) + '–' + (right + 1)) + ' / ' + n;
    cap.textContent = opts.title || '';
    prevBtn.disabled = at === 0;
    nextBtn.disabled = right >= last;
    var cur = thumbs.querySelector('.is-on');
    if (cur) { cur.classList.remove('is-on'); cur.removeAttribute('aria-current'); }
    var on = thumbs.children[at];
    if (on) {
      on.classList.add('is-on'); on.setAttribute('aria-current', 'page');
      /* 지금 쪽이 줄 가운데쯤 오게 */
      thumbs.scrollTo({ left: on.offsetLeft - (thumbs.clientWidth - on.offsetWidth) / 2, behavior: box.hidden ? 'auto' : 'smooth' });
    }
    if (spread) {
      stage.classList.toggle('is-front', at === 0);                 // 표지만: 오른쪽 한 쪽 → 가운데로
      stage.classList.toggle('is-back', left === last && last % 2 === 1); // 뒤표지만: 왼쪽 한 쪽 → 가운데로
    }
  }
  function buildThumbs() {
    thumbs.innerHTML = '';
    pages.forEach(function (src, i) {
      var b = el('button', 'book__thumb');
      b.type = 'button'; b.dataset.i = i;
      b.setAttribute('aria-label', (i + 1) + '쪽으로');
      var im = el('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; im.draggable = false;
      b.appendChild(im);
      b.appendChild(el('span', null, String(i + 1)));
      thumbs.appendChild(b);
    });
  }
  function jump(i) {
    if (i === at || i < 0 || i >= pages.length) return;
    if (mode === 'flip' && pf) {
      /* 바로 옆 쪽은 넘기기, 멀리 떨어진 쪽은 한 번 넘기는 모습으로 그 쪽까지 */
      pf.flip(i, 'top');
    } else {
      at = i; setBase(i); label(); preload(i + 1);
    }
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
    /* 모든 장을 부드러운 종이로: 한 쪽 보기에서 '단단한 표지'는 말리지 않고 화면 밖으로 돌아 나가서 쓰지 않는다 */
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
      /* 컴퓨터는 두 쪽 펼침, 휴대폰은 한 쪽씩 (최소 너비를 크게 주면 한 쪽 모드, 그 칸은 CSS 에서 푼다) */
      minWidth: spread ? 200 : 4000, maxWidth: spread ? 2400 : 4800,
      minHeight: 100, maxHeight: 3000,
      usePortrait: !spread,
      showCover: spread,
      drawShadow: true,
      maxShadowOpacity: small ? 0.25 : 0.45,
      flippingTime: small ? 620 : 820,
      showPageCorners: !small,
      mobileScrollSupport: false,
      swipeDistance: 30
    });
    pf.loadFromHTML(pages.map(sheet));
    pf.on('flip', function (e) {
      at = e.data; label(); preload(at + 2); preload(at + 3);
      box.classList.add('is-used'); // 한 번 넘기면 안내 문구를 숨긴다
    });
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
    mode = 'flip'; // 운영체제의 '애니메이션 줄이기' 설정과 상관없이 항상 종이 넘김 (라이브러리를 못 불러올 때만 가볍게)
    spread = false; // 한 번에 한 쪽씩 (두 쪽 펼침 코드는 남겨 둔다)
    var pw = opts.w || 16, ph = opts.h || 9, k = spread ? 2 : 1;
    stage.style.setProperty('--ratio', (pw * k) + ' / ' + ph);
    stage.style.setProperty('--r', (pw * k / ph).toFixed(4));
    stage.classList.remove('is-front', 'is-back');
    box.classList.toggle('is-flip', mode === 'flip');
    box.classList.toggle('is-spread', spread);
    box.classList.remove('is-used');
    hint.textContent = light && light.matches ? '옆으로 밀거나 페이지를 눌러서 넘기세요' : '페이지를 누르거나 모서리를 끌어서 넘기세요';
    buildThumbs();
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
      var f = [closeBtn, thumbs.querySelector('.is-on'), prevBtn, nextBtn].filter(function (b) { return b && !b.disabled; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    } else return;
    e.stopPropagation();
  }, true);

  RD.openBook = open;
})(window.RD = window.RD || {});
