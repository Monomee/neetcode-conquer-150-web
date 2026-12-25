import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import orders from './depth-first-search';
import path from './depth-first-search-path';

const read = (tree: string, order: string) =>
  (orders.frames({ tree, order }).at(-1)!.view.rows[1] as ArrayRow).cells.map((cell) => Number(cell!.text));

test('ba kiểu duyệt', () => {
  const tree = '4, 2, 6, 1, 3, 5, 7';
  expect(read(tree, '1')).toEqual([4, 2, 1, 3, 6, 5, 7]);
  expect(read(tree, '2')).toEqual([1, 2, 3, 4, 5, 6, 7]);
  expect(read(tree, '3')).toEqual([1, 3, 2, 5, 7, 6, 4]);
  expect(read('1, null, 2, 3', '1')).toEqual([1, 2, 3]);
  expect(read('1, null, 2, 3', '2')).toEqual([1, 3, 2]);
  expect(read('1, null, 2, 3', '3')).toEqual([3, 2, 1]);
  expect(() => orders.frames({ tree, order: '4' })).toThrow('order');
});

test('có đường từ gốc tới lá với tổng cho trước không', () => {
  const tree = '5, 4, 8, 11, null, 13, 4';
  const sums = [20, 26, 17];
  for (let target = -5; target < 40; target++) {
    expect(path.frames({ tree, target: String(target) }).at(-1)!.vars!['Trả về']).toBe(String(sums.includes(target)));
  }
  expect(path.frames({ tree: '1, 2', target: '1' }).at(-1)!.vars!['Trả về']).toBe('false');
  expect(path.frames({ tree: '', target: '0' }).at(-1)!.vars!['Trả về']).toBe('false');
});
