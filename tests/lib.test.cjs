const test = require('node:test');
const assert = require('node:assert/strict');
const { isFilled, sourceType, toEmbed, pad2, arcCard } = require('../js/lib.js');

test('isFilled', () => {
  assert.equal(isFilled(''), false);
  assert.equal(isFilled('  '), false);
  assert.equal(isFilled('a'), true);
  assert.equal(isFilled([]), false);
  assert.equal(isFilled(['x']), true);
  assert.equal(isFilled(undefined), false);
  assert.equal(isFilled(null), false);
});

test('sourceType', () => {
  assert.equal(sourceType('https://youtu.be/abc123'), 'youtube');
  assert.equal(sourceType('https://www.youtube.com/watch?v=abc123&t=3'), 'youtube');
  assert.equal(sourceType('https://www.youtube.com/shorts/abc123'), 'youtube');
  assert.equal(sourceType('https://vimeo.com/76979871'), 'vimeo');
  assert.equal(sourceType('assets/videos/vlog.mp4'), 'file');
  assert.equal(sourceType(''), 'none');
  assert.equal(sourceType(undefined), 'none');
});

test('toEmbed', () => {
  assert.equal(toEmbed('https://youtu.be/abc123'), 'https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0');
  assert.equal(toEmbed('https://www.youtube.com/watch?v=abc123&t=3'), 'https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0');
  assert.equal(toEmbed('https://www.youtube.com/shorts/abc123'), 'https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0');
  assert.equal(toEmbed('https://vimeo.com/76979871'), 'https://player.vimeo.com/video/76979871?autoplay=1');
  assert.equal(toEmbed('assets/videos/vlog.mp4'), null);
});

test('pad2', () => {
  assert.equal(pad2(3), '03');
  assert.equal(pad2(12), '12');
});

test('arcCard: centre card is upright and smallest, edge card is taller and leans', () => {
  const c = arcCard(0, 706);
  assert.equal(c.w, 170);
  assert.ok(Math.abs(c.hl - 280) < 1);
  assert.equal(c.hl, c.hr, 'centre card is symmetric');
  const e = arcCard(600, 706);
  assert.ok(e.w > c.w);
  assert.ok(e.hr > e.hl, 'outer (right) edge taller on the right side');
  const l = arcCard(-600, 706);
  assert.ok(l.hl > l.hr, 'outer (left) edge taller on the left side');
});

test('arcCard: height changes smoothly (no whole-pixel steps that make cards shake)', () => {
  const a = arcCard(400, 706), b = arcCard(400.3, 706);
  assert.notEqual(a.hr, b.hr, 'a tiny move must change the height a little');
  assert.ok(Math.abs(a.hr - b.hr) < 0.5);
});

test('list: owner-friendly list coercion', () => {
  const { list } = require('../js/lib.js');
  assert.deepEqual(list(['a', 'b']), ['a', 'b']);
  assert.deepEqual(list('기획, 촬영'), ['기획', '촬영']);
  assert.deepEqual(list(undefined), []);
  assert.deepEqual(list(''), []);
  assert.deepEqual(list(['a', '', null]), ['a']);
});

test('arcCopies: empty video list never loops forever', () => {
  const { arcCopies } = require('../js/lib.js');
  assert.equal(arcCopies(0), 0);
  assert.equal(arcCopies(4), 3);
  assert.equal(arcCopies(1), 12);
  assert.equal(arcCopies(20), 1);
});

test('parseCount / formatCount: count-up keeps the original format', () => {
  const { parseCount, formatCount } = require('../js/lib.js');
  const p = parseCount('+12.59%');
  assert.deepEqual(p, { pre: '+', num: 12.59, dec: 2, comma: false, post: '%' });
  assert.equal(formatCount(p, 1), '+12.59%');
  assert.equal(formatCount(p, 0), '+0.00%');
  const q = parseCount('3,825개');
  assert.equal(q.comma, true);
  assert.equal(formatCount(q, 1), '3,825개');
  assert.equal(formatCount(parseCount('55개'), 0.5), '28개');
  assert.equal(parseCount('없음'), null);
  assert.equal(parseCount(''), null);
});

test('bandItems: videos with images first, then reel frames, repeated to min', () => {
  const { bandItems } = require('../js/lib.js');
  const vids = [
    { title: 'A', category: 'Film', card: 'a-card.webp', poster: 'a.webp', full: 'https://youtu.be/aaaaaa' },
    { title: 'B', poster: 'b.webp', full: '' },
    { title: 'C', poster: '', full: 'https://youtu.be/cccccc' }
  ];
  const items = bandItems(vids, ['r1.webp'], 'https://youtu.be/reel00', 6);
  assert.deepEqual(items.slice(0, 3), [
    { src: 'a-card.webp', full: 'https://youtu.be/aaaaaa', title: 'A', designed: true, label: 'Film', scene: 0 },
    { src: 'b.webp', full: '', title: 'B', designed: false, label: '', scene: 0 },
    { src: 'r1.webp', full: 'https://youtu.be/reel00', title: '쇼릴', designed: false, label: 'Showreel', scene: 1 }
  ]);
  assert.equal(items.length, 6);
  assert.deepEqual(items[3], items[0]);
  assert.deepEqual(bandItems([], [], '', 12), []);
  // 장면 이름을 함께 준 쇼릴 장면
  assert.deepEqual(bandItems([], [{ src: 'c1.webp', title: '조리복' }, { src: '' }], 'https://youtu.be/reel00', 1),
    [{ src: 'c1.webp', full: 'https://youtu.be/reel00', title: '조리복', designed: false, label: 'Showreel', scene: 1 }]);
  assert.equal(bandItems(vids, [], '', 1).length, 2);
});

test('wordLevel: words light up in order as scroll progress grows', () => {
  const { wordLevel } = require('../js/lib.js');
  assert.equal(wordLevel(0, 10, 0), 0);
  assert.equal(wordLevel(9, 10, 1), 1);
  assert.equal(wordLevel(0, 10, 1), 1);
  assert.ok(wordLevel(0, 10, 0.3) > wordLevel(5, 10, 0.3));
  const v = wordLevel(3, 10, 0.4);
  assert.ok(v >= 0 && v <= 1);
});
