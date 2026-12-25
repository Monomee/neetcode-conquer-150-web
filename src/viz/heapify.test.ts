import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import build from './heapify';
import sort from './heapify-sort';

const array = (frame: { view: { rows: unknown[] } }) => (frame.view.rows[1] as ArrayRow).cells.map((cell) => Number(cell!.text));
const random = (n: number) => Math.floor(Math.random() * n);

test('dựng heap: cha luôn lớn hơn hoặc bằng con, tổng số lần đổi chỗ không quá n', () => {
  for (let round = 0; round < 200; round++) {
    const nums = Array.from({ length: 2 + random(7) }, () => random(20));
    const last = build.frames({ nums: nums.join(' ') }).at(-1)!;
    const heap = array(last);
    heap.forEach((x, i) => i && expect(heap[(i - 1) >> 1]).toBeGreaterThanOrEqual(x));
    const swaps = Object.entries(last.vars!).filter(([name]) => name.startsWith('Tầng')).reduce((sum, [, text]) => sum + parseInt(String(text)), 0);
    expect(swaps).toBeLessThanOrEqual(nums.length);
  }
});

test('heap sort', () => {
  for (let round = 0; round < 200; round++) {
    const nums = Array.from({ length: 1 + random(8) }, () => random(20));
    expect(array(sort.frames({ nums: nums.join(' ') }).at(-1)!)).toEqual([...nums].sort((a, b) => a - b));
  }
});
