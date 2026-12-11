import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeParallaxOffset,
  easeOutCubic,
  easeOutExpo,
  interpolateMetric,
} from './motionMath';

test('easeOutCubic and easeOutExpo clamp inputs and reach exact endpoints', () => {
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.8);

  assert.equal(easeOutExpo(0), 0);
  assert.equal(easeOutExpo(1), 1);
  assert.ok(easeOutExpo(0.5) > 0.9);
});

test('interpolateMetric formats integers and decimals accurately across progress', () => {
  assert.equal(interpolateMetric(250, 0, 0), '0');
  assert.equal(interpolateMetric(250, 1, 0), '250');
  assert.equal(interpolateMetric(25, 1, 0), '25');
  assert.equal(interpolateMetric(10.2, 0, 1), '0.0');
  assert.equal(interpolateMetric(10.2, 1, 1), '10.2');
});

test('computeParallaxOffset clamps smoothly within [-maxShiftPx, +maxShiftPx]', () => {
  assert.equal(computeParallaxOffset(450, 900, 20), 0);
  assert.equal(computeParallaxOffset(0, 900, 20), -20);
  assert.equal(computeParallaxOffset(900, 900, 20), 20);
  assert.equal(computeParallaxOffset(2000, 900, 20), 20);
  assert.equal(computeParallaxOffset(-500, 900, 20), -20);
});
