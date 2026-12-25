import { expect, test } from 'vitest';
import viz, { CLASSES } from './big-o';
import type { ChartRow } from './core/types';

/** Chạy thật rồi đếm từng phép, để đối chiếu với công thức trong hình. */
const halve = (n: number) => {
  let steps = 0;
  for (; n > 1; n = Math.ceil(n / 2)) steps++;
  return steps;
};
const subsets = (n: number): number => (n === 0 ? 1 : subsets(n - 1) + subsets(n - 1));
const loops: Record<string, (n: number) => number> = {
  'O(1)': () => 1,
  'O(log n)': halve,
  'O(n)': (n) => {
    let steps = 0;
    for (let i = 0; i < n; i++) steps++;
    return steps;
  },
  'O(n log n)': (n) => {
    let steps = 0;
    for (let i = 0; i < n; i++) steps += halve(n);
    return steps;
  },
  'O(n²)': (n) => {
    let steps = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) steps++;
    return steps;
  },
  'O(2ⁿ)': subsets,
};

test('số phép tính khớp với đếm thật', () => {
  expect(CLASSES.map(({ name }) => name)).toEqual(Object.keys(loops));
  for (const { name, count } of CLASSES)
    for (let n = 1; n <= 16; n++) expect(Number(count(n)), `${name}, n = ${n}`).toBe(loops[name]!(n));
});

test('mức n nào trên thanh kéo cũng vẽ được', () => {
  for (const n of viz.sliders![0]!.stops) {
    const { view, vars, note } = viz.show({ n: String(n) });
    const { curves, xMax, yMax } = view.rows[0] as ChartRow;
    expect(Object.keys(vars!)).toHaveLength(CLASSES.length);
    expect(note).not.toMatch(/NaN|Infinity|undefined/);
    for (const { points } of curves) {
      expect(points.length).toBeGreaterThan(1);
      for (const [x, y] of points) {
        expect(x).toBeLessThanOrEqual(xMax);
        expect(y).toBeGreaterThanOrEqual(0);
        expect(y).toBeLessThanOrEqual(yMax);
      }
    }
  }
});

test('chỉ đánh dấu những loại vượt 100 triệu phép', () => {
  const slow = (n: number) =>
    (viz.show({ n: String(n) }).view.rows[0] as ChartRow).curves
      .filter(({ mark }) => mark === 'wrong')
      .map(({ label }) => label);
  expect(slow(10)).toEqual([]);
  expect(slow(1000)).toEqual(['O(2ⁿ)']);
  expect(slow(100_000)).toEqual(['O(n²)', 'O(2ⁿ)']);
});
