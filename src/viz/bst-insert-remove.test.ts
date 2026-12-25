import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import insert from './bst-insert-remove';
import remove from './bst-insert-remove-delete';

const values = (frame: { view: { rows: unknown[] } }) =>
  [...(frame.view.rows[0] as GraphRow).nodes].sort((a, b) => a.x - b.x).map(({ text }) => Number(text));
const random = (n: number) => Math.floor(Math.random() * n);
const numbers = () => [...new Set(Array.from({ length: random(8) }, () => random(20)))];

test('chèn: đọc từ trái sang phải luôn là dãy tăng', () => {
  for (let round = 0; round < 200; round++) {
    const nums = numbers();
    const x = random(20);
    let frames;
    try {
      frames = insert.frames({ nums: nums.join(' '), x: String(x) });
    } catch {
      continue; // cây quá sâu
    }
    expect(values(frames.at(-1)!)).toEqual([...new Set([...nums, x])].sort((a, b) => a - b));
  }
});

test('xóa: mất đúng một số, còn lại vẫn tăng', () => {
  for (let round = 0; round < 200; round++) {
    const nums = numbers();
    const x = nums.length && random(4) ? nums[random(nums.length)]! : random(20);
    let frames;
    try {
      frames = remove.frames({ nums: nums.join(' '), x: String(x) });
    } catch {
      continue;
    }
    expect(values(frames.at(-1)!)).toEqual(nums.filter((y) => y !== x).sort((a, b) => a - b));
  }
});

test('xóa nút hai con thì số thay thế bay lên từ dưới', () => {
  const frames = remove.frames({ nums: '8, 4, 12, 2, 6, 10, 14', x: '8' });
  const copy = frames.find(({ line }) => line === 'copy')!;
  const before = frames[frames.indexOf(copy) - 1]!;
  const row = (frame: typeof copy) => frame.view.rows[0] as GraphRow;
  const key = row(before).nodes.find(({ text }) => text === '10')!.key;
  expect(row(copy).nodes.find((node) => node.key === key)!.y).toBe(0);
});
