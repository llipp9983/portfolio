/* 메인 페이지 '기획부터 완성까지' 목록. 데이터는 js/projects-data.js.
   첫 작업은 넓게, 나머지는 두 칸씩 놓는다. 카드마다 거쳐 온 과정을 작은 그림 띠로 보여 준다. */
(function (RD) {
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function img(src, alt, w, h, cls) {
    var i = el('img', cls);
    i.src = src; i.alt = alt || ''; i.loading = 'lazy'; i.decoding = 'async';
    if (w) i.width = w;
    if (h) i.height = h;
    return i;
  }

  /* 과정 띠: 단계 이름과, 그림이 있는 단계는 첫 그림을 작게 */
  function trace(p, withThumbs) {
    var ol = el('ol', 'proj__trace');
    ol.setAttribute('aria-label', '작업 과정');
    var all = (p.steps || []).concat([{ name: '완성', images: [{ src: p.cover }] }]);
    ol.style.setProperty('--n', all.length);
    all.forEach(function (s) {
      var li = el('li', 'proj__step');
      var first = s.images && s.images[0];
      if (withThumbs) {
        var t = el('span', 'proj__thumb');
        if (first) t.appendChild(img(first.src, '', 96, 96));
        else if (s.swatches) { // 콘셉트 단계: 정한 색을 줄무늬로
          t.classList.add('is-swatch');
          s.swatches.forEach(function (c) { var b = el('i'); b.style.background = c.hex; t.appendChild(b); });
        } else t.classList.add('is-text');
        li.appendChild(t);
      }
      li.appendChild(el('span', 'proj__stepname', s.name));
      ol.appendChild(li);
    });
    return ol;
  }

  RD.renderProjects = function () {
    var list = document.getElementById('projects-list');
    var data = window.PROJECTS || [];
    var sec = document.getElementById('projects');
    if (!list || !sec) return;
    if (!data.length) { sec.hidden = true; return; }
    var head = sec.querySelector('.projects__head');
    if (head && RD.aiLegend && !sec.querySelector('.ai-legend')) head.appendChild(RD.aiLegend());
    var bigs = 0; // 큰 카드는 그림을 왼쪽, 오른쪽 번갈아
    data.forEach(function (p, i) {
      var lead = i === 0 || !!p.feature; // 첫 작업과 feature: true 인 작업은 크게
      var li = el('li', 'proj' + (lead ? ' is-lead' : '') + (lead && bigs++ % 2 ? ' is-flip' : ''));
      var a = el('a', 'proj__link');
      a.href = 'project.html?id=' + encodeURIComponent(p.id);

      var media = el('div', 'proj__media');
      media.style.setProperty('--ratio', p.ratio || '4 / 5');
      media.appendChild(img(p.cover, p.name + ' 완성 이미지', p.final && p.final.w, p.final && p.final.h));
      if (p.video) {
        var play = el('span', 'proj__play', '영상');
        media.appendChild(play);
      }
      if (RD.aiKind && RD.aiKind(p)) media.appendChild(RD.aiSticker(RD.aiKind(p)));
      a.appendChild(media);

      var body = el('div', 'proj__body');
      body.appendChild(el('p', 'proj__field', p.field));
      body.appendChild(el('h3', 'proj__name', p.name));
      if (p.line) body.appendChild(el('p', 'proj__line', p.line));
      if (lead && p.summary) body.appendChild(el('p', 'proj__summary', p.summary));
      body.appendChild(trace(p, lead));
      body.appendChild(el('span', 'proj__more', '기획과 제작 과정 보기'));
      a.appendChild(body);
      li.appendChild(a);
      list.appendChild(li);
    });
    if (RD.imgHover) RD.imgHover(list);
  };
})(window.RD = window.RD || {});
