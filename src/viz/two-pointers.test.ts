import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import squares from './two-pointers';
import unique from './two-pointers-unique';

const sorted = () =>
  Array.from({ length: Math.floor(Math.random() * 9) }, () => Math.floor(Math.random() * 13) - 6).sort(
    (a, b) => a - b,
  );
const texts = (row: ArrayRow) => row.cells.map((cell) => Number(cell?.text));

test('bình phương: khung cuối khớp cách bình phương rồi sắp xếp', () => {
  for (let round = 0; round < 300; round++) {
    const nums = sorted();
    const { view } = squares.frames({ nums: nums.join(', ') }).at(-1)!;
    expect(texts(view.rows[1] as ArrayRow)).toEqual(nums.map((x) => x * x).sort((a, b) => a - b));
  }
});

test('xóa trùng: phần được chốt khớp Set', () => {
  for (let round = 0; round < 300; round++) {
    const nums = sorted();
    const { view } = unique.frames({ nums: nums.join(', ') }).at(-1)!;
    const kept = (view.rows[0] as ArrayRow).cells.filter((cell) => cell?.mark === 'done');
    expect(kept.map((cell) => Number(cell!.text))).toEqual([...new Set(nums)]);
  }
});

test('mỗi khung không trùng khóa, con trỏ nằm trong mảng', () => {
  for (const viz of [squares, unique])
    for (let round = 0; round < 100; round++)
      for (const { view } of viz.frames({ nums: sorted().join(', ') }))
        for (const row of view.rows as ArrayRow[]) {
          const keys = row.cells.flatMap((cell) => cell?.key ?? []);
          expect(new Set(keys).size).toBe(keys.length);
          for (const { index } of row.pointers ?? []) expect(row.cells[index]).toBeDefined();
        }
});

test('từ chối mảng chưa sắp xếp', () => {
  for (const viz of [squares, unique]) expect(() => viz.frames({ nums: '3, 1' })).toThrow('tăng dần');
});
