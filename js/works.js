/* 작업 전체 페이지 — 분야별 보기 + 상세 보기 (#w39 처럼 주소로 바로 열 수 있음) */
(function (RD) {
  var W = window.WORKS || [];
  var CAT = { VIDEO: '영상', WEB: '웹', EDITORIAL: '편집', BRAND: '브랜드', GRAPHIC: '그래픽', PACKAGE: '패키지' };
  var ORDER = ['VIDEO', 'WEB', 'EDITORIAL', 'BRAND', 'GRAPHIC', 'PACKAGE'];
  var grid = document.getElementById('arch-grid');
  var filters = document.getElementById('arch-filters');
  var box = document.getElementById('detail');
  var body = document.getElementById('detail-body');
  var meta = document.getElementById('detail-meta');
  var closeBtn = document.getElementById('detail-close');
  var current = -1, returnFocus = null, shown = W.slice();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function img(src, alt, eager) {
    var i = el('img');
    i.src = 'assets/works/' + src; i.alt = alt || '';
    i.loading = eager ? 'eager' : 'lazy'; i.decoding = 'async';
    return i;
  }
  function catName(c) { return CAT[c] || c; }

  document.getElementById('arch-total').textContent = W.length;
  var archHead = document.querySelector('.arch__head');
  if (archHead && RD.aiLegend) archHead.appendChild(RD.aiLegend()); // 작업을 보여 주기 전에 스티커 안내

  /* 분야 버튼 */
  function addFilter(key, label, count) {
    var b = el('button', 'chip', label + ' ' + count);
    b.type = 'button'; b.dataset.cat = key;
    b.setAttribute('aria-pressed', key === 'ALL' ? 'true' : 'false');
    filters.appendChild(b);
  }
  addFilter('ALL', '전체', W.length);
  ORDER.forEach(function (k) {
    var n = W.filter(function (w) { return w.cat === k; }).length;
    if (n) addFilter(k, catName(k), n);
  });
  function pick(k) {
    var b = filters.querySelector('.chip[data-cat="' + k + '"]');
    if (!b) return;
    filters.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    shown = k === 'ALL' ? W.slice() : W.filter(function (w) { return w.cat === k; });
    renderGrid();
  }
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    pick(b.dataset.cat);
    try { history.replaceState(null, '', b.dataset.cat === 'ALL' ? location.pathname : '?cat=' + b.dataset.cat.toLowerCase()); } catch (err) { /* 파일로 연 경우 */ }
  });

  /* 카드 목록 */
  function renderGrid() {
    grid.innerHTML = '';
    shown.forEach(function (w) {
      var li = el('li');
      var b = el('button', 'card');
      b.setAttribute('data-tilt', '');
      b.type = 'button'; b.dataset.n = w.n;
      b.setAttribute('aria-label', w.title + ' 자세히 보기');
      var fig = el('div', 'card__img imgfx'); // 그림 마우스 효과 (css/site.css .imgfx)
      fig.appendChild(img(w.thumb, ''));
      if (RD.aiKind(w)) fig.appendChild(RD.aiSticker(RD.aiKind(w)));
      var sw = el('span', 'sweep'); sw.setAttribute('aria-hidden', 'true'); fig.appendChild(sw);
      b.appendChild(fig);
      var m = el('p', 'card__meta');
      m.appendChild(el('span', null, w.n));
      m.appendChild(el('span', null, catName(w.cat)));
      b.appendChild(m);
      b.appendChild(el('h2', 'card__title', w.title));
      li.appendChild(b);
      grid.appendChild(li);
    });
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.card');
    if (b) open(b.dataset.n, b);
  });

  /* 상세 보기 */
  function indexOf(n) {
    for (var i = 0; i < shown.length; i++) if (shown[i].n === n) return i;
    return -1;
  }
  function open(n, opener) {
    var i = indexOf(n);
    if (i < 0) { shown = W.slice(); i = indexOf(n); }
    if (i < 0) return;
    current = i;
    var w = shown[i];
    if (opener) returnFocus = opener;
    meta.textContent = w.n + ' / ' + catName(w.cat);
    body.innerHTML = '';
    var head = el('header', 'detail__head');
    var h = el('h2', 'detail__title', w.title); h.id = 'detail-title';
    head.appendChild(h);
    if (w.summary && w.summary !== w.title) head.appendChild(el('p', 'detail__summary', w.summary));
    if (RD.aiKind(w)) head.appendChild(el('p', 'detail__ai', RD.aiKinds[RD.aiKind(w)].note));
    body.appendChild(head);

    if (w.video) {
      var v = el('div', 'detail__video');
      var f = el('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + w.video + '?rel=0';
      f.title = w.title; f.allow = 'fullscreen; picture-in-picture; encrypted-media'; f.allowFullscreen = true;
      f.loading = 'lazy';
      v.appendChild(f);
      body.appendChild(v);
    }
    var lines = (w.text || []).map(function (t) {
      /* 설명 첫 줄에 제목이 반복되면 떼어낸다 */
      return t.indexOf(w.title + ' ') === 0 ? t.slice(w.title.length + 1) : t;
    }).filter(function (t) { return t && t !== w.title && t !== w.summary; });
    if (lines.length) {
      var txt = el('div', 'detail__text');
      lines.forEach(function (t) {
        if (/^\S.{0,20}[:：]$/.test(t)) txt.appendChild(el('h3', null, t.replace(/[:：]$/, '')));
        else if (/^https?:\/\//.test(t) || /:\s*https?:\/\//.test(t)) {
          var url = t.match(/https?:\/\/\S+/)[0];
          var p = el('p'), a = el('a', null, url);
          a.href = url; a.target = '_blank'; a.rel = 'noopener';
          p.appendChild(document.createTextNode(t.replace(url, '')));
          p.appendChild(a); txt.appendChild(p);
        } else txt.appendChild(el('p', null, t));
      });
      body.appendChild(txt);
    }
    var imgs = el('div', 'detail__images');
    (w.images || []).forEach(function (src, k) { imgs.appendChild(img(src, w.title + ' 이미지 ' + (k + 1), k === 0)); });
    body.appendChild(imgs);

    var nav = el('nav', 'detail__nav');
    nav.setAttribute('aria-label', '다른 작업');
    if (i > 0) nav.appendChild(stepBtn(shown[i - 1], '이전 작업'));
    else nav.appendChild(el('span'));
    if (i < shown.length - 1) nav.appendChild(stepBtn(shown[i + 1], '다음 작업'));
    body.appendChild(nav);

    if (box.hidden) {
      box.hidden = false;
      document.body.classList.add('is-locked');
    }
    box.scrollTop = 0;
    if (location.hash !== '#w' + w.n) history.replaceState(null, '', '#w' + w.n);
    closeBtn.focus({ preventScroll: true });
  }
  function stepBtn(w, label) {
    var b = el('button', 'detail__step');
    b.type = 'button';
    b.appendChild(el('span', null, label));
    b.appendChild(el('b', null, w.title));
    b.addEventListener('click', function () { open(w.n); });
    return b;
  }
  function close() {
    if (box.hidden) return;
    box.hidden = true;
    body.innerHTML = '';
    document.body.classList.remove('is-locked');
    history.replaceState(null, '', location.pathname + location.search);
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
  }
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight' && current < shown.length - 1) open(shown[current + 1].n);
    if (e.key === 'ArrowLeft' && current > 0) open(shown[current - 1].n);
  });

  // works.html?cat=video 처럼 주소로 분야를 골라서 열 수 있다
  var q = location.search.match(/[?&]cat=([a-z]+)/i);
  if (q && filters.querySelector('.chip[data-cat="' + q[1].toUpperCase() + '"]')) pick(q[1].toUpperCase());
  else renderGrid();
  function fromHash() {
    var m = location.hash.match(/^#w(\d+)$/);
    if (m) {
      var b = grid.querySelector('[data-n="' + m[1] + '"]');
      open(m[1], b);
    }
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
  if (RD.initLens) RD.initLens();
})(window.RD = window.RD || {});
