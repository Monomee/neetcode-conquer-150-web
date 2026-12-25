import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import fixed from './monotonic-deque';
import longest from './monotonic-deque-longest';

const random = (n: number) => Math.floor(Math.random() * n);

test('đầu deque luôn là số lớn nhất của cửa sổ, và deque luôn giảm dần', () => {
  for (let round = 0; round < 300; round++) {
    const nums = Array.from({ length: 1 + random(8) }, () => random(10));
    const k = 1 + random(nums.length);
    const frames = fixed.frames({ nums: nums.join(' '), k: String(k) });
    const added = frames.filter(({ line }) => line === 'add');
    expect(added).toHaveLength(nums.length);
    added.forEach(({ view }, r) => {
      const deque = (view.rows[1] as ArrayRow).cells.flatMap((cell) => (cell ? [Number(cell.text)] : []));
      expect(deque[0]).toBe(Math.max(...nums.slice(Math.max(0, r - k + 1), r + 1)));
      deque.slice(1).forEach((x, i) => expect(x).toBeLessThan(deque[i]!));
    });
  }
});

test('đoạn dài nhất khớp cách thử mọi đoạn', () => {
  for (let round = 0; round < 300; round++) {
    const nums = Array.from({ length: random(8) }, () => random(10));
    const limit = random(6);
    let best = 0;
    for (let l = 0; l < nums.length; l++)
      for (let r = l; r < nums.length; r++) {
        const part = nums.slice(l, r + 1);
        if (Math.max(...part) - Math.min(...part) <= limit) best = Math.max(best, part.length);
      }
    expect(longest.frames({ nums: nums.join(' '), limit: String(limit) }).at(-1)!.vars!['Trả về']).toBe(best);
  }
});
