import { expect, test } from 'vitest';
import type { GraphRow, StackRow } from './core/types';
import sum from './recursion';
import fib from './recursion-fib';

test('tổng mảng: stack sâu đúng n + 1 tầng rồi rỗng lại', () => {
  for (let n = 0; n <= 5; n++) {
    const nums = Array.from({ length: n }, () => Math.floor(Math.random() * 19) - 9);
    const frames = sum.frames({ nums: nums.join(' ') });
    const depths = frames.map(({ view }) => (view.rows[1] as StackRow).items.length);
    expect(Math.max(...depths)).toBe(n + 1);
    expect(depths.at(-1)).toBe(0);
    expect(frames.at(-1)!.vars!['Trả về']).toBe(nums.reduce((a, b) => a + b, 0));
  }
});

test('fibonacci: đúng kết quả, đúng số lời gọi, stack không sâu quá n', () => {
  const values = [0, 1, 1, 2, 3];
  const calls = [1, 1, 3, 5, 9];
  for (let n = 0; n <= 4; n++) {
    const frames = fib.frames({ n: String(n) });
    const last = frames.at(-1)!;
    expect(last.vars!['Trả về']).toBe(values[n]);
    expect(last.vars!['Số lời gọi']).toBe(calls[n]);
    expect((last.view.rows[0] as GraphRow).nodes).toHaveLength(calls[n]!);
    const depths = frames.map(({ view }) => (view.rows[1] as StackRow).items.length);
    expect(Math.max(...depths)).toBe(Math.max(1, n));
  }
  expect(() => fib.frames({ n: '5' })).toThrow('n');
});
