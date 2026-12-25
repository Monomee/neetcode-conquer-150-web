import { expect, test } from 'vitest';
import type { ArrayRow, BarsRow } from './core/types';
import viz from './monotonic-stack';

const shuffled = () =>
  [1, 2, 3, 4, 5, 6, 7, 8, 9]
    .sort(() => Math.random() - 0.5)
    .slice(0, 1 + Math.floor(Math.random() * 8));

test('khung cuối khớp cách dò từng số, và stack luôn giảm dần', () => {
  for (let round = 0; round < 300; round++) {
    const nums = shuffled();
    const asked = nums.slice(0, 2);
    const frames = viz.frames({ nums: nums.join(', '), asked: asked.join(', ') });
    const expected = nums.map((x, i) => nums.slice(i + 1).find((y) => y > x) ?? -1);

    const { view, vars } = frames.at(-1)!;
    const [bars, next] = view.rows as [BarsRow, ArrayRow];
    expect(next.cells.map((cell) => Number(cell!.text))).toEqual(expected);
    expect(vars!['Kết quả']).toBe(expected.slice(0, 2).join(', '));
    expect(bars.arrows).toHaveLength(expected.filter((x) => x !== -1).length);
    for (const { from, to } of bars.arrows) expect(nums[to]).toBe(expected[from]);

    for (const frame of frames) {
      const stack = (frame.view.rows[2] as ArrayRow).cells.flatMap((cell) => (cell ? Number(cell.text) : []));
      expect(stack).toEqual([...stack].sort((a, b) => b - a));
      expect(Number(frame.vars!['Số lần Push'])).toBeLessThanOrEqual(nums.length);
      expect(Number(frame.vars!['Số lần Pop'])).toBeLessThanOrEqual(nums.length);
    }
  }
});

test('mảng rỗng không lỗi', () => {
  expect(viz.frames({ nums: '', asked: '' }).at(-1)!.note).toMatch(/rỗng/);
});

test.each([
  ['số trùng', '3, 1, 3', '1', 'khác nhau'],
  ['số âm', '3, -1', '3', 'âm'],
  ['hỏi số không có', '3, 1', '5', 'không có trong'],
])('từ chối: %s', (_name, nums, asked, message) => {
  expect(() => viz.frames({ nums, asked })).toThrow(message);
});
