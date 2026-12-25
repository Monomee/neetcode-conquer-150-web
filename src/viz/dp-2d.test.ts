import { expect, test } from 'vitest';
import type { GridRow } from './core/types';
import board from './dp-2d';
import run from './dp-2d-run';

test('bảng tổng nhỏ nhất và nguồn của từng ô', () => {
  const grid = '131 151 421';
  const { view, vars } = board.show({ grid, focus: '2-2' });
  const table = view.rows[1] as GridRow;
  expect(table.cells.map((row) => row.map((cell) => cell!.text).join(' '))).toEqual(['1 4 5', '2 7 6', '6 8 7']);
  expect(table.cells[1]![2]!.mark).toBe('done');
  expect(table.cells[2]![1]!.mark).toBe('held');
  expect(vars!['Đáp án']).toBe(7);
  expect(run.frames({ grid }).at(-1)!.vars!['Trả về']).toBe(7);
  expect(run.frames({ grid: '123' }).at(-1)!.vars!['Trả về']).toBe(6);
});
