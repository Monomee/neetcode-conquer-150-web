import { expect, test } from 'vitest';
import type { GridRow } from './core/types';
import order from './matrix-dfs';
import fill from './matrix-dfs-fill';

const texts = (frame: { view: { rows: unknown[] } }) => (frame.view.rows[0] as GridRow).cells.map((row) => row.map((cell) => cell!.text));

test('thứ tự loang: DFS lao sâu, BFS lan đều', () => {
  const values = { grid: '000 000', start: '0, 0', step: '30' };
  expect(texts(order.show({ ...values, method: 'dfs' }))).toEqual([['1', '4', '5'], ['2', '3', '6']]);
  expect(texts(order.show({ ...values, method: 'bfs' }))).toEqual([['1', '3', '5'], ['2', '4', '6']]);
  expect(order.pick!({ ...values, method: 'dfs' }, 'cell1-2')!.grid).toBe('000 001');
});

test('tô loang', () => {
  const run = (grid: string, start: string, color: string) => texts(fill.frames({ grid, start, color }).at(-1)!).map((row) => row.join('')).join(' ');
  expect(run('111 110 101', '1, 1', '2')).toBe('222 220 201');
  expect(run('00 00', '0, 0', '0')).toBe('00 00');
  expect(() => fill.frames({ grid: '11', start: '5, 0', color: '2' })).toThrow('ngoài lưới');
});
