import { expect, test } from 'vitest';
import type { BucketsRow } from './core/types';
import search from './adjacency-list';
import build from './adjacency-list-build';

test('DFS và BFS ghé cùng tập đỉnh, khác thứ tự', () => {
  const run = (method: string, edges = '0-1 0-2 1-3 2-4 3-5 4-5') => search.frames({ edges, method, from: '0' }).at(-1)!.vars!['Thứ tự ghé'];
  expect(run('1')).toBe('0, 1, 2, 3, 4, 5');
  expect(run('2')).toBe('0, 1, 3, 5, 4, 2');
  expect(run('1', '0-1 2-3')).toBe('0, 1');
});

test('dựng danh sách kề: cạnh nào cũng có mặt ở hai đỉnh', () => {
  const last = build.frames({ edges: '0-1 1-2 0-3' }).at(-1)!;
  const lists = (last.view.rows[1] as BucketsRow).buckets.map(({ chain }) => chain.map(({ text }) => text));
  expect(lists).toEqual([['1', '3'], ['0', '2'], ['1'], ['0']]);
});
