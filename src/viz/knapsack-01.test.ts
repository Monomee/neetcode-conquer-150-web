import { expect, test } from 'vitest';
import type { GridRow } from './core/types';
import table from './knapsack-01';
import direction from './knapsack-01-direction';
import row from './knapsack-01-row';

test('bảng và một hàng cho cùng đáp án', () => {
  const items = '2/3, 3/4, 4/5';
  const frame = table.show({ items, capacity: '7', focus: '3-7' });
  expect((frame.view.rows[0] as GridRow).cells[3]![7]!.text).toBe('9');
  expect(row.frames({ items, capacity: '7' }).at(-1)!.vars!['Trả về']).toBe(9);
  expect(table.pick!({ items, capacity: '7', focus: '3-7' }, 'd1-2')).toMatchObject({ focus: '1-2' });
  expect(row.frames({ items: '5/9', capacity: '3' }).at(-1)!.vars!['Trả về']).toBe(0);
});

test('duyệt xuôi thì lấy một món nhiều lần', () => {
  const last = (way: string) => direction.show({ way, step: '5' }).vars!['dp[6]'];
  expect(last('down')).toBe(3);
  expect(last('up')).toBe(9);
});
