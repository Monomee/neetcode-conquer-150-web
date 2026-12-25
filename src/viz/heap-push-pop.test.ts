import { expect, test } from 'vitest';
import type { ArrayRow, GraphRow } from './core/types';
import heap from './heap-push-pop';
import ropes from './heap-push-pop-ropes';

test('thêm bớt ngẫu nhiên: luôn là min-heap, cây khớp mảng, lấy ra số nhỏ nhất', () => {
  const ids = heap.actions.map(({ id }) => id);
  for (let round = 0; round < 100; round++) {
    const ops: string[] = [];
    const expected: number[] = [];
    for (let step = 0; step < 12; step++) {
      const id = ids[Math.floor(Math.random() * ids.length)]!;
      if (heap.blocked(ops, id)) continue;
      ops.push(id);
      const last = heap.frames(ops).at(-1)!;
      if (id === 'pop') expect(last.vars!['Vừa lấy ra']).toBe(expected.sort((a, b) => a - b).shift());
      else expected.push(Number(id.split('-')[1]));
      const array = (last.view.rows[1] as ArrayRow).cells.flatMap((cell) => (cell ? [Number(cell.text)] : []));
      expect([...array].sort((a, b) => a - b)).toEqual([...expected].sort((a, b) => a - b));
      array.forEach((x, i) => i && expect(array[(i - 1) >> 1]).toBeLessThanOrEqual(x));
      expect((last.view.rows[0] as GraphRow).nodes).toHaveLength(array.length);
    }
  }
  expect(heap.blocked([], 'pop')).toBeTruthy();
});

test('nối dây', () => {
  const run = (lengths: string) => ropes.frames({ lengths }).at(-1)!.vars!['Trả về'];
  expect(run('4, 3, 2, 6')).toBe(29);
  expect(run('5')).toBe(0);
  expect(run('1, 2, 3, 4, 5')).toBe(33);
});
