import assert from 'node:assert';
import { gesture, handDepth, nearest } from './hand.js';
const hand = (ext, gap) => {
  const p = Array.from({ length: 21 }, () => ({ x: 0.5, y: 0.8 }));
  [5, 9, 13, 17].forEach((k, f) => [0.55, 0.45, ext ? 0.38 : 0.55, ext ? 0.3 : 0.62].forEach((y, n) => (p[k + n] = { x: 0.4 + f * 0.06, y })));
  p[4] = { x: p[8].x - gap, y: p[8].y };
  return p;
};
assert.equal(gesture(hand(true, 0.02), 1, 'none'), 'pinch');
assert.equal(gesture(hand(true, 0.3), 1, 'none'), 'palm');
assert.equal(gesture(hand(false, 0.02), 1, 'none'), 'none', 'a fist does not grab');
assert.equal(gesture(hand(true, 0.12), 1, 'none'), 'palm', 'half open does not grab');
assert.equal(gesture(hand(true, 0.12), 1, 'pinch'), 'pinch', 'half open does not drop');
assert(handDepth(200, 800) < handDepth(120, 800), 'a bigger hand is closer');
assert.equal(handDepth(0, 800), 0.9);
const a = { x: 100, y: 100, r: 20 }, b = { x: 150, y: 100, r: 20 };
assert.equal(nearest([a, b], 140, 100), b);
assert.equal(nearest([a, b], 400, 400), null);
console.log('ok');
