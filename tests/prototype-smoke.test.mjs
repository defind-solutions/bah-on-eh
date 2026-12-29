import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('mobile viewport and touch-safe canvas remain configured', () => {
  assert.match(html, /name="viewport"[^>]*width=device-width/);
  assert.match(html, /touch-action:none/);
  assert.match(html, /pointerdown/);
  assert.match(html, /pointermove/);
});

test('interrupted touch or pointer gestures always release aim state', () => {
  assert.match(html, /addEventListener\('pointercancel',endAim\)/);
  assert.match(html, /addEventListener\('lostpointercapture',endAim\)/);
});

test('simulation uses elapsed time rather than raw frame count', () => {
  assert.match(html, /const step=last\?Math\.min\(\(t-last\)\/16\.6667,2\):1/);
  assert.match(html, /Math\.pow\(\.986,step\)/);
  assert.match(html, /physics\(shooter,step\)/);
});

test('prototype clearly identifies rules as unvalidated', () => {
  assert.match(html, /rules and scoring still need validation/);
  assert.match(html, /Not yet a rules-certified version/);
});
