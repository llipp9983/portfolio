/* 이미지 보기 창: 그림을 누르면 새 창 대신 이 페이지 안에서 크게 본다.
   - 프로젝트 상세(project.html)의 그림·기획서 한눈에 보기, 작업 전체(works.html) 상세의 그림에 붙는다.
   - 좌우 버튼, 키보드(← → Esc), 휴대폰은 옆으로 밀어서 넘기기.
   - 그림을 누르면 원래 크기로 확대해 스크롤로 살펴보고, 다시 누르면 화면에 맞춘다. */
(function (RD) {
  var SELECTOR = '.pfig img, .detail__images img, .pdeck img';
  var box, stage, pic, cap, count, prevBtn, nextBtn, closeBtn;
  var list = [], at = 0, returnFocus = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function build() {
    box = el('div', 'viewer');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', '이미지 크게 보기');
    box.hidden = true;
    stage = el('div', 'viewer__stage');
    pic = el('img', 'viewer__img');
    pic.alt = '';
    stage.appendChild(pic);
    box.appendChild(stage);
    var bar = el('div', 'viewer__bar');
    count = el('span', 'viewer__count');
    cap = el('span', 'viewer__cap');
    bar.appendChild(count);
    bar.appendChild(cap);
    box.appendChild(bar);
    prevBtn = el('button', 'viewer__nav viewer__nav--prev');
    prevBtn.type = 'button'; prevBtn.setAttribute('aria-label', '이전 이미지');
    nextBtn = el('button', 'viewer__nav viewer__nav--next');
    nextBtn.type = 'button'; nextBtn.setAttribute('aria-label', '다음 이미지');
    closeBtn = el('button', 'viewer__close', '닫기');
    closeBtn.type = 'button';
    box.appendChild(prevBtn);
    box.appendChild(nextBtn);
    box.appendChild(closeBtn);
    document.body.appendChild(box);

    prevBtn.addEventListener('click', function () { go(-1); });
    nextBtn.addEventListener('click', function () { go(1); });
    closeBtn.addEventListener('click', close);
    /* 그림 밖 빈 곳을 누르면 닫기, 그림을 누르면 확대 전환 */
    stage.addEventListener('click', function (e) {
      if (e.target === pic) { if (!moved) toggleZoom(e); }
      else close();
    });
    /* 휴대폰: 옆으로 밀어서 넘기기 (확대 중에는 스크롤) */
    var sx = 0, sy = 0, moved = false;
    stage.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; moved = false; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (box.classList.contains('is-zoomed')) return;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { moved = true; go(dx < 0 ? 1 : -1); setTimeout(function () { moved = false; }, 350); }
    });
  }

  function show() {
    var it = list[at];
    box.classList.remove('is-zoomed');
    stage.scrollTop = 0; stage.scrollLeft = 0;
    pic.src = it.src;
    pic.alt = it.alt || '';
    cap.textContent = it.alt || '';
    count.textContent = list.length > 1 ? (at + 1) + ' / ' + list.length : '';
    prevBtn.hidden = nextBtn.hidden = list.length < 2;
  }
  function go(d) {
    if (list.length < 2) return;
    at = (at + d + list.length) % list.length;
    show();
  }
  function toggleZoom(e) {
    var zoomed = box.classList.toggle('is-zoomed');
    if (zoomed) {
      /* 누른 곳이 화면 가운데 오도록 */
      var r = pic.getBoundingClientRect();
      var fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      requestAnimationFrame(function () {
        stage.scrollLeft = pic.offsetWidth * fx - stage.clientWidth / 2;
        stage.scrollTop = pic.offsetHeight * fy - stage.clientHeight / 2;
      });
    }
  }

  function open(items, index, opener) {
    if (!box) build();
    list = items; at = index || 0;
    returnFocus = opener || document.activeElement;
    show();
    box.hidden = false;
    document.body.classList.add('is-viewing');
    closeBtn.focus();
  }
  function close() {
    if (!box || box.hidden) return;
    box.hidden = true;
    pic.removeAttribute('src');
    document.body.classList.remove('is-viewing');
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }

  /* 키보드: 보기 창이 열려 있을 때는 아래 페이지(작업 상세 창 등)로 키가 가지 않게 */
  document.addEventListener('keydown', function (e) {
    if (!box || box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'Tab') { // 창 안에서만 포커스 이동
      var f = [prevBtn, nextBtn, closeBtn].filter(function (b) { return !b.hidden; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    } else return;
    e.stopPropagation();
  }, true);

  /* 그림 누르기: 같은 묶음(상세 페이지 또는 작업 상세 창)의 그림을 차례로 넘겨 본다 */
  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest(SELECTOR);
    if (!img) return;
    var link = img.closest('a');
    if (link) e.preventDefault();
    var root = img.closest('[data-viewer-group]') || img.closest('.project, .detail') || document;
    var imgs = Array.prototype.slice.call(root.querySelectorAll(SELECTOR)).filter(function (n) {
      /* 기획서 묶음과 과정 그림은 따로 넘긴다 */
      return (n.closest('[data-viewer-group]') || null) === (img.closest('[data-viewer-group]') || null);
    });
    var items = imgs.map(function (n) {
      var a = n.closest('a.pfig__zoom, a.pdeck__link');
      return { src: a ? a.href : (n.currentSrc || n.src), alt: n.alt };
    });
    open(items, imgs.indexOf(img), link || img);
  });

  RD.viewImages = open;
})(window.RD = window.RD || {});
