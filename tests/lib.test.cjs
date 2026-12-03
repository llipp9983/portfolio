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
