import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import count from './prefix-sums-count';
import range from './prefix-sums';

const randomArray = () =>
  Array.from({ length: Math.floor(Math.random() * 9) }, () => Math.floor(Math.random() * 7) - 3);
const sum = (nums: number[]) => nums.reduce((a, b) => a + b, 0);

test('kéo đoạn: kết quả khớp cộng từng số', () => {
  for (let round = 0; round < 300; round++) {
    const nums = randomArray();
    if (nums.length === 0) continue;
    const r = Math.floor(Math.random() * nums.length);
    const l = Math.floor(Math.random() * (r + 1));
    const { vars, view } = range.show({ nums: nums.join(' '), l: String(l), r: String(r) });
    expect(vars!['Tổng đoạn']).toBe(sum(nums.slice(l, r + 1)));
    const held = (view.rows[0] as ArrayRow).cells.filter((cell) => cell?.mark === 'held');
    expect(held).toHaveLength(r - l + 1);
  }
});

test('đếm đoạn con khớp cách thử mọi đoạn', () => {
  for (let round = 0; round < 300; round++) {
    const nums = randomArray();
    const k = Math.floor(Math.random() * 7) - 3;
    let naive = 0;
    for (let l = 0; l < nums.length; l++)
      for (let r = l; r < nums.length; r++) if (sum(nums.slice(l, r + 1)) === k) naive++;
    const last = count.frames({ nums: nums.join(', '), k: String(k) }).at(-1)!;
    expect(last.vars!['count'], `${nums} k=${k}`).toBe(naive);
  }
});

test('mảng rỗng không lỗi', () => {
  expect(range.show({ nums: '', l: '0', r: '0' }).note).toMatch(/rỗng/);
  expect(count.frames({ nums: '', k: '0' }).at(-1)!.vars!['count']).toBe(0);
});

test.each([
  ['chữ', '1 a 3'],
  ['số lẻ', '1.5'],
  ['quá dài', '1 2 3 4 5 6 7 8 9'],
  ['quá lớn', '100'],
])('từ chối mảng sai: %s', (_name, nums) => {
  expect(() => count.frames({ nums, k: '1' })).toThrow();
  expect(() => range.show({ nums, l: '0', r: '0' })).toThrow();
});

test('từ chối k trống', () => {
  expect(() => count.frames({ nums: '1', k: '' })).toThrow('k');
});
