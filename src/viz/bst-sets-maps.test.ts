import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import grow from './bst-sets-maps';
import closest from './bst-sets-maps-closest';

test('dãy tăng: cây thường thành đường thẳng, cây cân bằng giữ thấp', () => {
  for (const nums of ['1 2 3 4 5 6 7', '7 6 5 4 3 2 1', '1 7 2 6 3 5 4', '4 2 6 1 3 5 7']) {
    for (let n = 1; n <= 7; n++) {
      const { view, vars } = grow.show({ nums, n: String(n) });
      const expected = nums.split(' ').slice(0, n).map(Number).sort((a, b) => a - b);
      for (const row of view.rows as GraphRow[]) {
        expect([...row.nodes].sort((a, b) => a.x - b.x).map(({ text }) => Number(text))).toEqual(expected);
      }
      // cây AVL có n nút thì cao nhất bấy nhiêu tầng
      expect(parseInt(String(vars!['Cây tự cân bằng']))).toBeLessThanOrEqual([1, 2, 2, 3, 3, 3, 4][n - 1]!);
    }
  }
  expect(grow.show({ nums: '1 2 3 4 5 6 7', n: '7' }).vars).toEqual({ 'Cây thường': '7 tầng', 'Cây tự cân bằng': '3 tầng' });
});

test('số gần nhất', () => {
  const nums = [3, 8, 15, 20, 31];
  for (let x = 0; x < 40; x++) {
    const expected = nums.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
    expect(closest.frames({ nums: '15, 3, 31, 8, 20', x: String(x) }).at(-1)!.vars!['Trả về']).toBe(expected);
  }
  expect(() => closest.frames({ nums: '', x: '1' })).toThrow();
});
