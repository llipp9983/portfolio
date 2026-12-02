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
      return Math.round(280 + 92 * Math.pow(q, 2.6));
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

  var api = { list: list, arcCopies: arcCopies, isFilled: isFilled, sourceType: sourceType, toEmbed: toEmbed, pad2: pad2, arcCard: arcCard };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.RD = Object.assign(root.RD || {}, api);
})(this);
