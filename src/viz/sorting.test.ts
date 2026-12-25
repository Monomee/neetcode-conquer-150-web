import { expect, test } from 'vitest';
import type { ArrayRow, BarsRow } from './core/types';
import compare from './sorting';
import colors from './sorting-colors';

const random = (n: number) => Math.floor(Math.random() * n);

test.each(['1', '2'])('cách %s ra dãy tăng', (method) => {
  for (let round = 0; round < 200; round++) {
    const nums = Array.from({ length: 1 + random(8) }, () => random(20));
    const last = compare.frames({ nums: nums.join(' '), method }).at(-1)!;
    expect((last.view.rows[0] as BarsRow).bars.map(({ value }) => value)).toEqual([...nums].sort((a, b) => a - b));
    expect(Number(last.vars!['Số lần so sánh'])).toBeLessThanOrEqual((nums.length * (nums.length - 1)) / 2);
  }
});

test('mảng sắp sẵn: đếm đúng số lần so sánh', () => {
  const count = (method: string) => compare.frames({ nums: '1 2 3 4 5 6 7 8', method }).at(-1)!.vars!['Số lần so sánh'];
  expect(count('1')).toBe(12);
  expect(count('2')).toBe(13); // pivot ở giữa nên chia gần đều: 7 + 2 + 3 + 1
});

test('ba màu', () => {
  for (let round = 0; round < 200; round++) {
    const nums = Array.from({ length: random(9) }, () => random(3));
    const last = colors.frames({ nums: nums.join(' ') }).at(-1)!;
    expect((last.view.rows[0] as ArrayRow).cells.map((cell) => Number(cell!.text))).toEqual([...nums].sort());
  }
  expect(() => colors.frames({ nums: '0 3' })).toThrow();
});
