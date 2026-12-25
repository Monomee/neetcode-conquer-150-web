import { expect, test } from 'vitest';
import type { ArrayRow, GraphRow } from './core/types';
import show from './heap-properties';
import check from './heap-properties-check';

const marked = (frame: ReturnType<typeof show.show>, mark: string) => ({
  tree: (frame.view.rows[0] as GraphRow).nodes.filter((node) => node.mark === mark).map(({ key }) => Number(key.replace(/\D/g, ''))).sort(),
  array: (frame.view.rows[1] as ArrayRow).cells.flatMap((cell, i) => (cell?.mark === mark ? [i] : [])),
});

test('chọn một ô: cây và mảng sáng cùng chỗ, cha con đúng công thức', () => {
  const frame = show.show({ nums: '1, 3, 2, 7, 4, 5, 6', at: '1' });
  expect(marked(frame, 'now')).toEqual({ tree: [1], array: [1] });
  expect(marked(frame, 'held')).toEqual({ tree: [0, 3, 4], array: [0, 3, 4] });
  expect(frame.vars!['Là min-heap']).toBe('có');
  expect(show.show({ nums: '1, 3, 2, 0', at: '0' }).vars!['Là min-heap']).toBe('không');
});

test('chọn được bằng cả cây lẫn mảng', () => {
  const values = { nums: '1, 3, 2', at: '0' };
  expect(show.pick!(values, 'node2')).toEqual({ ...values, at: '2' });
  expect(show.pick!(values, 'cell2')).toEqual({ ...values, at: '2' });
});

test('kiểm tra min-heap khớp định nghĩa', () => {
  for (let round = 0; round < 300; round++) {
    const nums = Array.from({ length: Math.floor(Math.random() * 7) }, () => Math.floor(Math.random() * 6));
    const expected = nums.every((x, i) => [2 * i + 1, 2 * i + 2].every((child) => child >= nums.length || x <= nums[child]!));
    expect(check.frames({ nums: nums.join(' ') }).at(-1)!.vars!['Trả về']).toBe(String(expected));
  }
});
