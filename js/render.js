/* content.js 의 데이터를 화면에 그립니다 */
(function (RD) {
  var filled = RD.isFilled;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }

  /* 준비 중 타일 */
  function placeholder(kind, title, meta, index) {
    var ph = el('div', 'ph ph--' + kind);
    if (kind === 'video') {
      var rec = el('span', 'ph__rec', '00:00:00:' + RD.pad2(index || 0));
      rec.setAttribute('aria-hidden', 'true');
      ph.appendChild(rec);
    }
    ph.appendChild(el('span', 'ph__note', '작업물 준비 중'));
    if (title) ph.appendChild(el('span', 'ph__title', title));
    if (meta) ph.appendChild(el('span', 'ph__meta', meta));
    return ph;
  }

  /* 이미지/미리보기 영상/준비 중 타일 중 알맞은 것을 만든다.
     파일이 없거나(빈칸) 불러오기에 실패하면(404) 준비 중 타일로 바뀐다. */
  function buildMedia(opt) {
    var box = el('div', 'media');
    var kind = opt.kind || 'video';
    function fallback() {
      box.innerHTML = '';
      box.appendChild(placeholder(kind, opt.title, opt.meta, opt.index));
      box.classList.add('is-placeholder');
    }
    if (!filled(opt.poster) && !filled(opt.preview)) { fallback(); return box; }

    if (filled(opt.poster)) {
      var img = el('img');
      img.alt = opt.alt || opt.title || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      img.src = opt.poster;
      img.addEventListener('error', fallback, { once: true });
      box.appendChild(img);
    }
    if (filled(opt.preview)) {
      /* 대표 이미지가 없으면 준비 중 타일을 바탕에 깔고, 파일이 있는지 바로 확인한다 */
      if (!filled(opt.poster)) box.appendChild(placeholder(kind, opt.title, opt.meta, opt.index));
      var v = el('video', 'preview');
      v.muted = true; v.loop = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.preload = filled(opt.poster) ? 'none' : 'metadata';
      v.dataset.src = opt.preview;
      if (!filled(opt.poster)) v.src = opt.preview;
      v.setAttribute('aria-hidden', 'true');
      v.addEventListener('error', function () { if (!filled(opt.poster)) fallback(); else v.remove(); }, { once: true });
      box.appendChild(v);
      box.dataset.hasPreview = '1';
    }
    return box;
  }

  function bindText(c) {
    document.querySelectorAll('[data-bind]').forEach(function (n) {
      var v = get(c, n.dataset.bind);
      if (v != null) n.textContent = v;
    });
    document.querySelectorAll('[data-bind-href]').forEach(function (n) {
      var v = get(c, n.dataset.bindHref);
      if (filled(v)) n.href = v;
    });
    document.querySelectorAll('[data-resume]').forEach(function (n) {
      if (filled(c.contact.resume)) n.href = c.contact.resume;
      else n.hidden = true;
    });
  }

  function renderHero(c) {
    var h = document.getElementById('hero-title');
    h.innerHTML = '';
    c.hero.headline.split('\n').forEach(function (line) {
      var outer = el('span', 'line');
      outer.appendChild(el('span', null, line));
      h.appendChild(outer);
    });
    var mt = document.getElementById('monitor-title');
    if (mt) mt.textContent = (c.reelBanner && c.reelBanner.title) || '';
    var reelBtn = document.getElementById('reel-btn');
    if (filled(c.hero && c.hero.reel && c.hero.reel.full)) {
      reelBtn.hidden = false;
      reelBtn.dataset.full = c.hero.reel.full;
    }
  }

  function renderStrengths(c) {
    var list = document.getElementById('strengths-list');
    RD.list(c.strengths).forEach(function (s, i) {
      var li = el('li', 'strength' + (i === 0 ? ' is-lead' : ''));
      var left = el('div');
      left.appendChild(el('h3', 'strength__title', s.title));
      var right = el('div');
      right.appendChild(el('p', 'strength__desc', s.desc));
      if (s.metric && filled(s.metric.value)) {
        var m = el('p', 'strength__metric');
        m.appendChild(el('b', null, s.metric.value));
        m.appendChild(el('span', null, s.metric.label));
        right.appendChild(m);
      }
      li.appendChild(left); li.appendChild(right);
      list.appendChild(li);
    });
  }

  function playIcon() {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 16 18');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<path d="M0 0l16 9-16 9z" fill="currentColor"/>';
    return s;
  }

  function renderVideos(c) {
    var grid = document.getElementById('work-grid');
    RD.list(c.videos).forEach(function (v, i) {
      var has = filled(v.full);
      var art = el('article', 'clip');
      art.dataset.index = i;
      var thumb = el('button', 'clip__thumb');
      thumb.type = 'button';
      thumb.dataset.full = v.full || '';
      thumb.dataset.title = v.title;
      thumb.setAttribute('aria-label', v.title + (has ? ' 영상 재생' : ', 영상 준비 중'));
      thumb.appendChild(buildMedia({ poster: v.poster, preview: v.preview, title: v.category, alt: v.title, kind: 'video', index: i + 1 }));
      art.appendChild(thumb);

      var body = el('div', 'clip__body');
      var head = el('div', 'clip__head');
      head.appendChild(el('h3', 'clip__title', v.title));
      head.appendChild(el('span', 'clip__meta', v.category + ', ' + v.year));
      body.appendChild(head);
      body.appendChild(el('p', 'clip__intent', v.intent));
      var dl = el('dl', 'clip__facts');
      dl.appendChild(el('dt', null, '역할'));
      dl.appendChild(el('dd', null, RD.list(v.role).join(', ')));
      dl.appendChild(el('dt', null, '도구'));
      dl.appendChild(el('dd', null, RD.list(v.tools).join(', ')));
      body.appendChild(dl);
      var play = el('button', 'clip__play');
      play.type = 'button';
      play.dataset.full = v.full || '';
      play.dataset.title = v.title;
      play.appendChild(playIcon());
      play.appendChild(document.createTextNode(has ? '영상 재생' : '영상 준비 중'));
      if (!has) play.disabled = true;
      body.appendChild(play);
      art.appendChild(body);
      grid.appendChild(art);
    });
  }

  function renderDesign(c) {
    var arch = document.getElementById('design-archive');
    if (c.designArchive && filled(c.designArchive.url)) {
      arch.href = c.designArchive.url;
      if (/^https?:/.test(c.designArchive.url)) { arch.target = '_blank'; arch.rel = 'noopener'; }
      arch.textContent = c.designArchive.label || '전체 작업 보기';
      arch.hidden = false;
    }
    var track = document.getElementById('design-track');
    RD.list(c.design).forEach(function (d) {
      var web = d.type === 'Web';
      var li = el('li', 'piece');
      li.dataset.type = web ? 'Web' : 'Editorial';
      var media = buildMedia({ poster: d.image, kind: 'print', alt: d.title });
      var wrap = media;
      if (filled(d.link)) {
        wrap = el('a');
        wrap.href = d.link;
        if (/^https?:/.test(d.link)) { wrap.target = '_blank'; wrap.rel = 'noopener'; }
        wrap.appendChild(media);
      }
      li.appendChild(wrap);
      var cap = el('p', 'piece__cap');
      cap.appendChild(el('span', null, d.title));
      cap.appendChild(el('span', null, web ? '웹디자인' : '편집디자인'));
      li.appendChild(cap);
      track.appendChild(li);
    });
  }

  function renderAbout(c) {
    var ph = c.about && c.about.photo, fig = document.getElementById('about-photo');
    if (fig && ph && filled(ph.src)) {
      var im = el('img');
      im.src = ph.src; im.alt = ph.alt || ''; im.loading = 'lazy'; im.decoding = 'async';
      fig.appendChild(im);
      if (ph.sample) fig.appendChild(el('figcaption', null, '예시 사진'));
      fig.hidden = false;
      fig.parentNode.classList.add('has-photo');
    }
    var tl = document.getElementById('timeline');
    var rows = RD.list(c.about && c.about.timeline).filter(function (t) { return filled(t.period) || filled(t.text); });
    if (!rows.length) {
      var li = el('li');
      li.className = 'is-empty-row';
      li.appendChild(el('span', 'is-empty', '경력 내용은 이력서 PDF에 정리되어 있습니다.'));
      tl.appendChild(li);
    } else {
      rows.forEach(function (t) {
        var li = el('li');
        li.appendChild(el('time', null, t.period));
        var body = el('div', 'timeline__body');
        body.appendChild(el('b', null, t.text));
        if (filled(t.role)) body.appendChild(el('span', 'timeline__role', t.role));
        if (filled(t.desc)) body.appendChild(el('p', 'timeline__desc', t.desc));
        li.appendChild(body);
        tl.appendChild(li);
      });
    }
    var facts = document.getElementById('facts');
    RD.list(c.about && c.about.facts).forEach(function (f) {
      if (!filled(f.value)) return;
      facts.appendChild(el('dt', null, f.label));
      facts.appendChild(el('dd', null, f.value));
    });
  }

  /* 다루는 프로그램 — 숙련도 3단계를 칸 수로 보여주는 막대 그래프 */
  function meter(level, max) {
    var m = el('span', 'meter');
    for (var k = 1; k <= max; k++) m.appendChild(el('i', k <= level ? 'is-on' : null));
    m.setAttribute('aria-hidden', 'true');
    return m;
  }
  function renderSkills(c) {
    var sec = document.getElementById('skills');
    if (!sec) return;
    var tools = RD.list(c.tools).filter(function (t) { return t && filled(t.name); });
    if (!tools.length) { sec.hidden = true; document.querySelectorAll('a[href="#skills"]').forEach(function (a) { a.hidden = true; }); return; }
    var levels = RD.list(c.toolLevels), max = 3, names = {};
    levels.forEach(function (l) { names[l.level] = l.name; max = Math.max(max, l.level); });

    var key = document.getElementById('skills-key');
    levels.slice().sort(function (a, b) { return b.level - a.level; }).forEach(function (l) {
      var row = el('div', 'skills__key-row');
      var dt = el('dt');
      dt.appendChild(meter(l.level, max));
      dt.appendChild(el('b', null, l.name));
      row.appendChild(dt);
      row.appendChild(el('dd', null, l.desc));
      key.appendChild(row);
    });

    var box = document.getElementById('skills-groups'), groups = [];
    tools.forEach(function (t) {
      var g = t.group || '기타', found = null;
      groups.forEach(function (x) { if (x.name === g) found = x; });
      if (!found) { found = { name: g, items: [] }; groups.push(found); }
      found.items.push(t);
    });
    groups.forEach(function (g) {
      var wrap = el('div', 'skill-group');
      wrap.appendChild(el('h3', 'label', g.name));
      var ul = el('ul', 'skill-list');
      g.items.forEach(function (t) {
        var lv = Number(t.level) || 1;
        var li = el('li', 'skill');
        var nm = el('span', 'skill__name');
        var icons = [].concat(t.icon || []).filter(filled);
        if (icons.length) {
          var ic = el('span', 'skill__icons');
          ic.setAttribute('aria-hidden', 'true');
          icons.forEach(function (src) {
            var im = document.createElement('img');
            im.src = src; im.alt = ''; im.width = 24; im.height = 24;
            im.loading = 'lazy'; im.decoding = 'async';
            ic.appendChild(im);
          });
          nm.appendChild(ic);
        }
        nm.appendChild(document.createTextNode(t.name));
        li.appendChild(nm);
        li.appendChild(meter(lv, max));
        var lab = el('span', 'skill__level', names[lv] || '');
        li.appendChild(lab);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      box.appendChild(wrap);
    });
  }

  function renderContact(c) {
    var box = document.getElementById('contact-actions');
    var ct = c.contact;
    if (filled(ct.phone)) {
      var tel = el('a', 'contact__email', ct.phone);
      tel.href = 'tel:' + String(ct.phone).replace(/[^0-9+]/g, '');
      box.appendChild(tel);
    }
    if (filled(ct.email)) {
      var a = el('a', 'contact__email', ct.email);
      a.href = 'mailto:' + ct.email;
      box.appendChild(a);
      var copy = el('button', 'btn btn--line', '이메일 복사');
      copy.type = 'button';
      copy.dataset.copy = ct.email;
      box.appendChild(copy);
    }
    if (filled(ct.resume)) {
      var r = el('a', 'btn btn--ink', '이력서 PDF 받기');
      r.href = ct.resume; r.setAttribute('download', ''); r.setAttribute('data-resume', '');
      box.appendChild(r);
    }
    var ig = el('a', 'btn btn--line', '인스타그램');
    ig.href = ct.instagram; ig.target = '_blank'; ig.rel = 'noopener';
    box.appendChild(ig);
  }

  /* 직접 운영하는 브랜드 계정 */
  function renderChannel(c) {
    var ch = c.channel;
    var section = document.getElementById('channel');
    if (!ch || !filled(ch.url)) { section.hidden = true; return; }
    var series = document.getElementById('channel-series');
    RD.list(ch.series).forEach(function (s) {
      var li = el('li');
      li.appendChild(el('b', null, s.name));
      li.appendChild(el('span', null, s.desc));
      series.appendChild(li);
    });
    var skills = document.getElementById('channel-skills');
    RD.list(ch.skills).forEach(function (t) { skills.appendChild(el('li', null, t)); });
    var imgs = RD.list(ch.images);
    if (imgs.length) {
      var grid = document.getElementById('channel-grid');
      imgs.slice(0, 6).forEach(function (it) {
        /* 'assets/insta/a.jpg' 처럼 글자만 적어도, { image, link, alt } 로 적어도 된다 */
        if (typeof it === 'string') it = { image: it };
        if (!filled(it.image)) return;
        var a = el('a');
        a.href = filled(it.link) ? it.link : ch.url; a.target = '_blank'; a.rel = 'noopener';
        a.setAttribute('aria-label', (it.alt || '인스타그램 게시물') + ', 인스타그램에서 보기');
        a.appendChild(buildMedia({ poster: it.image, kind: 'plain', alt: it.alt || (ch.name || '') + ' 게시물' }));
        grid.appendChild(a);
      });
      grid.hidden = false;
    }
  }

  /* 성과 사례 — 내용이 없으면 구역째 숨긴다 */
  function renderCase(c) {
    var cs = c.caseStudy, sec = document.getElementById('case');
    if (!sec) return;
    if (!cs || !RD.list(cs.metrics).length) {
      sec.hidden = true;
      document.querySelectorAll('a[href="#case"]').forEach(function (a) { a.hidden = true; });
      return;
    }
    var dl = document.getElementById('case-metrics');
    RD.list(cs.metrics).forEach(function (m) {
      var d = el('div', 'case__metric' + (dl.children.length === 0 ? ' is-lead' : ''));
      d.appendChild(el('dt', null, m.label));
      d.appendChild(el('dd', null, m.value));
      dl.appendChild(d);
    });
    var figs = document.getElementById('case-figs');
    RD.list(cs.images).forEach(function (im) {
      if (!filled(im.src)) return;
      var f = el('figure', 'case__fig');
      var i = el('img');
      i.src = im.src; i.alt = im.alt || ''; i.loading = 'lazy'; i.decoding = 'async';
      f.appendChild(i);
      figs.appendChild(f);
    });
    var ol = document.getElementById('case-steps');
    RD.list(cs.steps).forEach(function (s) {
      var li = el('li', 'case__step');
      li.appendChild(el('b', null, s.title));
      if (filled(s.desc)) li.appendChild(el('p', null, s.desc));
      ol.appendChild(li);
    });
    var a = document.getElementById('case-link');
    if (cs.link && filled(cs.link.url)) { a.href = cs.link.url; a.textContent = cs.link.label || '자세히 보기'; }
    else a.hidden = true;
  }

  function renderAll(c) {
    bindText(c);
    renderHero(c);
    renderStrengths(c);
    renderVideos(c);
    renderCase(c);
    renderDesign(c);
    renderSkills(c);
    renderChannel(c);
    renderAbout(c);
    renderContact(c);
  }

  RD.el = el;
  RD.buildMedia = buildMedia;
  RD.renderAll = renderAll;
})(window.RD = window.RD || {});
