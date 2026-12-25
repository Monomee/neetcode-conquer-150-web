import { expect, test } from 'vitest';
import type { HashRow } from './core/types';
import viz from './csharp-collections';

const order = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'không có'];

test.each(viz.presets)('$label: đủ 9 collection, xếp từ rẻ tới đắt, chỉ tích loại rẻ nhất', ({ values }) => {
  const { view, vars } = viz.show(values);
  const { entries } = view.rows[0] as HashRow;
  expect(entries).toHaveLength(9);
  const ranks = entries.map(({ value }) => order.indexOf(value));
  expect(ranks).not.toContain(-1);
  expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  for (const { value, mark } of entries) {
    expect(mark).toBe(value === entries[0]!.value ? 'done' : value === 'không có' ? 'out' : undefined);
  }
  const best = entries.filter(({ mark }) => mark === 'done').map(({ name }) => name);
  expect(Object.keys(vars!).sort()).toEqual(best.sort());
});
