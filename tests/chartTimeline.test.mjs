import assert from 'node:assert/strict';
import test from 'node:test';
import { monthChartTimeline, monthChartTicks } from '../src/chartTimeline.ts';

test('a partial month keeps the full calendar axis without future anomalies', () => {
  const points = monthChartTimeline([
    { date: '2026-12-01', anomaly: 1.5 },
    { date: '2026-12-02', anomaly: -0.5 },
  ], '2026-12-01', '2026-12-31');

  assert.equal(points.length, 31);
  assert.deepEqual(points[0], { date: '2026-12-01', anomaly: 1.5 });
  assert.deepEqual(points[1], { date: '2026-12-02', anomaly: -0.5 });
  assert.deepEqual(points[30], { date: '2026-12-31', anomaly: null });
  assert.deepEqual(monthChartTicks('2026-12-01', '2026-12-31'), [
    '2026-12-01', '2026-12-10', '2026-12-20', '2026-12-31',
  ]);
});

test('leap February ends on day 29', () => {
  assert.equal(monthChartTimeline([], '2020-02-01', '2020-02-29').length, 29);
});
