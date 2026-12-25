import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import halves from './rotated-array';
import peak from './rotated-array-peak';

const sorted = (nums: number[]) => nums.every((x, i) => i === 0 || nums[i - 1]! <= x);

test('nửa được tô luôn là nửa đã sắp xếp, và luôn có ít nhất một nửa', () => {
  for (let k = 0; k < 7; k++) {
    for (let mid = 0; mid < 7; mid++) {
      const { view, vars } = halves.show({ k: String(k), mid: String(mid) });
      const nums = (view.rows[1] as ArrayRow).cells.map((cell) => Number(cell!.text));
      const left = sorted(nums.slice(0, mid + 1));
      const right = sorted(nums.slice(mid));
      expect(left || right).toBe(true);
      expect(vars!['Đã sắp xếp']).toBe(left && right ? 'cả hai nửa' : left ? 'nửa trái' : 'nửa phải');
    }
  }
});

test('đỉnh núi khớp vị trí của số lớn nhất', () => {
  for (let round = 0; round < 300; round++) {
    const pool = [1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - 0.5);
    const cut = 1 + Math.floor(Math.random() * 6);
    const nums = [...pool.slice(0, cut).sort((a, b) => a - b), 9, ...pool.slice(cut, 7).sort((a, b) => b - a)];
    expect(peak.frames({ nums: nums.join(' ') }).at(-1)!.vars!['Trả về']).toBe(cut);
  }
});

test.each(['1, 2, 3', '3, 2, 1', '1, 3, 2, 4', '1, 2', '1, 2, 2, 1', '-1, 3, 2'])('từ chối dãy không phải hình núi: %s', (nums) => {
  expect(() => peak.frames({ nums })).toThrow();
});
