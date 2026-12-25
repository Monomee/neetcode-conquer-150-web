import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import viz from './search-array';

test('khớp cách duyệt lần lượt, và đáp án không bao giờ bị loại', () => {
  for (let round = 0; round < 500; round++) {
    const nums = Array.from({ length: Math.floor(Math.random() * 9) }, () => Math.floor(Math.random() * 9)).sort((a, b) => a - b);
    const target = Math.floor(Math.random() * 11) - 1;
    const expected = nums.filter((x) => x < target).length;
    const frames = viz.frames({ nums: nums.join(', '), target: String(target) });
    expect(frames.at(-1)!.vars!['Trả về']).toBe(expected);
    for (const { view } of frames) {
      const cell = (view.rows[0] as ArrayRow).cells[expected];
      expect(cell?.mark).not.toBe('out');
    }
    expect(frames.filter(({ line }) => line === 'mid').length).toBeLessThanOrEqual(4);
  }
});

test('từ chối mảng chưa sắp xếp', () => {
  expect(() => viz.frames({ nums: '3, 1', target: '1' })).toThrow('tăng dần');
});
