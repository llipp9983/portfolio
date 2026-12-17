/* 순수 로직 — 브라우저(window.RD)와 Node 테스트 양쪽에서 사용 */
(function (root) {
  function isFilled(v) {
    if (v == null) return false;
    if (Array.isArray(v)) return v.length > 0;
    return String(v).trim().length > 0;
  }

  function youtubeId(url) {
    var m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{6,})/);
    return m ? m[1] : null;
  }
  function vimeoId(url) {
    var m = String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return m ? m[1] : null;
  }

  function sourceType(url) {
    if (!isFilled(url)) return 'none';
    if (youtubeId(url)) return 'youtube';
    if (vimeoId(url)) return 'vimeo';
    return 'file';
  }

  function toEmbed(url) {
    var y = youtubeId(url);
    if (y) return 'https://www.youtube-nocookie.com/embed/' + y + '?autoplay=1&rel=0';
    var v = vimeoId(url);
    if (v) return 'https://player.vimeo.com/video/' + v + '?autoplay=1';
    return null;
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* 곡면 카드 형태 (frame units). t = 중앙으로부터의 거리, R = 반폭.
     반환: x(밀려난 중심), w, hl/hr(좌우 모서리 높이), cy(세로 중심 오프셋) */
  function arcCard(t, R) {
    var d = Math.min(Math.abs(t) / R, 1.25);
    var w = 170 + 48 * d * d;
    var x = t * (1 + 0.083 * Math.pow(t / R, 2));
    function edgeH(ex) {
      var q = Math.min(Math.abs(ex) / R, 1.25);
      return 280 + 92 * Math.pow(q, 2.6);
    }
    return { x: x, w: w, hl: edgeH(x - w / 2), hr: edgeH(x + w / 2), cy: -12 * d * d };
  }

  /* 목록 칸을 안전하게: '기획, 촬영' 같은 글자도, 빈칸도 배열로 */
  function list(v) {
    if (Array.isArray(v)) return v.filter(isFilled);
    if (!isFilled(v)) return [];
    return String(v).split(',').map(function (s) { return s.trim(); }).filter(isFilled);
  }

  /* 곡면 띠에 카드가 12장 이상 되도록 반복할 횟수 (영상이 없으면 0) */
  function arcCopies(n) {
    if (!n) return 0;
    return Math.max(1, Math.ceil(12 / n));
  }

  /* 숫자 세기: '+12.59%' 같은 글자를 앞·숫자·뒤로 나눈다 (숫자가 없으면 null) */
  function parseCount(text) {
    var m = String(text == null ? '' : text).match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m) return null;
    return { pre: m[1], num: parseFloat(m[2].replace(/,/g, '')), dec: (m[2].split('.')[1] || '').length, comma: m[2].indexOf(',') >= 0, post: m[3] };
  }
  /* t(0~1) 만큼 센 값을 원래 모양으로 */
  function formatCount(p, t) {
    var s = (p.num * Math.max(0, Math.min(1, t))).toFixed(p.dec);
    if (p.comma) { var parts = s.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = parts.join('.'); }
    return p.pre + s + p.post;
  }

  /* 첫 화면 3D 카드 띠: 이미지가 있는 영상 먼저, 모자라면 쇼릴 장면으로 채우고 min 장 이상 되게 반복 */
  function bandItems(videos, frames, reelUrl, min) {
    var base = [];
    list(videos).forEach(function (v) {
      var src = isFilled(v.card) ? v.card : v.poster;
      // designed: 글자와 테두리가 이미 그려진 세로 카드 이미지. 아니면 화면에서 같은 모양을 덧입힌다
      if (isFilled(src)) base.push({ src: src, full: v.full || '', title: v.title, designed: isFilled(v.card), label: v.category || '', scene: 0 });
    });
    // 쇼릴 장면: 그림 경로만 주거나 { src, title } 로 장면 이름을 함께 준다
    list(frames).forEach(function (f, i) {
      var src = typeof f === 'string' ? f : f && f.src;
      if (!isFilled(src)) return;
      var title = typeof f === 'object' && isFilled(f.title) ? f.title : '쇼릴';
      base.push({ src: src, full: reelUrl || '', title: title, designed: false, label: 'Showreel', scene: i + 1 });
    });
    if (!base.length) return [];
    var out = [], copies = Math.max(1, Math.ceil((min || 0) / base.length));
    for (var k = 0; k < copies; k++) base.forEach(function (b) { out.push({ src: b.src, full: b.full, title: b.title, designed: b.designed, label: b.label, scene: b.scene }); });
    return out;
  }

  /* 문단 드러남: n 개 단어 중 i 번째가 스크롤 진행 p 에서 얼마나 진해졌는지 (0~1) */
  function wordLevel(i, n, p) {
    var w = 0.2, start = (n > 1 ? i / (n - 1) : 0) * (1 - w);
    return Math.max(0, Math.min(1, Math.round((p - start) / w * 1000) / 1000));
  }

  /* AI 스티커 두 가지. 데이터에 ai: true (AI 제작) 또는 aiFootage: true (자료영상만 AI 생성) */
  var AI_KINDS = {
    full: { label: 'AI 제작', note: 'AI를 활용해 제작했고, 기획과 구성은 모두 직접 했습니다.', legend: '기획과 구성은 직접 하고, 디자인과 제작에 AI를 활용한 작업입니다.' },
    footage: { label: 'AI 자료영상', note: '자료영상만 AI로 생성했고, 기획, 구성, 편집은 모두 직접 했습니다.', legend: '영상에 들어간 자료 화면만 AI로 생성했습니다. 기획, 구성, 편집은 모두 직접 했습니다.' }
  };
  function aiKind(item) { return !item ? '' : item.ai ? 'full' : item.aiFootage ? 'footage' : ''; }
  function aiSticker(kind) {
    if (typeof document === 'undefined' || !AI_KINDS[kind]) return null;
    var s = document.createElement('span');
    s.className = 'ai-sticker ai-sticker--' + kind;
    s.textContent = AI_KINDS[kind].label;
    s.title = AI_KINDS[kind].note;
    return s;
  }
  /* 작업 목록 앞에 두는 스티커 안내 */
  function aiLegend() {
    var box = document.createElement('dl');
    box.className = 'ai-legend';
    box.setAttribute('aria-label', '스티커 안내');
    ['full', 'footage'].forEach(function (k) {
      var row = document.createElement('div');
      var dt = document.createElement('dt');
      dt.appendChild(aiSticker(k));
      var dd = document.createElement('dd');
      dd.textContent = AI_KINDS[k].legend;
      row.appendChild(dt); row.appendChild(dd);
      box.appendChild(row);
    });
    return box;
  }

  var api = { aiKinds: AI_KINDS, aiKind: aiKind, aiSticker: aiSticker, aiLegend: aiLegend, youtubeId: youtubeId, parseCount: parseCount, formatCount: formatCount, bandItems: bandItems, wordLevel: wordLevel, list: list, arcCopies: arcCopies, isFilled: isFilled, sourceType: sourceType, toEmbed: toEmbed, pad2: pad2, arcCard: arcCard };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.RD = Object.assign(root.RD || {}, api);
    // 우클릭 메뉴와 그림 끌어서 저장하기를 막는다
    if (root.document) {
      root.document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      root.document.addEventListener('dragstart', function (e) {
        if (e.target && e.target.tagName === 'IMG') e.preventDefault();
      });
    }
  }
})(this);
