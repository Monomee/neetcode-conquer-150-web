import { expect, test } from 'vitest';
import type { Frame, GraphRow } from './core/types';
import race from './fast-slow-pointers';
import middle from './fast-slow-pointers-middle';

const at = ({ view }: Frame, name: string) =>
  (view.rows[0] as GraphRow).nodes.findIndex(({ note }) => note?.split(', ').includes(name));

test('có vòng: khoảng cách giảm đúng 1 mỗi bước cho tới khi gặp nhau', () => {
  for (let n = 1; n <= 7; n++) {
    for (let loop = 0; loop < n; loop++) {
      const frames = race.frames({ n: String(n), loop: String(loop) });
      const last = frames.at(-1)!;
      expect(at(last, 'chậm')).toBe(at(last, 'nhanh'));
      const gaps = frames.flatMap(({ vars }) => (typeof vars!['Khoảng cách'] === 'number' ? [vars!['Khoảng cách']] : []));
      expect(gaps.at(-1)).toBe(0);
      gaps.slice(1).forEach((gap, i) => expect(gap).toBe(gaps[i]! - 1));
    }
  }
});

test('không có vòng: nhanh ra tới null, không bao giờ gặp', () => {
  for (let n = 2; n <= 7; n++) {
    const last = race.frames({ n: String(n), loop: '-1' }).at(-1)!;
    expect(last.note).toMatch(/không có vòng/i);
    expect(at(last, 'chậm')).not.toBe(at(last, 'nhanh'));
  }
  expect(() => race.frames({ n: '3', loop: '3' })).toThrow('loop');
});

test('nút giữa ở vị trí n / 2', () => {
  for (let n = 1; n <= 7; n++) {
    const nums = Array.from({ length: n }, (_, i) => i + 1);
    expect(middle.frames({ nums: nums.join(' ') }).at(-1)!.vars!['Trả về']).toBe(nums[Math.floor(n / 2)]);
  }
  expect(middle.frames({ nums: '' }).at(-1)!.vars!['Trả về']).toBe('null');
});
