import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('3D scene and animated player models are present', () => {
  assert.match(html, /three\.module\.js/);
  assert.match(html, /function kid\(/);
  assert.match(html, /requestAnimationFrame\(frame\)/);
  assert.match(html, /BRUNEI SCHOOL COURTYARD/);
});

test('mobile viewport and touch-safe canvas remain configured', () => {
  assert.match(html, /name="viewport"[^>]*width=device-width/);
  assert.match(html, /touch-action:none/);
  assert.match(html, /pointerdown/);
  assert.match(html, /pointermove/);
});

test('interrupted touch gestures release aim state', () => {
  assert.match(html, /addEventListener\('pointercancel',endAim\)/);
  assert.match(html, /addEventListener\('lostpointercapture',endAim\)/);
});

test('simulation uses elapsed time and retains frame-rate scaling', () => {
  assert.match(html, /const step=last\?Math\.min\(\(t-last\)\/16\.6667,2\):1/);
  assert.match(html, /Math\.pow\(\.986,step\)/);
  assert.match(html, /physics\(shooter,step\)/);
});

test('local rules are explicitly marked as awaiting validation', () => {
  assert.match(html, /not yet locally validated/);
  assert.match(html, /practice mechanic is temporary/);
});

test('mobile rendering uses a lower pixel-ratio and shadow-map budget', () => {
  assert.match(html, /mobileViewport\?1\.5:2/);
  assert.match(html, /mobileViewport\?1024:2048/);
});

test('render loop pauses work while the page is backgrounded', () => {
  assert.match(html, /if\(document\.hidden\)/);
  assert.match(html, /last=0;requestAnimationFrame\(frame\);return/);
});

test('resetting a round clears any active aiming gesture and guide', () => {
  assert.match(html, /function setup\(\)\{endAim\(\);targets\.forEach/);
  assert.match(html, /function endAim\(\)\{drag=null;aim=null;if\(line\)\{scene\.remove\(line\);line=null\}/);
});

test('reduced-motion preference disables idle character movement', () => {
  assert.match(html, /prefers-reduced-motion: reduce/);
  assert.match(html, /if\(!reduceMotion\)kids\.forEach/);
});
