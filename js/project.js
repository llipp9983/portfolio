/* 프로젝트 상세 (project.html?id=...): 기획서 순서대로 조사, 콘셉트, 스케치, 제작, 완성을 보여 준다.
   데이터는 js/projects-data.js. 단계 모양은 그 파일 위쪽 설명을 따른다. */
(function (RD) {
  var data = window.PROJECTS || [];
  var root = document.getElementById('project');
  if (!root) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function img(src, alt, w, h, eager) {
    var i = el('img');
    i.src = src; i.alt = alt || ''; i.decoding = 'async';
    if (!eager) i.loading = 'lazy';
    if (w) i.width = w;
    if (h) i.height = h;
    return i;
  }
  function figure(f, cls) {
    var fig = el('figure', cls || 'pfig');
    if (f.w && f.h && f.h / f.w > 1.6) fig.classList.add('is-tall'); // 긴 웹 화면은 상자 안에서 내려 본다
    var pic = img(f.src, f.caption, f.w, f.h);
    { // 그림을 누르면 페이지 안 보기 창(js/viewer.js)에서 크게 본다
      var zoom = el('a', 'pfig__zoom');
      zoom.href = f.src;
      zoom.setAttribute('aria-label', (f.caption || '그림') + ' 크게 보기');
      zoom.appendChild(pic);
      fig.appendChild(zoom);
    }
    if (f.caption) fig.appendChild(el('figcaption', null, f.caption));
    return fig;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var id = new URLSearchParams(location.search).get('id');
  var index = 0;
  for (var k = 0; k < data.length; k++) if (data[k].id === id) index = k;
  var p = data[index];
  if (!p) { root.appendChild(el('p', 'pempty', '프로젝트를 찾을 수 없습니다.')); return; }
  document.title = p.name + ', 김순규';

  /* 첫 화면: 이름, 대표 문구, 요약, 기본 정보 + 완성본 */
  var hero = el('section', 'phero is-dark');
  var copy = el('div', 'phero__copy');
  var h1 = el('h1', 'phero__name', p.name);
  copy.appendChild(h1);
  if (p.line) copy.appendChild(el('p', 'phero__line', p.line));
  if (p.summary) copy.appendChild(el('p', 'phero__summary', p.summary));
  var facts = (p.facts || []).slice();
  var kind = RD.aiKind ? RD.aiKind(p) : '';
  if (kind === 'full') facts.push(['제작', 'AI 활용 (기획과 구성은 직접)']);
  if (kind === 'footage') facts.push(['자료영상', 'AI 생성 (기획, 구성, 편집은 직접)']);
  if (facts.length) {
    var dl = el('dl', 'phero__facts');
    facts.forEach(function (f) {
      var row = el('div');
      row.appendChild(el('dt', null, f[0]));
      row.appendChild(el('dd', null, f[1]));
      dl.appendChild(row);
    });
    copy.appendChild(dl);
  }
  if (p.site) {
    var go = el('a', 'btn btn--light phero__site', (p.siteLabel || '사이트 보기') + ' ↗');
    go.href = p.site; go.target = '_blank'; go.rel = 'noopener';
    copy.appendChild(go);
  }
  hero.appendChild(copy);
  /* 영상 작업은 첫 화면 오른쪽에 영상을 바로 둔다 (완성 단계에 다시 넣지 않음) */
  var yt = p.video && RD.youtubeId ? RD.youtubeId(p.video) : '';
  var art = el(yt ? 'div' : 'figure', 'phero__art' + (yt ? ' phero__video' + (p.vertical ? ' is-vertical' : '') : ''));
  if (yt) {
    hero.classList.add('has-video');
    var vf = el('iframe');
    vf.src = 'https://www.youtube-nocookie.com/embed/' + yt + '?rel=0';
    vf.title = p.name + ' 영상'; vf.allow = 'fullscreen; picture-in-picture; encrypted-media'; vf.allowFullscreen = true;
    art.appendChild(vf);
  } else {
    if (p.final && p.final.src) art.appendChild(img(p.final.src, p.name + ' 완성 이미지', p.final.w, p.final.h, true));
    art.style.setProperty('--ratio', p.ratio || '4 / 5');
  }
  if (kind) art.appendChild(RD.aiSticker(kind));
  hero.appendChild(art);
  root.appendChild(hero);

  /* PPT 같은 기획서: 과정 설명 전에 전체 장을 한눈에 (누르면 보기 창에서 넘겨 본다) */
  if (p.deck && p.deck.pages) {
    var dk = p.deck, pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var deck = el('section', 'pdeck');
    deck.setAttribute('aria-label', dk.title + ' 전체');
    deck.setAttribute('data-viewer-group', '');
    var dh = el('div', 'pdeck__head');
    var dt = el('div');
    dt.appendChild(el('h2', 'pdeck__title', dk.title + ' 한눈에 보기'));
    dt.appendChild(el('p', 'pdeck__sub', '전체 ' + dk.pages + '장. 장을 누르면 크게 넘겨 볼 수 있습니다.'));
    dh.appendChild(dt);
    var all = el('button', 'btn btn--ink pdeck__all', '처음부터 넘겨 보기');
    all.type = 'button';
    dh.appendChild(all);
    deck.appendChild(dh);
    var grid = el('ol', 'pdeck__grid');
    for (var n = 1; n <= dk.pages; n++) {
      var li = el('li', 'pdeck__item');
      var a = el('a', 'pdeck__link');
      a.href = dk.src + pad(n) + '.webp';
      a.setAttribute('aria-label', dk.title + ' ' + n + '쪽 크게 보기');
      var t = img(dk.src + pad(n) + '-s.webp', dk.title + ' ' + n + '쪽', 480, 270);
      a.appendChild(t);
      li.appendChild(a);
      li.appendChild(el('span', 'pdeck__no', pad(n)));
      grid.appendChild(li);
    }
    deck.appendChild(grid);
    all.addEventListener('click', function () { var f = grid.querySelector('img'); if (f) f.click(); });
    root.appendChild(deck);
  }

  /* 과정 단계 목록 (위에 붙어 따라오며 지금 읽는 단계를 표시) */
  var steps = (p.steps || []).concat([{ name: '완성', final: true, lead: p.finalLead }]);
  var nav = el('nav', 'psteps');
  nav.setAttribute('aria-label', '작업 과정');
  var ol = el('ol', 'psteps__list');
  steps.forEach(function (s, i) {
    var li = el('li');
    var a = el('a', 'psteps__link');
    a.href = '#step-' + (i + 1);
    a.appendChild(el('span', 'psteps__no', pad(i + 1)));
    a.appendChild(el('span', 'psteps__name', s.name));
    li.appendChild(a);
    ol.appendChild(li);
  });
  nav.appendChild(ol);
  var bar = el('span', 'psteps__bar');
  bar.setAttribute('aria-hidden', 'true');
  nav.appendChild(bar);
  root.appendChild(nav);

  /* 단계마다 한 구역 */
  steps.forEach(function (s, i) {
    var sec = el('section', 'pstep' + (s.final ? ' pstep--final' : ''));
    sec.id = 'step-' + (i + 1);
    var head = el('header', 'pstep__head');
    head.appendChild(el('span', 'pstep__no', pad(i + 1)));
    var h2 = el('h2', 'pstep__name', s.name);
    head.appendChild(h2);
    if (s.lead) head.appendChild(el('p', 'pstep__lead', s.lead));
    sec.appendChild(head);
    var body = el('div', 'pstep__body');

    if (s.final) renderFinal(body);
    else {
      if (s.quote) body.appendChild(el('p', 'pquote', s.quote));
      if (s.text) body.appendChild(el('p', 'ptext', s.text));
      if (s.flow) {
        var fl = el('ol', 'pflow');
        fl.setAttribute('aria-label', '구성 순서');
        s.flow.forEach(function (t) { fl.appendChild(el('li', null, t)); });
        body.appendChild(fl);
      }
      if (s.swatches) {
        var sw = el('ul', 'pswatch');
        sw.setAttribute('aria-label', '색');
        s.swatches.forEach(function (c) {
          var li = el('li');
          var chip = el('span', 'pswatch__chip');
          chip.style.background = c.hex;
          li.appendChild(chip);
          li.appendChild(el('b', null, c.name));
          li.appendChild(el('span', 'pswatch__hex', c.hex));
          sw.appendChild(li);
        });
        body.appendChild(sw);
      }
      var imgs = s.images || [];
      var into = body; // 분석(points)을 넣을 곳
      var g = null;
      if (s.notes && imgs.length) {
        /* 그림 + 메모 두 칸 */
        var two = el('div', 'pnotes');
        two.appendChild(figure(imgs[0], 'pfig pnotes__fig'));
        var ul = el('ul', 'pnotes__list');
        s.notes.forEach(function (t) { ul.appendChild(el('li', null, t)); });
        two.appendChild(ul);
        body.appendChild(two);
      } else if (imgs.length) {
        g = el('div', 'pfigs pfigs--' + (s.cols || Math.min(imgs.length, 3)) + (s.cols ? ' is-wide' : ''));
        imgs.forEach(function (f) { g.appendChild(figure(f)); });
        if (s.points && !s.wide) { // 참고 그림 + 분석: 그림은 왼쪽에 붙여 두고 오른쪽에서 분석을 읽는다
          into = el('div', 'pres');
          into.appendChild(g);
          body.appendChild(into);
        } else if (!(s.points && s.wide)) body.appendChild(g);
      }
      if (s.points) {
        var pts = el('dl', 'ppoints');
        s.points.forEach(function (pt) {
          var row = el('div', 'ppoints__row');
          row.appendChild(el('dt', null, pt.h));
          var dd = el('dd');
          var list = el('ul');
          pt.items.forEach(function (t) { list.appendChild(el('li', null, t)); });
          dd.appendChild(list);
          row.appendChild(dd);
          pts.appendChild(row);
        });
        into.appendChild(pts);
        if (s.wide && g) body.appendChild(g); // 분석 먼저, 그림은 아래에 넓게
      }
    }
    sec.appendChild(body);
    root.appendChild(sec);
  });

  /* 완성: 영상이면 영상, 스케치가 있으면 스케치와 겹쳐 보는 막대 */
  function renderFinal(body) {
    if (p.compare && p.final && p.final.src) {
      var wrap = el('div', 'pcompare');
      var box = el('div', 'pcompare__box');
      box.style.setProperty('--ratio', p.ratio || '4 / 5');
      box.appendChild(img(p.final.src, p.name + ' 완성본', p.final.w, p.final.h));
      var sk = el('div', 'pcompare__sketch');
      sk.appendChild(img(p.compare, p.name + ' 아이디어 스케치'));
      box.appendChild(sk);
      var handle = el('span', 'pcompare__handle');
      handle.setAttribute('aria-hidden', 'true');
      box.appendChild(handle);
      var range = el('input', 'pcompare__range');
      range.type = 'range'; range.min = 0; range.max = 100; range.value = 50;
      range.setAttribute('aria-label', '스케치와 완성본 겹쳐 보기');
      function set() { box.style.setProperty('--pos', range.value + '%'); }
      range.addEventListener('input', set);
      set();
      box.appendChild(range);
      wrap.appendChild(box);
      var legend = el('p', 'pcompare__legend');
      legend.appendChild(el('span', null, '스케치'));
      legend.appendChild(el('span', null, '완성'));
      wrap.appendChild(legend);
      body.appendChild(wrap);
    } else if (!yt && !p.gallery && p.final && p.final.src) {
      body.appendChild(figure({ src: p.final.src, caption: '', w: p.final.w, h: p.final.h }, 'pfig pfig--final'));
    }
    /* 적용 목업, 작업 이미지: 첫 장은 넓게, 나머지는 두 칸씩 */
    function shelf(title, list, even) {
      if (!list || !list.length) return;
      var mk = el('div', 'pmock');
      mk.appendChild(el('h3', 'pmock__title', title));
      var grid = el('div', 'pmock__grid' + (list.length === 1 ? ' is-one' : '') + (even ? ' is-even' : ''));
      list.forEach(function (f) { grid.appendChild(figure(f)); });
      mk.appendChild(grid);
      body.appendChild(mk);
    }
    shelf(p.galleryTitle || '작업 이미지', p.gallery, true);
    shelf('적용 목업', p.mockups);
  }

  if (p.note) root.appendChild(el('p', 'pnote', p.note));

  /* 다른 프로젝트로 */
  var foot = el('nav', 'pnext');
  foot.setAttribute('aria-label', '다른 프로젝트');
  if (data.length > 1) {
    var nx = data[(index + 1) % data.length];
    var a = el('a', 'pnext__item');
    a.href = 'project.html?id=' + encodeURIComponent(nx.id);
    a.appendChild(el('span', 'pnext__label', '다음 프로젝트'));
    a.appendChild(el('b', null, nx.name));
    foot.appendChild(a);
  }
  var back = el('a', 'btn btn--line', '프로젝트 목록으로');
  back.href = 'index.html#projects';
  foot.appendChild(back);
  root.appendChild(foot);

  /* 지금 읽는 단계 표시 */
  var links = nav.querySelectorAll('.psteps__link');
  var secs = root.querySelectorAll('.pstep');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = Array.prototype.indexOf.call(secs, e.target);
        links.forEach(function (l, j) { l.classList.toggle('is-on', j === n); l.classList.toggle('is-done', j < n); });
        nav.style.setProperty('--progress', ((n + 1) / secs.length * 100).toFixed(1) + '%');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }
})(window.RD = window.RD || {});
