/* 영상 플레이어 — mp4 는 <video>, 유튜브/비메오는 iframe */
(function (RD) {
  var box, stage, closeBtn, returnFocus = null;

  function openLightbox(full, title, opener) {
    var type = RD.sourceType(full);
    if (type === 'none') { RD.toast((title ? title + ' ' : '') + '영상은 준비 중입니다.'); return; }
    /* 파일을 더블클릭해서 연 경우 유튜브가 재생을 막으므로 새 탭으로 연다 */
    if (type !== 'file' && location.protocol === 'file:') { window.open(full, '_blank', 'noopener'); return; }
    returnFocus = opener || document.activeElement;
    stage.innerHTML = '';
    if (type === 'file') {
      var v = document.createElement('video');
      v.src = full; v.controls = true; v.autoplay = true; v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.addEventListener('error', function () {
        closeLightbox();
        RD.toast('영상 파일을 찾을 수 없습니다. content.js 의 경로를 확인하세요.');
      }, { once: true });
      stage.appendChild(v);
    } else {
      var f = document.createElement('iframe');
      f.src = RD.toEmbed(full);
      f.title = title || '영상';
      f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      f.allowFullscreen = true;
      stage.appendChild(f);
    }
    box.hidden = false;
    document.body.classList.add('is-locked');
    if (RD.lenis) RD.lenis.stop();
    RD.sound.shutter();
    closeBtn.focus();
  }

  function closeLightbox() {
    if (box.hidden) return;
    stage.innerHTML = ''; // 재생 중인 미디어 제거 = 정지
    box.hidden = true;
    document.body.classList.remove('is-locked');
    if (RD.lenis) RD.lenis.start();
    if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
  }

  function initLightbox() {
    box = document.getElementById('lightbox');
    stage = document.getElementById('lightbox-stage');
    closeBtn = document.getElementById('lightbox-close');
    closeBtn.addEventListener('click', closeLightbox);
    box.addEventListener('click', function (e) { if (e.target === box) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') closeLightbox();
    });
    /* 포커스가 플레이어 밖으로 나가면 닫기 버튼으로 되돌린다 */
    document.addEventListener('focusin', function (e) {
      if (!box.hidden && !box.contains(e.target)) closeBtn.focus();
    });
  }

  RD.openLightbox = openLightbox;
  RD.closeLightbox = closeLightbox;
  RD.initLightbox = initLightbox;
})(window.RD = window.RD || {});
