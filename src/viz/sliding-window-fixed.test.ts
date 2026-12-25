import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import viz from './sliding-window-fixed';

const sum = (nums: number[]) => nums.reduce((a, b) => a + b, 0);

test('khung cuối khớp cách cộng lại từng đoạn, và cửa sổ không bao giờ rộng quá k', () => {
  for (let round = 0; round < 300; round++) {
    const nums = Array.from({ length: 1 + Math.floor(Math.random() * 8) }, () => Math.floor(Math.random() * 19) - 9);
    const k = 1 + Math.floor(Math.random() * nums.length);
    const sums = nums.slice(k - 1).map((_, l) => sum(nums.slice(l, l + k)));
    const frames = viz.frames({ nums: nums.join(', '), k: String(k) });

    const last = frames.at(-1)!;
    expect(last.vars!['best']).toBe(Math.max(...sums));
    const { window: found } = last.view.rows[0] as ArrayRow;
    expect(sum(nums.slice(found!.from, found!.to + 1))).toBe(Math.max(...sums));

    for (const { view, vars, line } of frames.slice(0, -1)) {
      const { window } = view.rows[0] as ArrayRow;
      const inside = window ? nums.slice(window.from, window.to + 1) : [];
      expect(inside.length).toBeLessThanOrEqual(k);
      expect(vars!['sum']).toBe(sum(inside));
      if (line === 'record') expect(inside).toHaveLength(k);
    }
  }
});

test.each([
  ['mảng rỗng', '', '1', 'ít nhất'],
  ['k bằng 0', '1, 2', '0', 'từ 1 đến 2'],
  ['k quá dài', '1, 2', '3', 'từ 1 đến 2'],
])('từ chối: %s', (_name, nums, k, message) => {
  expect(() => viz.frames({ nums, k })).toThrow(message);
});
