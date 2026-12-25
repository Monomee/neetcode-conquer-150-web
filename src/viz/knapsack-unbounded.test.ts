import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import rod from './knapsack-unbounded';
import order from './knapsack-unbounded-order';
import squares from './knapsack-unbounded-squares';

test('cắt thanh gỗ', () => {
  const vars = (c: string) => rod.show({ prices: '2, 5, 7, 8', c }).vars!;
  expect(vars('4')).toMatchObject({ 'Giá cao nhất': 10, 'Các khúc': '2 + 2' });
  expect(vars('5')).toMatchObject({ 'Giá cao nhất': 12 });
});

test('thứ tự hai vòng lặp', () => {
  const count = (outer: string) => order.show({ outer, total: '4' }).vars!['Số cách đếm được'];
  expect(count('item')).toBe(3);
  expect(count('capacity')).toBe(5);
});

test('số chính phương', () => {
  const last = squares.frames({ n: '8' }).at(-1)!;
  expect(last.vars!['Trả về']).toBe(2);
  expect((last.view.rows[0] as ArrayRow).cells.map((cell) => cell!.text)).toEqual(['0', '1', '2', '3', '1', '2', '3', '4', '2']);
});
