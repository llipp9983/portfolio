/* 기획서 넘겨 보기: 표지를 누르면 책처럼 한 장씩 넘긴다.
   - 컴퓨터: 종이가 왼쪽 모서리를 축으로 넘어가는 효과 (3D)
   - 휴대폰·태블릿: 같은 화면, 가볍게 옆으로 밀리는 효과만 (사이트가 무거워지지 않게)
   - 움직임 줄이기 설정이면 효과 없이 바로 바뀐다.
   - 다음/이전 버튼, 책 오른쪽/왼쪽 누르기, ← → 키, Esc, 휴대폰은 옆으로 밀기. */
(function (RD) {
  var box, book, base, count, cap, prevBtn, nextBtn, closeBtn;
  var pages = [], at = 0, busy = false, returnFocus = null, opts = {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var light = window.matchMedia && window.matchMedia('(max-width: 899px), (pointer: coarse)');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function pageEl(src, cls) {
    var pg = el('div', 'book__page' + (cls ? ' ' + cls : ''));
    var im = el('img');
    im.src = src; im.alt = ''; im.decoding = 'async'; im.draggable = false;
    pg.appendChild(im);
    return pg;
  }

  function build() {
    box = el('div', 'book');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.hidden = true;
    book = el('div', 'book__stage');
    box.appendChild(book);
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

    prevBtn.addEventListener('click', function () { turn(-1); });
    nextBtn.addEventListener('click', function () { turn(1); });
    closeBtn.addEventListener('click', close);
    /* 책 밖 빈 곳은 닫기, 책 오른쪽 절반은 다음, 왼쪽 절반은 이전 */
    box.addEventListener('click', function (e) {
      if (e.target === box) { close(); return; }
      if (!book.contains(e.target)) return;
      var r = book.getBoundingClientRect();
      turn(e.clientX - r.left > r.width / 2 ? 1 : -1);
    });
    var sx = 0, sy = 0;
    book.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    book.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); turn(dx < 0 ? 1 : -1); }
    });
  }

  function label() {
    count.textContent = (at + 1) + ' / ' + pages.length;
    cap.textContent = opts.title || '';
    prevBtn.disabled = at === 0;
    nextBtn.disabled = at === pages.length - 1;
  }
  function preload(i) { if (pages[i]) { var im = new Image(); im.src = pages[i]; } }

  function setBase(i) {
    var nb = pageEl(pages[i]);
    if (base) book.replaceChild(nb, base); else book.appendChild(nb);
    base = nb;
  }

  function turn(d) {
    var to = at + d;
    if (busy || to < 0 || to >= pages.length) return;
    var from = at;
    at = to; label(); preload(to + d);
    if (reduce && reduce.matches) { setBase(to); return; }
    busy = true;
    /* 다른 탭으로 가면 애니메이션이 멈출 수 있어 시간이 지나면 끝난 것으로 처리 */
    var finished = false, timer = 0, end = null;
    var done = function () { busy = false; };
    function once(fn, ms) {
      end = function () { if (finished) return; finished = true; clearTimeout(timer); fn(); };
      timer = setTimeout(end, ms + 200);
      return end;
    }

    if (light && light.matches) {
      /* 휴대폰: 새 장이 옆에서 살짝 밀려 들어온다 (transform·opacity만) */
      var incoming = pageEl(pages[to], 'is-top');
      book.appendChild(incoming);
      var a = incoming.animate([
        { transform: 'translateX(' + (d > 0 ? 18 : -18) + '%)', opacity: 0 },
        { transform: 'none', opacity: 1 }
      ], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' });
      a.onfinish = once(function () { a.cancel(); if (incoming.parentNode) book.removeChild(incoming); setBase(to); done(); }, 260);
      return;
    }

    /* 컴퓨터: 종이 넘기기. 다음 장은 지금 장이 왼쪽으로 넘어가고, 이전 장은 왼쪽에서 넘어와 덮는다 */
    var leaf = el('div', 'book__leaf');
    var front = pageEl(pages[d > 0 ? from : to], 'book__face');
    var shade = el('div', 'book__shade');
    front.appendChild(shade);
    var back = el('div', 'book__face book__back');
    leaf.appendChild(front); leaf.appendChild(back);
    if (d > 0) setBase(to);
    book.appendChild(leaf);
    var frames = [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }];
    var shadeFrames = [{ opacity: 0 }, { opacity: .55 }];
    if (d < 0) { frames.reverse(); shadeFrames.reverse(); }
    var t = { duration: 720, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards' };
    var anim = leaf.animate(frames, t);
    shade.animate(shadeFrames, t);
    anim.onfinish = once(function () {
      if (d < 0) setBase(to);
      if (leaf.parentNode) book.removeChild(leaf);
      done();
    }, 720);
  }

  function open(list, o) {
    if (!box) build();
    pages = list || []; opts = o || {}; at = 0; busy = false;
    if (!pages.length) return;
    box.setAttribute('aria-label', (opts.title || '기획서') + ' 넘겨 보기');
    book.innerHTML = ''; base = null;
    book.style.setProperty('--ratio', (opts.w || 16) + ' / ' + (opts.h || 9));
    setBase(0); label(); preload(1);
    returnFocus = opts.opener || document.activeElement;
    box.hidden = false;
    document.body.classList.add('is-viewing');
    nextBtn.focus();
  }
  function close() {
    if (!box || box.hidden) return;
    box.hidden = true;
    book.innerHTML = ''; base = null;
    document.body.classList.remove('is-viewing');
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (!box || box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight' || e.key === 'PageDown') turn(1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') turn(-1);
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
