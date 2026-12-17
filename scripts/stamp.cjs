/* 배포 전에 실행:
   1) index.html·works.html 의 css/js 주소에 새 버전 번호를 붙여
      방문자 브라우저가 예전 파일(최대 10분 캐시)을 쓰지 않고 바로 새 파일을 받게 한다.
   2) js/content.js 의 글자를 HTML 에 미리 넣어 둔다 (data-bind 칸과 첫 화면 제목).
      스크립트가 늦게 와도 첫 화면 글자가 먼저 보이고, 글자가 들어오며 화면이 밀리지 않는다.
      내용은 계속 content.js 만 고치면 되고, 이 명령이 HTML 을 다시 맞춘다. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const v = new Date().toISOString().replace(/\D/g, '').slice(0, 12);

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/content.js'), 'utf8'), sandbox);
const C = sandbox.window.CONTENT;
const get = (o, k) => k.split('.').reduce((a, p) => (a == null ? a : a[p]), o);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// js/render.js 의 renderHero 와 같은 구조
function heroTitle(text) {
  let n = 0;
  return text.split('\n').map((line) => '<span class="line" aria-hidden="true">' + line.split(' ').map((word) =>
    '<span class="fw">' + Array.from(word).map((ch) => '<span class="ch" style="--i: ' + n++ + ';">' + esc(ch) + '</span>').join('') + '</span>'
  ).join(' ') + '</span>').join('');
}

// 첫 화면 3D 카드 띠의 가운데 카드 이미지 (js/arc.js 와 같은 계산). HTML 에서 미리 불러오게 한다.
const lib = require(path.join(root, 'js/lib.js'));
const band = lib.bandItems(C.videos, C.reelBanner && C.reelBanner.frames, C.hero && C.hero.reel && C.hero.reel.full, 12);
const centerSrc = band.length ? band[Math.floor(band.length / 2)].src : '';

for (const f of ['index.html', 'works.html', 'project.html']) {
  const p = path.join(root, f);
  let s = fs.readFileSync(p, 'utf8')
    .replace(/((?:href|src)="(?:css|js)\/[^"?]+\.(?:css|js))(?:\?v=\d+)?"/g, '$1?v=' + v + '"')
    .replace(/(<(\w+)\b[^>]*\sdata-bind="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g, (m, open, tag, key, close) => {
      const val = get(C, key);
      return val == null ? m : open + esc(val) + close;
    });
  if (C.hero && C.hero.headline) {
    s = s.replace(/<h1 class="hero__title" id="hero-title"[^>]*>[\s\S]*?<\/h1>/,
      '<h1 class="hero__title" id="hero-title" aria-label="' + esc(C.hero.headline.replace(/\n/g, ' ')) + '">' + heroTitle(C.hero.headline) + '</h1>');
  }
  if (f === 'index.html') {
    s = s.replace(/\n  <link rel="preload" as="image" data-band[^>]*>/, '');
    if (centerSrc) s = s.replace(/(<link rel="stylesheet" href="css\/site\.css[^>]*>)/, '$1\n  <link rel="preload" as="image" data-band href="' + esc(centerSrc) + '" fetchpriority="high">');
  }
  fs.writeFileSync(p, s);
}
console.log('version', v);

// 사이트 전용 글꼴(assets/fonts/pretendard-site.woff2)에 없는 글자가 생겼는지 알려 준다.
// 없는 글자는 시스템 글꼴(맑은 고딕 등)로 보이므로, 글꼴을 다시 만들면 모양이 맞는다.
const css = fs.readFileSync(path.join(root, 'css/site.css'), 'utf8');
const m = css.match(/unicode-range:\s*([^;]+);/);
if (m) {
  const ranges = m[1].split(',').map((r) => r.trim().replace(/^U\+/i, '').split('-').map((h) => parseInt(h, 16)));
  const covered = (cp) => ranges.some(([a, b]) => cp >= a && cp <= (b || a));
  const text = ['js/content.js', 'js/works-data.js', 'js/projects-data.js', 'index.html', 'works.html', 'project.html'].map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('');
  const missing = [...new Set(Array.from(text))].filter((ch) => { const c = ch.codePointAt(0); return c >= 0x20 && !covered(c) && !/\p{Extended_Pictographic}|\uFE0F|\u200D/u.test(ch); }); // 그림 문자는 원래 글꼴에도 없다
  if (missing.length) console.log('글꼴에 없는 글자 ' + missing.length + '개: ' + missing.join('') + '\n  → python scripts/subset-font.py 로 글꼴을 다시 만드세요 (fonttools 필요).');
}
