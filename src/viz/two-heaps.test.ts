import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import halves from './two-heaps';
import ipo from './two-heaps-ipo';

const random = (n: number) => Math.floor(Math.random() * n);

test('hai nửa: bên nhỏ không quá bên lớn, số lượng lệch nhau nhiều nhất 1', () => {
  for (let round = 0; round < 200; round++) {
    const nums = Array.from({ length: 7 }, () => random(30));
    for (let n = 1; n <= 7; n++) {
      const [small, large] = halves
        .show({ nums: nums.join(' '), n: String(n) })
        .view.rows.map((row) => (row as GraphRow).nodes.map(({ text }) => Number(text)));
      expect([...small!, ...large!].sort((a, b) => a - b)).toEqual(nums.slice(0, n).sort((a, b) => a - b));
      expect(Math.max(...small!)).toBeLessThanOrEqual(Math.min(...large!, Infinity));
      expect(small!.length - large!.length).toBeGreaterThanOrEqual(0);
      expect(small!.length - large!.length).toBeLessThanOrEqual(1);
    }
  }
});

test('chọn dự án theo vốn', () => {
  const run = (projects: string, k: string, w: string) => ipo.frames({ projects, k, w }).at(-1)!.vars!['Trả về'];
  expect(run('0/1 1/2 1/3', '2', '0')).toBe(4);
  expect(run('5/9', '3', '1')).toBe(1);
  expect(() => run('0-1', '1', '0')).toThrow('vốn/lãi');
});
